export const id = 60;
export const ids = [60];
export const modules = {
  43905: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => bs,
      g: () => cs,
      j: () => ns
    });
    const us = 6e3;

    function ns(ss, ws) {
      return [Math.floor(ss[0] / ws) * ws, Math.floor(ss[1] / ws) * ws, Math.floor(ss[2] / ws) * ws]
    }

    function cs(ss) {
      const ws = (null !== ss && void 0 !== ss ? ss : "").match(/-?\d+(?:\.\d+)?/g);
      return ws && ws.length >= 3 ? [Number(ws[0]), Number(ws[1]), Number(ws[2])] : null
    }

    function Es(ss, ws) {
      return ss === ws ? String(ss) : `${ss}-${ws}`
    }

    function Ks(ss, ws, Gs, us) {
      const ns = [];
      let cs = new Map;
      for (let Es = ss[2]; Es < ss[2] + ws; Es++) {
        const Ks = new Map;
        let bs = ss[0];
        for (; bs < ss[0] + ws;) {
          const ns = us(bs, Gs, Es);
          let os = bs;
          for (; os + 1 < ss[0] + ws && us(os + 1, Gs, Es) === ns;) os++;
          if (null !== ns) {
            const ss = `${bs} ${os} ${ns}`,
              ws = cs.get(ss);
            ws ? (ws.z1 = Es, cs.delete(ss), Ks.set(ss, ws)) : Ks.set(ss, {
              x0: bs,
              x1: os,
              z0: Es,
              z1: Es,
              name: ns
            })
          }
          bs = os + 1
        }
        ns.push(...cs.values()), cs = Ks
      }
      return ns.push(...cs.values()), ns.sort(((ss, ws) => ss.z0 - ws.z0 || ss.x0 - ws.x0)).map((ss => `x${Es(ss.x0,ss.x1)} z${Es(ss.z0,ss.z1)} ${ss.name}`))
    }

    function bs(ss, ws, Gs, ns) {
      let cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : us;
      const bs = [ss[0] + ws - 1, ss[1] + ws - 1, ss[2] + ws - 1],
        os = null !== ns && ns.every(((ws, Gs) => Math.floor(ws) >= ss[Gs] && Math.floor(ws) <= bs[Gs])),
        Zs = [`The chunk from ${ss.join(" ")} to ${bs.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== ns && Zs.push(`The player's feet are at ${ns.map(Math.floor).join(" ")}, ${os?"in this chunk":"outside this chunk"}.`);
      const Us = [];
      for (let us = ss[1]; us <= bs[1]; us++) {
        const ns = Ks(ss, ws, us, Gs).join("; "),
          cs = Us[Us.length - 1];
        (null === cs || void 0 === cs ? void 0 : cs.boxes) === ns ? cs.to = us : Us.push({
          from: us,
          to: us,
          boxes: ns
        })
      }
      const Ps = Us.filter((ss => "" !== ss.boxes));
      0 === Ps.length && Zs.push("It is all air.");
      let xs = Zs.join("\n").length;
      for (const us of Ps) {
        const ss = `y${Es(us.from,us.to)}: ${us.boxes}`;
        if (xs += ss.length + 1, xs > cs) {
          Zs.push(`Cut short: the layers from y${us.from} up aren't shown, as there are too many blocks.`);
          break
        }
        Zs.push(ss)
      }
      return Zs.join("\n")
    }
  },
  11330: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns
    });
    var us = Gs(22);

    function ns() {
      return !us.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  40941: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Es,
      c: () => cs,
      d: () => ns
    });
    const us = [.25, .5, 1, 2, 4, 8, 16];

    function ns(ss, ws) {
      const Gs = us;
      let ns = Gs.indexOf(ss);
      return -1 === ns && (ns = Gs.findIndex((ws => ws >= ss)), -1 === ns && (ns = Gs.length - 1)), "up" === ws ? Gs[Math.min(ns + 1, Gs.length - 1)] : Gs[Math.max(ns - 1, 0)]
    }

    function cs(ss) {
      return ss <= us[0]
    }

    function Es(ss) {
      return ss >= us[us.length - 1]
    }
  },
  43128: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      g: () => Es
    });
    var us = Gs(25);
    let ns = !1;

    function cs() {
      return ns
    }

    function Es(ss) {
      ns !== ss && (ns = ss, us.j.bo("replayViewer|videoExportChanged"))
    }
  },
  40385: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs,
      d: () => Es,
      g: () => Ks
    });
    let us = !1;
    const ns = [];

    function cs() {
      return us
    }

    function Es(ss) {
      if (us === ss) return !1;
      us = ss;
      for (const ws of ns) ws();
      return !0
    }

    function Ks(ss) {
      ns.push(ss)
    }
  },
  43091: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    var us = Gs(25),
      ns = Gs(2335);

    function cs(ss) {
      let {
        taskId: ws,
        progress: Gs
      } = ss;
      const us = ns.e.get("_tasks");
      null !== us && void 0 !== us && us[ws] && ns.e.apply({
        _tasks: {
          ...us,
          [ws]: {
            ...us[ws],
            progress: Gs
          }
        }
      })
    }
    us.j.subscribe("clientTaskProgress", (ss => {
      cs(ss)
    }))
  },
  11249: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks,
      e: () => cs,
      f: () => Es,
      h: () => bs
    });
    var us = Gs(2335);

    function ns() {
      var ss, ws;
      return null !== (ss = null === (ws = us.e.get("_spectatorHud")) || void 0 === ws ? void 0 : ws.watchingId) && void 0 !== ss ? ss : null
    }

    function cs() {
      return null !== ns()
    }

    function Es(ss) {
      return function() {
        cs() || ss(...arguments)
      }
    }

    function Ks(ss, ws) {
      if (null === ss || void 0 === ss) return !1;
      const Gs = ns();
      return null === Gs ? ws(ss) : `${ss}` === `${Gs}`
    }

    function bs(ss) {
      let ws = ns();
      return us.e.subscribe("_spectatorHud", (() => {
        const Gs = ns();
        Gs !== ws && (ws = Gs, ss(Gs))
      }))
    }
  },
  43883: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ks,
      g: () => Ms,
      k: () => Us,
      l: () => xs,
      n: () => qs,
      r: () => Zs,
      s: () => bs,
      w: () => Ps,
      A: () => ls
    });
    var us = Gs(3897),
      ns = Gs(2335);

    function cs(ss) {
      return (0, us.f)(ns.e.get("_spectatorHud"), ss, ns.e.get(ss))
    }
    var Es = Gs(25),
      Ks = Gs(2349);
    const bs = (0, Ks.l)((function() {
        var ss, ws, Gs, us;
        return {
          health: null !== (ss = cs("_health")) && void 0 !== ss ? ss : null,
          maxHealth: null !== (ws = cs("_totalMaxHealth")) && void 0 !== ws ? ws : null,
          shield: null !== (Gs = cs("_shield")) && void 0 !== Gs ? Gs : null,
          maxShield: null !== (us = cs("maxShield")) && void 0 !== us ? us : null
        }
      }), [], (0, Ks.i)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      os = [{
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

    function Zs(ss, ws) {
      return os[(ss ? 2 : 0) + (ws ? 1 : 0)]
    }
    const Us = (0, Ks.l)((function() {
      var ss;
      return null !== (ss = cs("_aura")) && void 0 !== ss ? ss : null
    }), [], (0, Ks.i)("_aura", "_spectatorHud"));

    function Ps(ss) {
      return {
        watch: ws => (0, Es.n)("shotPlayer", (Gs => {
          let {
            playerId: us,
            damage: ns,
            wasCrit: cs,
            oU: Es
          } = Gs;
          ss(us) && ws({
            damage: ns,
            wasCrit: cs,
            oU: Es
          })
        }))
      }
    }

    function xs(ss) {
      return (0, Ks.c)("chat", (ws => {
        let {
          serverChatMsgId: Gs,
          worldCodeLineId: us,
          content: ns,
          chatterEId: cs,
          chatterObjectsToReplay: Es
        } = ws;
        return {
          serverChatMsgId: null !== Gs && void 0 !== Gs ? Gs : null,
          worldCodeLineId: null !== us && void 0 !== us ? us : null,
          content: ns,
          author: cs ? ss(cs) : null,
          hiddenFromReplay: !0 === Es
        }
      }))
    }
    const qs = (0, Ks.c)("chatRemoved");
    class ks {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Gs = this.shown;
        return ss !== this.needed && (this.needed = ss, this.neededSince = ws, null === ss && (this.shown = null)), this.shown !== this.needed && ws - this.neededSince > 200 && (this.shown = this.needed), this.shown !== Gs
      }
    }

    function Qs(ss) {
      return [{
        translationKey: `touchKeys:${ss}`
      }]
    }
    const Ms = {
      open: Qs("open"),
      close: Qs("close"),
      milk: Qs("milk"),
      shear: Qs("shear"),
      tame: Qs("tame"),
      feed: Qs("feed"),
      ride: Qs("ride")
    };

    function ls(ss) {
      return [{
        translationKey: "touchKeys:tameWith"
      }, " ", {
        icon: ss
      }]
    }
  },
  39778: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks,
      e: () => Es
    });
    var us = Gs(5632);
    let ns = null,
      cs = null;

    function Es() {
      return cs ??= Gs.e(276).then((() => Gs(39573))).then((ss => {
        let {
          ITEM_SPRITES: ws,
          ITEM_SPRITES_WITHOUT_FILE: Gs,
          ITEM_FILES_WITHOUT_SPRITE: cs
        } = ss;
        ns = function(ss, ws, Gs) {
          const ns = new Set,
            cs = (0, us.y)(ws);
          let Es = 0;
          for (const [us, Ks] of ss.entries()) us === cs[Es] ? Es++ : ns.add(Ks);
          if ("" !== Gs)
            for (const Ks of Gs.split(us.t)) ns.add(Ks);
          return ns
        }(ws.split(us.t), Gs, cs)
      }), (ss => {
        throw cs = null, ss
      })), cs
    }

    function Ks(ss) {
      var ws, Gs;
      return null !== (ws = null === (Gs = ns) || void 0 === Gs ? void 0 : Gs.has(ss)) && void 0 !== ws && ws
    }
  },
  43896: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us,
      g: () => cs,
      i: () => ns
    });
    const us = 128;

    function ns(ss, ws, Gs, us) {
      const ns = 2 * ws - 1,
        cs = 1 - 2 * Gs,
        Es = ss(0) - ns * ss(3),
        Ks = ss(4) - ns * ss(7),
        bs = ss(8) - ns * ss(11),
        os = ss(1) - cs * ss(3),
        Zs = ss(5) - cs * ss(7),
        Us = ss(9) - cs * ss(11);
      us[0] = Ks * Us - bs * Zs, us[1] = bs * os - Es * Us, us[2] = Es * Zs - Ks * os;
      const Ps = us[0] * ss(3) + us[1] * ss(7) + us[2] * ss(11) < 0 ? -1 : 1,
        xs = Math.hypot(us[0], us[1], us[2]) * Ps;
      return us[0] /= xs, us[1] /= xs, us[2] /= xs, us
    }

    function cs(ss, ws, Gs, us, ns, cs) {
      const Es = [Math.floor(ws[0]), Math.floor(ws[1]), Math.floor(ws[2])],
        Ks = [0, 0, 0],
        bs = [1 / 0, 1 / 0, 1 / 0],
        os = [1 / 0, 1 / 0, 1 / 0];
      for (let Ps = 0; Ps < 3; Ps++) Ks[Ps] = Math.sign(Gs[Ps]), 0 !== Ks[Ps] && (os[Ps] = Math.abs(1 / Gs[Ps]), bs[Ps] = (Es[Ps] + (Ks[Ps] > 0 ? 1 : 0) - ws[Ps]) / Gs[Ps]);
      let Zs = 0,
        Us = Math.abs(Gs[0]) > Math.abs(Gs[1]) ? 0 : 1;
      for (Math.abs(Gs[2]) > Math.abs(Gs[Us]) && (Us = 2); Zs <= us;) {
        if (ss(Es[0], Es[1], Es[2])) return ns[0] = Es[0], ns[1] = Es[1], ns[2] = Es[2], cs[0] = 0, cs[1] = 0, cs[2] = 0, cs[Us] = -Ks[Us], !0;
        Us = bs[0] < bs[1] ? 0 : 1, bs[2] < bs[Us] && (Us = 2), Zs = bs[Us], Es[Us] += Ks[Us], bs[Us] += os[Us]
      }
      return !1
    }
  },
  37123: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => qs,
      g: () => xs,
      j: () => Zs,
      k: () => Us,
      m: () => bs,
      o: () => os,
      p: () => Ks
    });
    var us = Gs(2745),
      ns = Gs(25);
    const cs = {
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

    function Es() {
      return (0, us.p)("frame")
    }

    function Ks(ss, ws) {
      if (!Es()) return ws();
      const Gs = performance.now();
      try {
        return ws()
      } finally {
        const ws = performance.now() - Gs;
        cs[ss] += ws, cs.maxMs = Math.max(cs.maxMs, ws)
      }
    }

    function bs(ss) {
      Es() && (ss ? cs.modelPageDraws++ : cs.pageDraws++)
    }

    function os() {
      Es() && cs.workerDraws++
    }

    function Zs() {
      Es() && cs.workerAskedMs < 0 && (cs.workerAskedMs = performance.now())
    }

    function Us() {
      Es() && cs.workerStartedMs < 0 && (cs.workerStartedMs = performance.now())
    }
    let Ps = null;

    function xs() {
      return Ps
    }

    function qs() {
      return {
        ...cs
      }
    }
    ns.j.subscribe("gameJoined", (() => {
      Es() && (cs.maxMs = 0, Ps = {
        atJoin: qs(),
        joinedMs: performance.now()
      })
    }))
  },
  40270: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Is,
      g: () => es,
      h: () => rs,
      j: () => ms,
      l: () => Ds
    });
    var us = Gs(890),
      ns = Gs(100);
    const cs = new(Gs(39607).d)(new URL(Gs.p + Gs.u(3), Gs.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Es = Gs(1145),
      Ks = Gs(2661),
      bs = Gs(37123);
    const os = 1e4,
      Zs = 3e4;
    let Us = null,
      Ps = null,
      xs = null,
      qs = !1,
      ks = 0;
    const Qs = new Map;
    let Ms = null;
    const ls = new Map,
      Cs = new Map;

    function ms(ss) {
      const ws = new Promise(((ws, Gs) => {
        const us = new Image;
        us.crossOrigin = "anonymous", us.fetchPriority = "high", us.onload = () => {
          ws(us)
        }, us.onerror = () => {
          Gs(new Error(`A block icon's texture did not load: ${ss.slice(0,100)}`))
        }, us.src = ss
      }));
      return (0, Ks.e)(ws)
    }

    function gs(ss) {
      var ws, Gs;
      qs || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ss}`), qs = !0, null === (ws = Us) || void 0 === ws || ws.terminate(), Us = null, Ps = null, ls.clear(), Cs.clear();
      for (const us of Qs.values()) us(null);
      Qs.clear(), null === (Gs = Ms) || void 0 === Gs || Gs()
    }

    function rs() {
      return null !== Ps
    }

    function Ds() {
      return (0, bs.j)(), xs ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === us.b.ios_icon_worker_v1 && (0, ns.isWebKit)()) return;
        try {
          Us = await async function() {
            return await cs.ready(), cs.start()
          }()
        } catch (Ks) {
          return void gs(`did not start (${String(Ks)})`)
        }
        let ss = () => {};
        const ws = new Promise((ws => {
          ss = ws
        }));
        Us.onmessage = ws => {
          let {
            data: Gs
          } = ws;
          if ("started" === Gs.type) Ps = Us, (0, bs.k)(), ss();
          else if ("failed" === Gs.type) gs(`failed a draw (${Gs.message})`);
          else {
            var us;
            const ss = Qs.get(Gs.id);
            ss && ((0, bs.o)(), ss(Gs.url), Qs.delete(Gs.id)), null === (us = Ms) || void 0 === us || us()
          }
        }, Us.onerror = ws => {
          ws.preventDefault(), gs(`stopped (${ws.message||"its script did not load or run"})`), ss()
        };
        const Gs = `did not start in ${Zs/1e3} s`;
        await (0, Es.l)(ws, Zs, Gs).catch((() => {
          gs(Gs)
        }))
      }(), xs
    }

    function ys() {
      if (null !== Ms || 0 === Qs.size) return;
      const ss = new Promise((ss => {
          Ms = ss
        })),
        ws = `did not answer in ${os/1e3} s`;
      (0, Es.l)(ss, os, ws).then((() => {
        Ms = null, ys()
      }), (() => {
        Ms = null, gs(ws)
      }))
    }

    function Fs(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      ss.postMessage(ws, Gs)
    }

    function zs(ss, ws, Gs, us) {
      let ns = ws.get(Gs);
      return void 0 === ns && (ns = us().then((async ws => {
        let {
          image: Gs,
          request: us
        } = ws;
        try {
          const ws = await createImageBitmap(Gs);
          Fs(ss, us(ws), [ws])
        } catch (ns) {
          gs(`could not take an image (${String(ns)})`)
        }
      })), ns.catch((() => {
        ws.get(Gs) === ns && ws.delete(Gs)
      })), ws.set(Gs, ns)), ns
    }
    async function Os(ss, ws) {
      Ds();
      const Gs = Ps;
      if (null === Gs) return null;
      if (await ss(Gs), Ps !== Gs) return null;
      const us = ++ks;
      return new Promise((ss => {
        Qs.set(us, ss), Fs(Gs, ws(us)), ys()
      }))
    }

    function Is(ss, ws, Gs) {
      return Os((ws => Promise.all([ss.top, ss.left, ss.right].map((ss => function(ss, ws) {
        return zs(ss, ls, ws, (async () => ({
          image: await ms(ws),
          request: ss => ({
            type: "texture",
            url: ws,
            bitmap: ss
          })
        })))
      }(ws, ss))))), (us => ({
        type: "draw",
        id: us,
        ...ss,
        size: ws,
        outlineWidth: Gs
      })))
    }

    function es(ss, ws, Gs, us) {
      return Os((Gs => function(ss, ws, Gs) {
        return zs(ss, Cs, ws, (async () => {
          const {
            texture: ss,
            ...us
          } = await Gs();
          return {
            image: await ms(ss),
            request: ss => ({
              type: "model",
              name: ws,
              bitmap: ss,
              geometry: us
            })
          }
        }))
      }(Gs, ss, ws)), (ws => ({
        type: "drawModel",
        id: ws,
        name: ss,
        size: Gs,
        outlineWidth: us
      })))
    }
  },
  43875: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ns
    });
    var us = Gs(2269);

    function ns(ss, ws, Gs) {
      return (0, us.o)(ss, ws) < Gs
    }
  },
  42349: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us,
      e: () => ns
    });
    const us = 100;
    class ns {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = ss
      }
      read(ss, ws, Gs) {
        const us = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          ns = Math.max(0, this.shown - Math.max(0, ss - us) / 1500);
        if (ws) {
          ss - this.lastBreakingAt > 200 && (this.breakingSince = ss), this.lastBreakingAt = ss;
          const ws = Math.min(1, Math.max(0, Gs));
          this.shown = ss - this.breakingSince < this.settleMs ? Math.min(ns, ws) : ws
        } else this.shown = ns;
        return this.lastReadAt = ss, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  11244: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns
    });
    var us = Gs(1442);

    function ns(ss, ws) {
      var Gs, ns;
      try {
        const Gs = (0, us.d)();
        if ("function" === typeof Gs) {
          const us = new Gs(ss, ws);
          if (us.type === ss) return us
        }
      } catch {}
      const cs = document.createEvent("Event");
      return cs.initEvent(ss, null !== (Gs = null === ws || void 0 === ws ? void 0 : ws.bubbles) && void 0 !== Gs && Gs, null !== (ns = null === ws || void 0 === ws ? void 0 : ws.cancelable) && void 0 !== ns && ns), cs
    }
  },
  40365: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ps,
      d: () => Zs,
      h: () => xs,
      j: () => Us
    });
    var us = Gs(418),
      ns = Gs(997),
      cs = Gs(1009),
      Es = Gs(41);
    const Ks = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      bs = "playSessionGameNameWithVariation",
      os = "wasMatchmakePlayer";

    function Zs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es.h;
      (0, cs.k)(ss, Ks)
    }

    function Us() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es.h).setItem(os, !0)
    }

    function Ps() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es.h;
      return (0, cs.e)(ss, Ks)
    }

    function xs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Es.h;
      const Gs = (0, cs.e)(ws, Ks),
        Zs = function(ss) {
          const ws = ss.getItem(bs);
          return "string" !== typeof ws ? null : ws
        }(ws),
        Us = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es.h).getItem(os)
        }(ws);
      let Ps;
      return Ps = null !== Gs && null !== Zs && (0, cs.g)(ws, Ks) && function(ss, ws, Gs) {
          const ns = (0, us.ac)(ss),
            cs = (0, us.ac)(ws),
            Es = (0, us.Wb)(ss),
            Ks = (0, us.Wb)(ws);
          return !(ns !== cs || !Gs) || ns === cs && Es === Ks
        }(Zs, ss, Us) ? Gs : (0, ns.e)(), (0, cs.l)(ws, Ks, Ps), ws.setItem(bs, ss),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es.h).removeItem(os)
        }(ws), Ps
    }
  },
  43080: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Zs
    });
    var us = Gs(394),
      ns = Gs(119),
      cs = Gs(22),
      Es = Gs(1583),
      Ks = Gs(1593),
      bs = Gs(1817),
      os = Gs(40365);

    function Zs(ss) {
      let {
        Xs: ws,
        ds: Gs
      } = ss;
      const Zs = null !== ws && void 0 !== ws ? ws : (0, Ks.b)().gameNameWithVariation;
      (0, us.B)(Zs) && ((0, os.j)(), (0, Es.Z)((() => {
        console.log("Received matchmaking order from game server to game", ws), (0, cs.p)("inGameReplay"), (0, bs.navigatePreserveSearch)((0, ns.b)(Zs, null !== Gs && void 0 !== Gs ? Gs : void 0))
      }), "video_start"))
    }
  },
  43243: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs
    });
    var us = Gs(25),
      ns = Gs(2287);

    function cs(ss) {
      var ws, Gs;
      const cs = (0, ns.k)(null !== (ws = null === (Gs = ns.q.toggleFreeCam) || void 0 === Gs ? void 0 : Gs[0]) && void 0 !== ws ? ws : null);
      us.j.bo("showBottomMessage", {
        message: `Free Camera ${ss?"Enabled":"Disabled"}${cs?` - Press ${cs} to toggle`:""}`,
        timeoutLength: 2e3,
        type: "Warning"
      })
    }
  },
  43073: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Zs,
      g: () => bs,
      k: () => os,
      n: () => Us
    });
    var us = Gs(2309),
      ns = Gs(25),
      cs = Gs(1618),
      Es = Gs(1449);
    const Ks = new Map;

    function bs(ss, ws) {
      ns.j.bo("newUiRequest", {
        id: ss,
        clientParameters: ws
      }, !0)
    }

    function os(ss) {
      ns.j.bo("removeUiRequest", ss, !0);
      const ws = Ks.get(ss);
      ws && (ws.tearDownNotification(), Ks.delete(ss))
    }

    function Zs() {
      ns.j.bo("clearUiRequests");
      for (const ss of Ks.values()) ss.tearDownNotification();
      Ks.clear()
    }

    function Us(ss, ws, Gs, ns) {
      const bs = "string" === typeof ws ? {
          translationKey: ws
        } : ws,
        os = cs.NotificationProvider.showPromptPopup({
          title: bs.translationKey,
          textOpts: {
            title: (0, Es.k)(bs.params, us.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: Gs,
          unlockPointerKey: "uiRequestPopup"
        });
      Ks.set(ss, os), os.getResult().then((ws => {
        Ks.delete(ss), "notificationTornDown" !== ws && ns(ws)
      }))
    }
  },
  43898: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Us,
      e: () => Ps
    });
    var us = Gs(838),
      ns = Gs(43905);
    const cs = 20;

    function Es(ss) {
      return ss.map(Math.floor).join(" ")
    }

    function Ks(ss) {
      return null === ss.amount || 1 === ss.amount ? ss.name : `${ss.amount} ${ss.name}`
    }
    var bs = Gs(43912),
      os = Gs(2335),
      Zs = Gs(1593);

    function Us(ss, ws) {
      if (!ss) return bs.c;
      const Gs = ss.playerFeet();
      if (!Gs) return "The player isn't in the world yet, so no blocks can be seen.";
      const cs = us.i.zo,
        Es = (0, ns.j)(null !== ws && void 0 !== ws ? ws : Gs, cs),
        Ks = ss.chunkBlocks(Es);
      return Ks ? (0, ns.d)(Es, cs, ((ws, Gs, us) => {
        const ns = Ks(ws, Gs, us);
        return 0 === ns ? null : ss.blockName(ns).split("|")[0]
      }), Gs) : `The chunk from ${Es.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${Gs.map(Math.floor).join(" ")}.`
    }

    function Ps(ss) {
      var ws, Gs, us;
      if (!ss) return bs.d;
      const ns = ss.playerFeet();
      if (!ns) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: Us,
        heldSlot: Ps
      } = ss.inventory();
      return function(ss) {
        const ws = [];
        null !== ss.game && ws.push(`Game: ${ss.game}.`);
        const Gs = null === ss.health ? "" : `, health ${Math.round(ss.health)}${null===ss.maxHealth?"":` of ${Math.round(ss.maxHealth)}`}`;
        ws.push(`The player (the creator) stands at ${Es(ss.position)}${Gs}, ${ss.creative?"in":"not in"} creative mode.`);
        const us = ss.slots[ss.heldSlot];
        ws.push(us ? `Holding (slot ${ss.heldSlot}): ${Ks(us)}.` : `Holding nothing (slot ${ss.heldSlot} is empty).`);
        const ns = ss.slots.flatMap(((ss, ws) => ss ? [`slot ${ws}: ${Ks(ss)}`] : []));
        ws.push(ns.length > 0 ? `Inventory: ${ns.join(", ")}.` : "Inventory: empty.");
        const bs = ws => Math.hypot(ws.position[0] - ss.position[0], ws.position[1] - ss.position[1], ws.position[2] - ss.position[2]),
          os = [...ss.nearby].sort(((ss, ws) => bs(ss) - bs(ws)));
        if (0 === os.length) ws.push("No other players or mobs are near enough to see.");
        else {
          ws.push("Near them, nearest first:");
          for (const ss of os.slice(0, cs)) {
            const Gs = "player" === ss.kind ? `player "${ss.name||"?"}"` : ss.name && ss.name !== ss.kind ? `${ss.kind} "${ss.name}"` : ss.kind,
              us = Math.round(bs(ss));
            ws.push(`- ${Gs} at ${Es(ss.position)}, ${us} block${1===us?"":"s"} away`)
          }
          os.length > cs && ws.push(`- and ${os.length-cs} more further away`)
        }
        return ss.droppedItems > 0 && ws.push(`${ss.droppedItems} dropped item${1===ss.droppedItems?" is":"s are"} on the ground nearby.`), ws.join("\n")
      }({
        game: null !== (ws = (0, Zs.b)().gameNameWithVariation) && void 0 !== ws ? ws : null,
        position: ns,
        health: null !== (Gs = os.e.get("_health")) && void 0 !== Gs ? Gs : null,
        maxHealth: null !== (us = os.e.get("_totalMaxHealth")) && void 0 !== us ? us : null,
        creative: !0 === os.e.get("creative"),
        heldSlot: Ps,
        slots: Us,
        nearby: ss.nearby(),
        droppedItems: ss.droppedItems()
      })
    }
  },
  45292: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      attachPlayGameSources: () => du,
      playGameSources: () => Au
    });
    var us = Gs(2309),
      ns = Gs(44022),
      cs = Gs(7058),
      Es = Gs(39956),
      Ks = Gs(45279),
      bs = Gs(43883),
      os = Gs(25),
      Zs = Gs(7080),
      Us = Gs(7073),
      Ps = Gs(45114),
      xs = Gs(45138),
      qs = Gs(45299),
      ks = Gs(45123);
    (0, ks.o)(Zs.cc.Chat, (ss => {
      if (ss.payloadKind !== Us.yc.Msgpack) return;
      const ws = function(ss) {
        if (null === ss || "object" !== typeof ss || !("content" in ss)) return null;
        const {
          chatMsgId: ws,
          worldCodeLineId: Gs,
          content: us,
          chatterEId: ns,
          chatterObjectsToReplay: cs
        } = ss;
        return {
          serverChatMsgId: null !== ws && void 0 !== ws ? ws : void 0,
          worldCodeLineId: null !== Gs && void 0 !== Gs ? Gs : void 0,
          content: us,
          chatterEId: void 0 === ns || null === ns ? void 0 : String(ns),
          chatterObjectsToReplay: cs
        }
      }((0, Ps.c)(ss.payload));
      null !== ws && os.j.bo("chat", ws, !0)
    })), (0, ks.o)(Zs.cc.ChatRemoved, (ss => {
      if (ss.payloadKind === Us.yc.Msgpack) {
        const {
          chatMsgId: ws
        } = (0, Ps.c)(ss.payload);
        os.j.bo("chatRemoved", ws, !0)
      }
    }));
    const Qs = {
        chatReceived: (0, bs.l)((function(ss) {
          var ws, Gs, us;
          return {
            id: ss,
            name: null !== (ws = qs.d.getName(ss)) && void 0 !== ws ? ws : null,
            local: (0, xs.d)() === ss,
            profileEffect: null !== (Gs = null === (us = (0, qs.e)(ss)) || void 0 === us ? void 0 : us.profileEffect) && void 0 !== Gs ? Gs : null
          }
        })),
        chatRemoved: bs.n
      },
      Ms = {
        sendChatMessage(ss) {
          var ws, Gs;
          let {
            Go: us,
            channelName: ns
          } = ss;
          return null !== (ws = null === (Gs = (0, Es.h)()) || void 0 === Gs ? void 0 : Gs.clientApi.sendChat(us, ns)) && void 0 !== ws && ws
        }
      };
    var ls = Gs(838),
      Cs = Gs(2335),
      ms = Gs(45087),
      gs = Gs(43875);
    const rs = [0, 0, 0],
      Ds = {
        codeBlockClickable(ss) {
          var ws;
          const Gs = (0, Es.h)();
          if (null === Gs || void 0 === Gs || !Gs.isSessionLive) return !1;
          const us = Gs.api;
          if (0 !== (ms.v.playerFlags(us.apiView, 0) & ms.Dd.Crouching)) return !1;
          const ns = us.queries.directorEntity(us.localId) >= ms.wb.BYTES ? us.memoryData(us.scratch(), ms.wb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === ns) return !1;
          for (let cs = 0; cs < 3; cs++) rs[cs] = ms.wb.feet(ns, 0, cs);
          return rs[1] += ms.wb.eyeHeight(ns, 0), (0, gs.b)(rs, ss, null !== (ws = Cs.e.get("blockReach")) && void 0 !== ws ? ws : ls.i.Hk)
        }
      },
      ys = {
        clickCodeBlock(ss) {
          var ws;
          null === (ws = (0, Es.h)()) || void 0 === ws || ws.clickCodeBlock(ss)
        }
      };
    var Fs = Gs(45096),
      zs = Gs(45306),
      Os = Gs(716),
      Is = Gs(43094),
      es = Gs(7055),
      Bs = Gs(45108),
      Hs = Gs(45094),
      Ts = Gs(45112);

    function hs(ss) {
      if (null === ss) return null;
      const ws = [];
      for (const Gs of ss) {
        const ss = Object.keys(Gs)[0];
        if ("Gw" === ss) {
          const {
            str: ss,
            style: us,
            clickableUrl: ns
          } = Gs.Gw, cs = Object.keys(ss)[0], Es = ss[cs];
          "string" !== cs && "styledEntityName" !== cs && "styledTranslatedText" !== cs || ws.push({
            str: Es,
            style: us,
            clickableUrl: ns
          })
        } else ws.push(Gs[ss])
      }
      return ws
    }
    const Ss = {
      screenPos(ss) {
        var ws, Gs;
        return null !== (ws = null === (Gs = (0, Es.h)()) || void 0 === Gs ? void 0 : Gs.renderFrame.projectWorldPosToScreenPos(ss)) && void 0 !== ws ? ws : {
          x: 0,
          y: 0
        }
      }
    };
    let ts = !1;

    function Rs() {
      ts || (ts = !0, (0, ks.o)(Zs.cc.ProgressBarUpdate, (ss => {
        const ws = (0, Ts.i)(ss);
        (0, Ts.c)(ws) && os.j.bo("progressBarUpdate", ws, !0)
      })), (0, ks.o)(Bs.x, (ss => {
        const ws = (0, Ts.f)(Bs.x, ss);
        ws && os.j.bo("middleScreenBarInitiate", {
          duration: ws.bu,
          ou: ws.ou,
          horizBarRemOffset: ws.Zu
        }, !0)
      })), (0, ks.o)(Zs.cc.RemoveMiddleScreenBar, (() => {
        os.j.bo("middleScreenBarRemove")
      })), (0, ks.o)(Bs.Z, (ss => {
        const ws = (0, Ts.f)(Bs.Z, ss);
        if (ws) {
          var Gs;
          const ss = ws.gs ? null === (Gs = (0, Es.h)()) || void 0 === Gs ? void 0 : Gs.renderFrame.projectDirectionToScreenPos(ws.gs) : void 0;
          os.j.bo("sendHitmarker", {
            Cs: ws.Cs,
            screenPos: ss
          }, !0)
        }
      })), (0, ks.o)(Bs.fb, (ss => {
        const ws = (0, Ts.f)(Bs.fb, ss);
        if (ws) {
          const {
            id: ss,
            position: Gs,
            style: us,
            ww: ns,
            Ew: cs
          } = ws;
          os.j.bo("setDirectionArrow", {
            id: ss,
            position: Gs,
            style: us,
            text: hs(ns),
            Ew: cs
          }, !0)
        }
      })), (0, ks.o)(Bs.i, (ss => {
        const ws = (0, Ts.f)(Bs.i, ss);
        ws && os.j.bo("clearDirectionArrow", {
          id: ws.id
        }, !0)
      })), (0, ks.o)(Bs.s, (ss => {
        const ws = (0, Ts.f)(Bs.s, ss);
        ws && os.j.bo("flyingMiddleMessage", {
          content: hs(ws.hc),
          Sc: ws.Sc,
          tc: ws.tc
        }, !0)
      })), (0, ks.o)(Zs.cc.WorldVariation, (ss => {
        const ws = (0, Ts.i)(ss);
        if ("string" === typeof ws) {
          const ss = ws === Os.d ? null : {
            message: `Currently loaded as variation: ${ws}`,
            type: "Warning"
          };
          os.j.bo("showPermanentBottomMessage", ss, !0)
        }
      })), (0, ks.o)(Bs.H, (ss => {
        const ws = (0, Ts.f)(Bs.H, ss);
        ws && function(ss, ws) {
          const {
            type: Gs,
            params: us
          } = (0, Is.f)(ws), ns = {
            ...us
          };
          for (const cs of Is.b) ns[cs] && (ns[cs] = hs(ns[cs]));
          es.c.queueQTE(ss, Gs, ns).getResult().then((ws => {
            var Gs;
            "boolean" === typeof ws && (null === (Gs = (0, Es.h)()) || void 0 === Gs || Gs.send(Hs.c.QteResponse, {
              qteId: ss,
              qteResponse: ws
            }))
          }))
        }(ws.id, ws.Dn)
      })), (0, ks.o)(Bs.Q, (ss => {
        const ws = (0, Ts.f)(Bs.Q, ss);
        "number" === typeof ws && es.c.cancelQTE(ws)
      })), (0, ks.i)((() => {
        es.c.reset()
      })), (0, ks.l)((() => {
        es.c.reset()
      })), (0, ks.o)(Zs.cc.EditItemCraftingRecipes, (ss => {
        const ws = (0, Ts.i)(ss);
        (0, Ts.c)(ws) && os.j.bo("craftingRecipesEdited", {
          itemName: ws.craftingRecipeItemName,
          recipesForItem: ws.recipesForItem
        })
      })), (0, ks.o)(Bs.O, (ss => {
        const ws = (0, Ts.f)(Bs.O, ss);
        ws && os.j.bo("craftingRecipesEdited", {
          itemName: ws.Ac,
          recipesForItem: []
        })
      })))
    }
    var Ws = Gs(22);
    const Vs = [{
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

    function Ls(ss) {
      return ms.v.playerFlags(ss.api.apiView, 0)
    }
    const ps = {
        freeCamera: (0, xs.c)((ss => () => {
          const ws = ss.isSessionLive && 0 !== (Ls(ss) & ms.Dd.FreeCamMoves),
            Gs = ss.freeCameraAllowed() && null === Ws.e.get("scriptedCameraFacing");
          return Vs[(Gs ? 2 : 0) + (ws ? 1 : 0)]
        }), Vs[0], (ss => (0, cs.t)(ss)))
      },
      vs = {
        setFreeCameraMovesFly: ss => {
          var ws;
          null === (ws = (0, Es.h)()) || void 0 === ws || ws.setFreeCameraMovesFly(ss)
        }
      },
      Ys = {
        freeCameraPos: () => {
          const ss = (0, Es.h)();
          return null !== ss && void 0 !== ss && ss.isSessionLive && ss.renderFrame.hasView && 0 !== (Ls(ss) & ms.Dd.FreeCam) ? ss.renderFrame.cameraPosition : null
        }
      };
    var as = Gs(43243);
    let fs = !1,
      Ns = !1;

    function Xs() {
      const ss = (0, Es.h)();
      if (null === ss || void 0 === ss || !ss.isSessionLive) return void(fs = !1);
      const ws = 0 !== (ms.v.playerFlags(ss.api.apiView, 0) & ms.Dd.FreeCam);
      ws !== fs && (fs = ws, (0, as.b)(ws))
    }
    var As = Gs(418),
      ds = Gs(41027),
      is = Gs(2349);
    var sw = Gs(42349),
      ww = Gs(45311),
      Gw = Gs(45131);
    const uw = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let nw = "off";

    function Ew(ss) {
      var ws;
      return null === ss ? null : {
        label: null !== (ws = (0, ww.e)(ss, "interactionPrompt")) && void 0 !== ws ? ws : null
      }
    }
    const Jw = new Map([
      [ms.tc.Open, {
        label: bs.g.open
      }],
      [ms.tc.Close, {
        label: bs.g.close
      }],
      [ms.tc.Milk, {
        label: bs.g.milk
      }],
      [ms.tc.Shear, {
        label: bs.g.shear
      }],
      [ms.tc.Tame, {
        label: bs.g.tame
      }],
      [ms.tc.Feed, {
        label: bs.g.feed
      }],
      [ms.tc.Ride, {
        label: bs.g.ride
      }]
    ]);
    class Kw {
      constructor() {
        this.target = uw, this.fb = ms.Sc, this.optionName = null, this.pickaxe = new bs.d
      }
      read(ss) {
        var ws;
        const Gs = ms.v.targetBlockId(ss.api.apiView, 0);
        Gs !== this.fb && (this.fb = Gs, this.optionName = Gs === ms.Sc ? null : `${ss.tables.getMetaInfo(Gs).rootName}CrosshairText`);
        const us = null === this.optionName ? null : null !== (ws = ss.tables.getClientOption(this.optionName)) && void 0 !== ws ? ws : null;
        this.pickaxe.update(function(ss, ws) {
          var Gs, us, ns;
          if (0 === (ms.v.playerFlags(ss.api.apiView, 0) & ms.Dd.Breaking) || ws === ms.Sc || 0 === ws) return null;
          const {
            tables: cs
          } = ss;
          if (!0 === cs.getClientOption("creative")) return null;
          const Es = cs.nameOfId(ws),
            Ks = null === (Gs = ss.items.held()) || void 0 === Gs ? void 0 : Gs.name,
            bs = null !== (us = cs.getItemStat(Es, "harvestLevel")) && void 0 !== us ? us : 0;
          return (0, As.Tc)({
            blockHarvestType: cs.getDefaultItemStat(Es, "harvestType"),
            blockHarvestLevel: cs.getDefaultItemStat(Es, "harvestLevel"),
            harvestLevel: bs,
            heldToolType: void 0 === Ks ? void 0 : cs.getDefaultItemStat(Ks, "harvests"),
            heldToolLevel: void 0 === Ks ? void 0 : cs.getDefaultItemStat(Ks, "level")
          }) && null !== (ns = ds.q[bs]) && void 0 !== ns ? ns : null
        }(ss, Gs)), ss.watchPromptPick(nw);
        const ns = "touch" === nw ? function(ss) {
          var ws;
          const Gs = ss.interactLabel;
          return Gs === ms.tc.Entity ? Ew(ss.promptEntity) : Gs === ms.tc.TameWith ? {
            label: (0, bs.A)(ss.tables.nameOfId(ss.interactIcon))
          } : null !== (ws = Jw.get(Gs)) && void 0 !== ws ? ws : null
        }(ss) : Ew(ss.promptEntity);
        return this.target = (0, is.n)(this.target, {
          interactPrompt: ns,
          blockText: us,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let jw = null;
    const bw = {
        current: () => {
          var ss, ws;
          return null !== (ss = null === (ws = jw) || void 0 === ws ? void 0 : ws.target) && void 0 !== ss ? ss : uw
        },
        watch: ss => {
          const ws = new Kw;
          jw = ws;
          const Gs = (0, xs.g)((Gs => {
            let us = ws.read(Gs);
            ss(us);
            const ns = (0, cs.x)((() => {
              const ns = ws.read(Gs);
              ns !== us && (us = ns, ss(ns))
            }));
            return () => {
              ns(), Gs.watchPromptPick("off")
            }
          }));
          return () => {
            Gs(), jw === ws && (jw = null)
          }
        }
      },
      ow = new sw.e(sw.d);
    const Zw = {
        health: bs.s,
        aura: bs.k,
        hotbar: Gw.d.states.hotbar,
        heldItemAim: Gw.d.states.heldItemAim,
        crouching: (0, xs.c)((ss => function(ss) {
          const ws = () => 0 !== (ms.v.playerFlags(ss.apiView, 0) & ms.Dd.Crouching);
          return {
            current: ws,
            watch(ss) {
              let Gs = ws();
              return (0, cs.t)((() => {
                const us = ws();
                us !== Gs && (Gs = us, ss(us))
              }))
            }
          }
        }(ss.api).current), !1, (ss => (0, cs.t)(ss))),
        flight: (0, xs.c)((ss => () => function(ss) {
          const ws = ms.v.playerFlags(ss.apiView, 0);
          return (0, bs.r)(0 !== (ws & ms.Dd.CanFly), 0 !== (ws & ms.Dd.Flying))
        }(ss.api)), (0, bs.r)(!1, !1), (ss => (0, cs.t)(ss))),
        gliderBoostFuel: (0, xs.c)((ss => () => ms.v.gliderBoostFuel(ss.api.apiView, 0)), 0, (ss => (0, cs.t)(ss))),
        crosshairTarget: bw
      },
      Uw = {
        hotbarSlotRequested: Gw.d.events.hotbarSlotRequested,
        hotbarScrolled: Gw.d.events.hotbarScrolled,
        numberKeyPressed: Gw.d.events.numberKeyPressed,
        shotDamageToShow: (0, bs.w)((ss => !0 === (0, ww.e)(ss, "showDamageAmounts")))
      },
      Pw = {
        selectHotbarSlot: Gw.d.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: ss => {
          nw = ss
        }
      },
      xw = {
        momentumFrac: function() {
          var ss, ws, Gs;
          const us = (0, Es.h)(),
            ns = null === us || void 0 === us || null === (ss = us.items.held()) || void 0 === ss || null === (ws = ss.attributes) || void 0 === ws || null === (Gs = ws.customAttributes) || void 0 === Gs ? void 0 : Gs.enchantments;
          if (null === us || null === ns || void 0 === ns || !ns.Momentum) return ow.reset(), 0;
          const cs = us.api.apiView,
            Ks = 0 !== (ms.v.playerFlags(cs, 0) & ms.Dd.Breaking);
          return ow.read(performance.now(), Ks, ms.v.momentumFrac(cs, 0))
        }
      };
    var qw = Gs(45090);
    const kw = {
      lobbyManage(ss) {
        var ws;
        null === (ws = (0, Es.h)()) || void 0 === ws || ws.send(Hs.c.LobbyManage, ss)
      }
    };
    var Qw = Gs(743),
      Mw = Gs(40385),
      lw = Gs(11330),
      Cw = Gs(1935),
      mw = Gs(3853),
      gw = Gs(7083);
    let rw = !1;

    function Dw(ss) {
      rw = ss
    }

    function yw() {
      "inGame" !== Ws.e.get("gameState") || (0, Cw.m)() || os.j.bo("ctrlCrouchWithoutFullscreen")
    }
    let Fw = !1;
    const zw = {
        OpenEmoteWheel: () => {
          Dw(!0), Fw = !0, queueMicrotask((() => {
            Fw && (Fw = !1, os.j.bo("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          os.j.bo("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, Mw.c)() || os.j.bo("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, Mw.c)() || os.j.bo("XKeyPressed")
        },
        CtrlCrouch: yw,
        "primary-fire": () => {
          os.j.bo("mouseState", {
            DE: Qw.c.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          os.j.bo("mouseState", {
            DE: Qw.c.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          os.j.bo("mouseState", {
            DE: Qw.c.TouchDownLong,
            isDown: !0
          })
        }
      },
      Ow = {
        OpenEmoteWheel: () => {
          Dw(!1), Fw ? (Fw = !1, (0, lw.c)() || os.j.bo("requestEmoteWheelHoldOpen")) : os.j.bo("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: yw,
        "primary-fire": () => {
          os.j.bo("mouseState", {
            DE: Qw.c.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          os.j.bo("mouseState", {
            DE: Qw.c.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          os.j.bo("mouseState", {
            DE: Qw.c.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let Iw = !1;

    function ew() {
      Iw || (Iw = !0, (0, gw.i)((ss => {
        if ((0, ns.d)()) return;
        const ws = (0, gw.e)(ss) ? "primary-fire" : ss.action;
        var Gs;
        if (ss.down) {
          if (0 === (ss.flags & mw.e.Synthetic)) {
            var us;
            null === (us = zw[ws]) || void 0 === us || us.call(zw)
          }
        } else null === (Gs = Ow[ws]) || void 0 === Gs || Gs.call(Ow)
      })))
    }
    var Bw = Gs(405),
      Hw = Gs(100),
      Tw = Gs(3935),
      hw = Gs(41),
      Sw = Gs(45193),
      tw = Gs(1593),
      Rw = Gs(3872);
    let Ww = !1;
    const Vw = {
      sendCodeCollab(ss) {
        var ws;
        null === (ws = (0, Es.h)()) || void 0 === ws || ws.send(Hs.c.CodeCollab, (0, Hs.l)(ss), (0, Rw.g)(ss))
      }
    };
    var Lw = Gs(43153),
      pw = Gs(11244);
    let vw = null,
      Yw = !1,
      aw = null;

    function fw() {
      return "inGame" === Ws.e.get("gameState") && !(0, Mw.c)()
    }
    const Nw = {
        OpenInventory: ss => {
          (0, Cw.M)(ss, "inventory", (0, qw.j)())
        },
        OpenShop: ss => {
          vw && fw() && (0, Cw.J)(ss, Bw.u.SHOP, !vw.shopIsEmpty(Cs.e.get("shopInfo")))
        },
        OpenLobbyLeaderboard: ss => {
          var ws, Gs;
          fw() && (0, Cw.O)(ss, (0, Lw.c)({
            lobbyLeaderboardInfo: Cs.e.get("lobbyLeaderboardInfo"),
            lobbyManage: Cs.e.get("lobbyManage")
          }), null !== (ws = null === (Gs = vw) || void 0 === Gs ? void 0 : Gs.getClientGameLeaderboardKey()) && void 0 !== ws ? ws : null)
        },
        OpenTasksAndLeaderboard: ss => {
          var ws;
          const Gs = null === (ws = vw) || void 0 === ws ? void 0 : ws.getClientGameMapKey();
          Gs ? (0, Cw.P)(ss, !0, Gs) : (0, Cw.M)(ss, "retentionFeatures", !(!Cs.e.get("_tasks") && !Cs.e.get("_availableLeaderboards")))
        },
        OpenInviteLink: Tw.e,
        OpenCodeEditor: ss => {
          fw() && function(ss) {
            const ws = (0, Es.h)(),
              Gs = null !== ws && void 0 !== ws && ws.isSessionLive ? ws.api : null,
              us = Gs ? Gs.zC(Gs.localId) : null;
            (0, Cw.P)(ss, null !== us && (0, Rw.e)((0, tw.b)()), (() => {
              (0, Rw.h)(us, "key")
            }))
          }(ss)
        },
        HideUi: () => {
          os.j.bo("showUi", !1)
        }
      },
      Xw = {
        HideUi: () => {
          os.j.bo("showUi", !0)
        }
      };

    function Aw() {
      Yw || (Yw = !0, Gs.e(189).then((() => Gs(68180))).then((ss => {
        vw = ss
      }), (ss => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", ss)
      })), (0, Sw.B)((ss => {
        ss || !(0, Sw.h)() || (0, Hw.isMobile)() || !hw.f.getItem("disableFullscreen") || (0, Cw.j)() || Ws.e.set({
          openEverythingMenuName: Bw.u.SETTINGS
        })
      })), (0, gw.i)((ss => {
        let {
          action: ws,
          down: Gs,
          press: us
        } = ss;
        var cs, Es;
        (0, ns.d)() || (Gs ? null === (cs = Nw[ws]) || void 0 === cs || cs.call(Nw, function(ss) {
          var ws;
          if (0 === ss || (null === (ws = aw) || void 0 === ws ? void 0 : ws.press) !== ss) {
            const ws = {
              press: ss,
              event: (0, pw.c)("inputAction")
            };
            aw = ws, queueMicrotask((() => {
              aw === ws && (aw = null)
            }))
          }
          return aw.event
        }(us)) : null === (Es = Xw[ws]) || void 0 === Es || Es.call(Xw))
      })))
    }
    var dw = Gs(43091),
      iw = Gs(43080),
      sG = Gs(43073);
    const wG = {
      completeTask(ss) {
        var ws;
        null === (ws = (0, Es.h)()) || void 0 === ws || ws.send(Hs.c.CompleteTask, (0, Hs.o)(ss))
      },
      setServerCookie(ss) {
        var ws;
        let {
          key: Gs,
          value: us
        } = ss;
        null === (ws = (0, Es.h)()) || void 0 === ws || ws.send(Hs.c.GeneralCookieSet, (0, Hs.x)({
          Mb: Gs,
          lb: us
        }))
      },
      achievementRequest(ss) {
        var ws;
        null === (ws = (0, Es.h)()) || void 0 === ws || ws.send(Hs.c.AchievementRequest, (0, Hs.e)(JSON.stringify(ss)))
      },
      answerUiRequest(ss) {
        var ws;
        let {
          id: Gs,
          Uj: us
        } = ss;
        null === (ws = (0, Es.h)()) || void 0 === ws || ws.send(Hs.c.UiRequestResp, (0, Hs.T)({
          yb: Gs,
          Fb: us,
          zb: 5
        }))
      },
      chooseRewardedAd(ss) {
        var ws;
        let {
          id: Gs,
          Uj: us
        } = ss;
        null === (ws = (0, Es.h)()) || void 0 === ws || ws.send(Hs.c.UiRequestResponded, (0, Hs.Q)({
          id: Gs,
          Uj: us
        }))
      },
      requestLeaderboard(ss) {
        var ws;
        let {
          category: Gs,
          timeframe: us,
          seeTop: ns
        } = ss;
        null === (ws = (0, Es.h)()) || void 0 === ws || ws.send(Hs.c.LeaderboardRequest, {
          category: Gs,
          timeframe: us,
          seeTop: ns
        })
      }
    };
    let GG = !1;
    const uG = ls.i.Ik / 2,
      nG = [uG, -uG, -uG, -uG, uG, uG, -uG, uG],
      cG = [0, 0, 0];

    function EG(ss, ws, Gs) {
      for (let us = 0; us < ss.length; us += 2)
        if (ss[us] === ws && ss[us + 1] === Gs) return !0;
      return !1
    }
    const JG = {
      blocksStandingOn: function() {
        const ss = (0, Es.h)();
        if (null === ss) return [];
        const {
          api: ws,
          chunks: Gs,
          tables: us
        } = ss;
        if (!ws.readPosition(ws.localId, cG)) return [];
        const [ns, cs, Ks] = cG, bs = Math.ceil(cs) - 1, os = [], Zs = [];
        for (let Es = 0; Es < nG.length; Es += 2) {
          const ss = ns + nG[Es],
            ws = Ks + nG[Es + 1];
          if (Number.isInteger(ss) || Number.isInteger(ws)) continue;
          const cs = Math.floor(ss),
            Us = Math.floor(ws);
          if (EG(Zs, cs, Us)) continue;
          const Ps = Gs.fb(cs, bs, Us);
          us.isSolidBlockId(Ps) && (Zs.push(cs, Us), os.push(us.nameOfId(Ps)))
        }
        return os
      },
      dropAhead: function() {
        const ss = (0, Es.h)();
        return null !== ss && 0 !== (ms.v.playerFlags(ss.api.apiView, 0) & ms.Dd.DropAhead)
      }
    };
    var KG = Gs(40941),
      jG = Gs(43128),
      bG = Gs(37508),
      oG = Gs(1618),
      ZG = Gs(45141);
    const UG = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      PG = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function xG() {
      const ss = new Set;
      return {
        add: ws => (ss.add(ws), () => {
          ss.delete(ws)
        }),
        fire() {
          for (const ws of ss) ws()
        }
      }
    }
    const qG = Object.freeze([]);

    function kG(ss, ws) {
      let Gs, {
        rereads: us,
        followLocalId: ns
      } = ws;
      const Es = () => (Gs = (0, is.n)(Gs, ss()), Gs);
      return {
        current: Es,
        watch(ss) {
          const ws = (0, qs.c)((ws => {
            us(ws) && ss(Es())
          }));
          if (!ns) return ws;
          let Gs = (0, xs.d)();
          const Ks = (0, cs.x)((() => {
            const ws = (0, xs.d)();
            ws !== Gs && (Gs = ws, ss(Es()))
          }));
          return () => {
            ws(), Ks()
          }
        }
      }
    }
    const QG = {
        players: kG((function() {
          const ss = qs.d.ids(),
            ws = {};
          for (const cs of ss) {
            var Gs, us, ns;
            ws[cs] = {
              name: null !== (Gs = qs.d.getName(cs)) && void 0 !== Gs ? Gs : null,
              ranks: null !== (us = qs.d.getSetting(cs, "ranks")) && void 0 !== us ? us : qG,
              cosmetics: null !== (ns = (0, qs.e)(cs)) && void 0 !== ns ? ns : null
            }
          }
          return {
            ids: ss,
            byId: ws,
            localId: (0, xs.d)()
          }
        }), {
          rereads: ss => "roster" !== ss.kind || ss.members || ss.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: kG((function() {
          const ss = {};
          for (const ns of qs.d.ids()) {
            var ws, Gs, us;
            ss[ns] = {
              colour: null !== (ws = qs.d.getSetting(ns, "colorInLobbyLeaderboard")) && void 0 !== ws ? ws : null,
              values: null !== (Gs = qs.d.getSetting(ns, "lobbyLeaderboardValues")) && void 0 !== Gs ? Gs : null,
              tags: null !== (us = qs.d.getSetting(ns, "lobbyLeaderboardTags")) && void 0 !== us ? us : null
            }
          }
          return ss
        }), {
          rereads: function(ss) {
            if ("roster" !== ss.kind) return "reset" === ss.kind;
            const {
              members: ws,
              settings: Gs
            } = ss;
            return ws || Gs.has("colorInLobbyLeaderboard") || Gs.has("lobbyLeaderboardValues") || Gs.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      MG = {
        cosmeticsUpdated: {
          watch: ss => (0, qs.c)((ws => {
            if ("cosmetics" !== ws.kind) return;
            const Gs = (0, xs.d)();
            ss(ws.updates.map((ss => {
              let {
                Yu: ws,
                au: us,
                fu: ns
              } = ss;
              return {
                local: ws === Gs,
                au: us,
                fu: ns
              }
            })))
          }))
        }
      };
    var lG = Gs(5306),
      CG = Gs(2090),
      mG = Gs(1005),
      gG = Gs(45236);
    let rG = !1,
      DG = null;
    var yG = Gs(37361);
    const FG = {
      setShopOpen(ss) {
        var ws;
        null === (ws = (0, Es.h)()) || void 0 === ws || ws.send(Hs.c.ShopMenuChanged, (0, Hs.K)(ss))
      },
      buyShopItem(ss) {
        var ws;
        let {
          categoryKey: Gs,
          itemKey: us,
          userInput: ns
        } = ss;
        null === (ws = (0, Es.h)()) || void 0 === ws || ws.send(Hs.c.ItemBought, {
          categoryKey: Gs,
          itemKey: us,
          shopVersion: Cs.e.get("_shopVersion"),
          userInput: ns
        })
      },
      saveBedwarsQuickBuy(ss) {
        var ws;
        let {
          pins: Gs
        } = ss;
        null === (ws = (0, Es.h)()) || void 0 === ws || ws.clientApi.sendMessageToServer(yG.b, {
          bedwarsQuickBuyPins: Gs
        })
      }
    };
    let zG = !1;
    var OG = Gs(7093);
    const IG = mw.D.LookFrozen | mw.D.ClicksSuppressed;

    function eG(ss, ws) {
      var Gs;
      null !== (Gs = (0, Es.h)()) && void 0 !== Gs && Gs.send(ss, ws) || console.warn(`[bloxd-wasm-client] message ${ss} not sent: no live game or the core's command ring is full`)
    }(0, ks.o)(Bs.hb, (ss => {
      const ws = (0, Ts.f)(Bs.hb, ss);
      void 0 !== ws && os.j.bo("setDiscordReportKey", ws)
    }));
    const BG = {
      ignorePlayer(ss) {
        eG(Hs.c.IgnoreUser, (0, Hs.y)({
          bb: ss
        }))
      },
      reportPlayer(ss) {
        let {
          playerId: ws,
          chatMsgId: Gs,
          contextChatMsgIds: us,
          policy: ns,
          details: cs
        } = ss;
        eG(Hs.c.UserReport, (0, Hs.ab)({
          Rb: ws,
          Wb: Gs,
          policy: ns,
          Gb: cs,
          Vb: us
        }))
      },
      reportWorldCodeChat(ss) {
        let {
          chatMsgId: ws,
          policy: Gs,
          details: us
        } = ss;
        eG(Hs.c.UserReport, (0, Hs.ab)({
          Rb: "",
          Wb: ws,
          policy: Gs,
          Gb: us,
          Vb: []
        }))
      },
      requestDiscordReportKey(ss) {
        eG(Hs.c.ReqDiscordReportKey, (0, Hs.D)(ss))
      },
      reportLobbyOrGame(ss) {
        let {
          target: ws,
          policy: Gs,
          details: us
        } = ss;
        "customGame" === ws ? eG(Hs.c.CustomGameReport, (0, Hs.s)({
          policy: Gs,
          Gb: us
        })) : eG(Hs.c.LobbyReport, (0, Hs.A)({
          policy: Gs,
          Gb: us
        }))
      },
      updateMyCosmetic(ss) {
        eG(Hs.c.UpdateMyCosmetic, (0, Hs.Z)(ss))
      },
      holdEmoteWheel(ss) {
        !ss || rw ? (0, OG.f)(IG, ss ? IG : 0) : os.j.bo("requestEmoteWheelHoldRelease")
      }
    };
    var HG = Gs(45316),
      TG = Gs(11861),
      hG = Gs(43896);
    const SG = [0, 0, 0],
      tG = [0, 0, 0],
      RG = [0, 0, 0],
      WG = {
        blockAtViewPoint(ss) {
          let {
            x: ws,
            y: Gs
          } = ss;
          const us = (0, Es.h)();
          if (null === us || void 0 === us || !us.renderFrame.hasView) return null;
          const {
            renderFrame: ns,
            clientApi: cs,
            api: Ks
          } = us;
          let bs = 0;
          return (0, hG.g)(((ss, ws, Gs) => (bs = cs.getBlockId(ss, ws, Gs), 0 !== bs)), ns.cameraPosition, (0, hG.i)((ss => ms.v.viewProj(Ks.apiView, 0, ss)), ws, Gs, SG), hG.e, tG, RG) ? {
            pos: [tG[0], tG[1], tG[2]],
            normal: [RG[0], RG[1], RG[2]],
            name: (0, TG.e)(bs)
          } : null
        }
      },
      VG = {
        setBlockHighlight(ss) {
          var ws;
          null === (ws = (0, Es.h)()) || void 0 === ws || ws.setBlockHighlight(ss)
        }
      };
    var LG = Gs(2319),
      pG = Gs(40270),
      vG = Gs(45223),
      YG = Gs(45324),
      aG = Gs(2450),
      fG = Gs(868);
    const NG = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      XG = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * NG.fallbackRem,
        asked: new Set
      },
      AG = 2e3,
      dG = 4;
    let iG = [],
      su = !1,
      wu = !1,
      Gu = !1;
    const uu = new Set,
      nu = [];
    let cu = 0,
      Eu = null;

    function Ju() {
      return su && (0, pG.h)()
    }

    function Ku() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : us.gameBridge.latest("inventory");
      if (Gu && !wu) {
        for (const Gs of ss.player) {
          var ws;
          if (null !== Gs) ju(null !== (ws = Gs.icon) && void 0 !== ws ? ws : Gs.name, NG)
        }
        for (const ss of [...ms.M, ...iG]) ju(ss, XG);
        ou()
      }
    }

    function ju(ss, ws) {
      ws.asked.has(ss) || uu.has(ss) || ("model" === us.gameBridge.lookup("itemIcon", ss).kind ? (ws.asked.add(ss), nu.push({
        name: ss,
        slot: ws
      })) : uu.add(ss))
    }

    function bu(ss) {
      iG = ss, Ku()
    }

    function ou() {
      !Gu || wu || null !== Eu || 0 === nu.length || cu >= dG || (Eu = (0, fG.e)((() => {
        Eu = null;
        const ss = nu.shift();
        void 0 !== ss && Gu && (cu++, async function(ss, ws) {
          var Gs, ns;
          if (await (0, pG.l)(), !Gu) return void ws.asked.delete(ss);
          if (!(0, pG.h)()) return void(wu = !0);
          const cs = window.devicePixelRatio,
            Es = null !== (Gs = null === (ns = document.querySelector(ws.icon)) || void 0 === ns ? void 0 : ns.getBoundingClientRect().width) && void 0 !== Gs ? Gs : 0,
            Ks = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            bs = Math.round((Es > 0 ? Es : ws.fallbackRem * Ks) * cs);
          try {
            await us.gameBridge.query("blockIcon", {
              name: ss,
              size: bs,
              lineWidth: (0, aG.e)(cs)
            }) || ws.asked.delete(ss)
          } catch {
            ws.asked.delete(ss)
          }
        }(ss.name, ss.slot).finally((() => {
          cu--, ou()
        })), ou())
      }), {
        timeoutMs: AG
      }))
    }
    var Zu = Gs(6302),
      Uu = Gs(6269),
      Pu = Gs(45326),
      xu = Gs(5624),
      qu = Gs(5632);
    let ku = null,
      Qu = null;

    function Mu(ss) {
      const ws = ss.startsWith(qu.k),
        [Gs, us = Gs, ns = Gs] = (ws ? ss.slice(qu.k.length) : ss).split(qu.i);
      return {
        top: Gs,
        left: us,
        right: ns,
        half: ws
      }
    }

    function lu(ss) {
      const ws = null === ku ? void 0 : (0, xu.c)(ss),
        Gs = void 0 === ws ? 0 : ku.codes[ws];
      return 0 === Gs ? void 0 : ku.pool[Gs - 1]
    }
    var Cu = Gs(5616),
      mu = Gs(6256),
      gu = Gs(6296),
      ru = Gs(39744),
      Du = Gs(39771);
    const yu = "item:";
    let Fu = null,
      zu = null,
      Ou = null,
      Iu = null,
      eu = !1,
      Bu = !1;

    function Hu() {
      return Bu || (Bu = !0, (0, gu.k)().then((ss => {
        ss && (0, LG.e)()
      }))), Ou ??= Promise.all([(0, Cu.c)(), (Qu ??= Gs.e(1).then((() => Gs(68194))).then((ss => {
        let {
          BLOCK_FACE_RUNS: ws,
          BLOCK_FACES: Gs,
          MAX_FACE_ITEM_ID: us
        } = ss;
        ku = {
          codes: (0, qu.A)(ws, us + 1),
          pool: Gs.split(qu.t).map(Mu)
        }
      }), (ss => {
        throw Qu = null, ss
      })), Qu), (0, Du.c)(), Gs.e(251).then((() => Gs(37345)))]).then((ss => {
        let [, , ws, Gs] = ss;
        ws.followBundledTextures(), Fu = ws, zu = Gs, (0, LG.e)()
      }), (ss => {
        Ou = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", ss)
      })), Ou
    }

    function Tu(ss) {
      var ws, Gs;
      return null !== (ws = null === (Gs = (0, ru.k)()) || void 0 === Gs ? void 0 : Gs.textureUrl(ss)) && void 0 !== ws ? ws : Fu.itemSpriteUrl(ss)
    }

    function hu(ss) {
      var ws, Gs;
      return null !== (ws = null === (Gs = (0, ru.k)()) || void 0 === Gs ? void 0 : Gs.textureUrl(ss)) && void 0 !== ws ? ws : Fu.blockTextureUrl(ss)
    }

    function Su(ss) {
      var ws;
      return null !== (ws = (0, Cu.b)(ss)) && void 0 !== ws ? ws : ss
    }

    function tu(ss, ws) {
      var Gs, us, ns;
      return null !== (Gs = null !== (us = null !== (ns = hu(ss)) && void 0 !== ns ? ns : null === ws || void 0 === ws ? void 0 : ws.rotated[ss]) && void 0 !== us ? us : null === ws || void 0 === ws ? void 0 : ws.animated[ss]) && void 0 !== Gs ? Gs : Fu.notFoundUrl()
    }

    function Ru(ss) {
      return void 0 !== (0, xu.c)(ss) ? ss : /^[1-9][0-9]*$/.test(ss) ? (0, xu.e)(Number(ss)) : void 0
    }

    function Wu(ss) {
      var ws;
      if (ss.startsWith(yu)) {
        var Gs;
        const ws = (0, Cu.b)(ss.slice(5));
        return null !== (Gs = void 0 === ws ? null : Tu(ws)) && void 0 !== Gs ? Gs : Fu.notFoundUrl()
      }
      return null !== (ws = Fu.particleUrl(ss)) && void 0 !== ws ? ws : Fu.notFoundUrl()
    }

    function Vu(ss, ws) {
      return "StairsBlock" === ss ? ss : ws ? "SlabBlock" : "CubeBlock"
    }
    const Lu = {
        async blockIcon(ss) {
          var ws;
          let {
            name: us,
            size: ns,
            lineWidth: cs
          } = ss;
          await Hu();
          const Es = null !== (ws = Ru(us)) && void 0 !== ws ? ws : us,
            Ks = (0, gu.g)(Es, ns, cs);
          if (null !== Ks) return Ks;
          const bs = lu(Es),
            os = (0, xu.c)(Es),
            Zs = void 0 === os || null === zu ? void 0 : zu.itemTypeNameOf(os);
          if (null === Fu || void 0 === bs) return "";
          const Us = [bs.top, bs.left, bs.right].some((ss => null === hu(ss))),
            Ps = Us ? await (Iu ??= Gs.e(268).then((() => Gs(37562))).then((ss => (eu && (eu = !1, (0, LG.e)()), {
              rotated: ss.rotatedBlockTextures,
              animated: ss.animatedBlockTextures
            })), (ss => (Iu = null, eu = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", ss), null))), Iu) : null;
          if (Us && null === Ps) return "";
          const xs = {
              top: tu(bs.top, Ps),
              left: tu(bs.left, Ps),
              right: tu(bs.right, Ps),
              itemType: Vu(Zs, bs.half)
            },
            qs = (0, ru.g)(),
            ks = 0 === qs ? Es : `${Es}#${qs}`;
          return (await (0, mu.d)()).drawBlockIconUrl(ks, ns, cs, (() => xs))
        }
      },
      pu = {
        itemIcon: function(ss) {
          var ws, Gs, ns, cs;
          if (null === Fu) return Hu(), us.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ss);
          if ((0, Uu.i)(ss)) return {
            kind: "icon",
            url: null !== (Gs = null !== (ns = null === (cs = (0, ru.k)()) || void 0 === cs ? void 0 : cs.textureUrl(ss)) && void 0 !== ns ? ns : Fu.ingameIconUrl(ss)) && void 0 !== Gs ? Gs : Fu.notFoundUrl()
          };
          if (ss.startsWith(Uu.d)) return {
            kind: "icon",
            url: Wu(ss.slice(Uu.d.length))
          };
          if (0 === (0, xu.g)()) return (0, Pu.d)(), us.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ss);
          const Es = null !== (ws = Ru(ss)) && void 0 !== ws ? ws : ss,
            Ks = (0, xu.c)(Es),
            bs = void 0 === Ks ? void 0 : zu.itemTypeNameOf(Ks);
          if (void 0 !== lu(Es)) return {
            kind: "drawnBlock"
          };
          const os = function(ss) {
            var ws;
            return null !== (ws = Tu(Su(ss))) && void 0 !== ws ? ws : Fu.notFoundUrl()
          }(Es);
          if ((0, gu.j)(Es) && ! function(ss) {
              const ws = (0, ru.k)();
              return null !== ws && (null !== ws.textureUrl(Su(ss)) || (0, gu.d)(ss).some((ss => null !== ws.modelUrl(ss))))
            }(Es)) return {
            kind: "model",
            url: os,
            drawn: (0, gu.h)(Es)
          };
          if ("Gun" === bs) return {
            kind: "gun",
            url: os
          };
          if (void 0 !== Ks && "GrayscaleArmour" === zu.itemTypeOf(Ks) || Object.hasOwn(Zu.e, Es)) {
            var Zs;
            const ws = null !== (Zs = (0, Zu.h)(ss)) && void 0 !== Zs ? Zs : (0, Zu.h)(Es);
            if (ws) return {
              kind: "item",
              url: os,
              tint: ws
            }
          }
          return {
            kind: "item",
            url: os
          }
        },
        hasIcon: function(ss) {
          return void 0 !== Ru(ss) || (0, Uu.i)(ss) || ss.startsWith(Uu.d)
        },
        isItemName: function(ss) {
          return void 0 !== Ru(ss)
        }
      };

    function vu() {
      (0, us.installPageSources)({
        commands: {
          ...us.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: vG.q,
          prewarmCreativeIcons: bu
        },
        queries: Lu,
        lookups: {
          ...us.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...pu,
          Jm: vG.g,
          drawCallStats: YG.i,
          iconsDrawAhead: Ju
        }
      }), (0, LG.e)(), Hu(), (0, Hw.isWebKit)() || (0, pG.l)(), su || (su = !0, os.j.subscribe("gameJoined", (() => {
        var ss;
        Gu = !1, null === (ss = Eu) || void 0 === ss || ss(), Eu = null;
        for (const {
            name: ws,
            slot: Gs
          }
          of nu.splice(0)) Gs.asked.delete(ws)
      })), os.j.subscribe("gamePlayable", (() => {
        Gu = !0, Ku()
      })), us.gameBridge.subscribe("inventory", Ku), us.gameBridge.subscribe("itemIconsVersion", (() => {
        uu.clear(), Ku()
      })))
    }
    var Yu = Gs(683),
      au = Gs(43898);

    function fu(ss) {
      if (null === ss || void 0 === ss || !ss.isCoreRunning) return null;
      const {
        api: ws,
        chunks: Gs,
        items: us,
        tables: ns
      } = ss;
      return {
        playerFeet() {
          const ss = ws.zC(ws.localId);
          return null !== ss && void 0 !== ss && ss.every(Number.isFinite) ? ss : null
        },
        chunkBlocks: ss => Gs.isLoaded(ss[0], ss[1], ss[2]) ? (ss, ws, us) => Gs.fb(ss, ws, us) : null,
        blockName: ss => ns.nameOfId(ss),
        inventory: () => ({
          slots: us.playerItems().map((ss => ss ? {
            name: ss.name,
            amount: ss.amount
          } : null)),
          heldSlot: us.selectedSlot
        }),
        nearby() {
          const Gs = [];
          for (let ns = 0; ns < ws.idStr.length; ns++) {
            var us;
            const cs = ws.idStr[ns],
              Es = ws.serverIds[ns],
              Ks = ws.kinds[ns];
            if (null === cs || ws.isLocal(Es) || Ks >>> ms.d !== ms.r.Lifeform) continue;
            const bs = ws.zC(Es),
              os = Yu.h[Ks & ms.h];
            bs && void 0 !== os && Gs.push({
              kind: "Player" === os ? "player" : os,
              name: null !== (us = ss.clientApi.getEntityName(cs)) && void 0 !== us ? us : null,
              position: bs
            })
          }
          return Gs
        },
        droppedItems() {
          let ss = 0;
          for (let Gs = 0; Gs < ws.idStr.length; Gs++) null !== ws.idStr[Gs] && ws.kinds[Gs] >>> ms.d === ms.r.Item && ss++;
          return ss
        }
      }
    }
    const Nu = {
        worldCodeAiChunk: ss => Promise.resolve((0, au.c)(fu((0, Es.h)()), ss)),
        worldCodeAiGameState: () => Promise.resolve((0, au.e)(fu((0, Es.h)())))
      },
      Xu = function(ss) {
        const ws = xG(),
          us = xG(),
          ns = new Set,
          cs = new Set,
          Es = () => {
            var ws, Gs;
            return null !== (ws = null === (Gs = ss.runtime()) || void 0 === Gs ? void 0 : Gs.currentViewer) && void 0 !== ws ? ws : null
          };
        let Ks = null,
          bs = null;
        const Zs = (ss, ws) => ({
            current: ss,
            watch(Gs) {
              let us = ss();
              return ws.add((() => {
                const ws = ss();
                ws !== us && (us = ws, Gs(ws))
              }))
            }
          }),
          Ps = ss => ({
            watch: ws => (ss.add(ws), () => {
              ss.delete(ws)
            })
          }),
          xs = ss => {
            const ws = Es(),
              Gs = null === ws || void 0 === ws ? void 0 : ws.view;
            ws && Gs && ws.seek(Math.max(0, Math.min(Gs.totalTicks - 1, Gs.vo + ss * Us.Gd)))
          },
          qs = {
            replay: Zs((() => {
              var ss;
              const ws = Es(),
                Gs = null !== (ss = null === ws || void 0 === ws ? void 0 : ws.view) && void 0 !== ss ? ss : null;
              return null === ws || null === Gs || Gs.state === Us.td.None ? (Ks = null, null) : (Ks = (0, is.n)(Ks, {
                id: ws.id,
                vo: Gs.vo,
                totalTicks: Gs.totalTicks,
                bk: Us.Gd,
                playing: Gs.state === Us.td.Playing,
                speed: Gs.speed,
                cameraMode: Gs.cameraMode,
                freecam: "freecam" === Gs.cameraMode
              }), Ks)
            }), ws),
            replayEdits: Zs((() => {
              var ss;
              const ws = Es(),
                Gs = null !== (ss = null === ws || void 0 === ws ? void 0 : ws.view) && void 0 !== ss ? ss : null;
              return null === ws || null === Gs || Gs.state === Us.td.None ? (bs = null, null) : (bs = (0, is.n)(bs, {
                cameraKeyframes: [...ws.keyframes],
                playbackMark: Gs.mark,
                fileName: ws.fileName,
                unsavedChanges: ws.unsavedChanges,
                suggestSaveAs: ws.suggestSaveAs
              }), bs)
            }), ws),
            replayRecorder: Zs((() => {
              var ws, Gs;
              return null !== (ws = null === (Gs = ss.runtime()) || void 0 === Gs ? void 0 : Gs.recorder.current) && void 0 !== ws ? ws : ZG.e.states.replayRecorder.current()
            }), us),
            replayVideoExporting: {
              current: jG.e,
              watch: ss => (0, os.n)("replayViewer|videoExportChanged", (() => {
                ss((0, jG.e)())
              }))
            }
          },
          ks = {
            replayUiActionRequested: Ps(cs),
            replayViewerRequested: Ps(ns)
          },
          Qs = ss => {
            for (const ws of ns) ws(ss)
          },
          Ms = () => {
            var us;
            !0 === (null === (us = Es()) || void 0 === us ? void 0 : us.isOpen) && Promise.all([Gs.e(127), Gs.e(88)]).then((() => Gs(68188))).then((Gs => {
              let {
                startWasmReplayVideoExport: us
              } = Gs;
              return us({
                viewer: Es,
                canvas: () => {
                  var ws, Gs;
                  return null !== (ws = null === (Gs = ss.canvas) || void 0 === Gs ? void 0 : Gs.call(ss)) && void 0 !== ws ? ws : null
                },
                watchViewer: ws.add,
                requestViewer: Qs
              })
            }), (ss => {
              console.error("Couldn't load the video export", ss), oG.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((ss => {
              console.error("The video export failed", ss)
            }))
          },
          ls = {
            replayAction(ss) {
              if ((0, jG.e)()) return;
              const ws = Es();
              switch (ss) {
                case "replaySkipBack":
                  xs(-1);
                  break;
                case "replaySkipForward":
                  xs(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== ws && void 0 !== ws && ws.view && ws.setSpeed((0, KG.d)(ws.view.speed, "replaySpeedUp" === ss ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === ws || void 0 === ws || ws.addKeyframe()
              }
            },
            setReplayPlaying(ss) {
              var ws, Gs;
              (0, jG.e)() || (ss ? null === (ws = Es()) || void 0 === ws || ws.play() : null === (Gs = Es()) || void 0 === Gs || Gs.pause())
            },
            seekReplay(ss) {
              var ws;
              let {
                vo: Gs,
                ignorePlaybackMark: us
              } = ss;
              null === (ws = Es()) || void 0 === ws || ws.seek(Gs, null !== us && void 0 !== us && us)
            },
            setReplayCameraMode(ss) {
              var ws;
              null === (ws = Es()) || void 0 === ws || ws.setCameraMode(ss)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(ss) {
              var ws;
              null === (ws = Es()) || void 0 === ws || ws.setKeyframe(ss)
            },
            moveReplayCameraKeyframe(ss) {
              var ws;
              let {
                from: Gs,
                to: us
              } = ss;
              null === (ws = Es()) || void 0 === ws || ws.moveKeyframe(Gs, us)
            },
            deleteReplayCameraKeyframes(ss) {
              var ws;
              let {
                start: Gs,
                end: us
              } = ss;
              null === (ws = Es()) || void 0 === ws || ws.deleteKeyframes(Gs, us)
            },
            setReplayPlaybackMark(ss) {
              var ws;
              null === (ws = Es()) || void 0 === ws || ws.setMark(ss)
            },
            cropReplay(ss) {
              var ws, Gs;
              let {
                start: us,
                end: ns
              } = ss;
              return !(0, jG.e)() && (null !== (ws = null === (Gs = Es()) || void 0 === Gs ? void 0 : Gs.crop(us, ns)) && void 0 !== ws && ws)
            },
            holdReplayForShaderPackFailure(ss) {
              const ws = Es();
              ws && (ws.holdForShaderPackFailure(), function(ss) {
                Promise.resolve().then((() => Gs(5141))).then((ws => {
                  let {
                    shaderPackPage: Gs
                  } = ws;
                  Gs.block(ss)
                })).catch((ss => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", ss)
                }))
              }(ss))
            },
            exportReplayVideo() {
              Ms()
            },
            toggleRecording() {
              var ws;
              null === (ws = ss.runtime()) || void 0 === ws || ws.recorder.toggleRecording()
            },
            saveClip() {
              var ws;
              null === (ws = ss.runtime()) || void 0 === ws || ws.recorder.saveClip()
            },
            setRecorderPrefs(ws) {
              var Gs;
              let {
                clipping: us,
                clipSeconds: ns
              } = ws;
              null === (Gs = ss.runtime()) || void 0 === Gs || Gs.recorder.setPrefs(us, ns)
            },
            setReplayViewerOpen(ws) {
              var Gs;
              (0, Mw.d)(ws) && (null === (Gs = ss.runtime()) || void 0 === Gs || Gs.recorder.viewerShown(ws))
            },
            recordFlyingMiddleText(ws) {
              var Gs;
              let {
                content: us,
                Sc: ns,
                angle: cs,
                tc: Es
              } = ws;
              null === (Gs = ss.runtime()) || void 0 === Gs || Gs.recorder.recordFlyingText(JSON.stringify(us), ns, cs, Es)
            },
            dragReplayCamera(ws) {
              var Gs;
              let {
                dx: us,
                dy: ns
              } = ws;
              null === (Gs = ss.freecam()) || void 0 === Gs || Gs.drag(us, ns)
            },
            moveReplayFreecam(ws) {
              var Gs;
              null === (Gs = ss.freecam()) || void 0 === Gs || Gs.move(ws)
            },
            holdReplayFreecamVertical(ws) {
              var Gs;
              let {
                action: us,
                held: ns
              } = ws;
              null === (Gs = ss.freecam()) || void 0 === Gs || Gs.holdVertical(us, ns)
            }
          },
          Cs = ss => {
            var ws;
            const Gs = Es(),
              us = null !== (ws = null === Gs || void 0 === Gs ? void 0 : Gs.view) && void 0 !== ws ? ws : null;
            UG.has(ss) ? (ss => {
              for (const ws of cs) ws(ss)
            })(ss) : PG.has(ss) ? ls.replayAction(ss) : "replayPlayPause" === ss ? Gs && us && us.state !== Us.td.None && ls.setReplayPlaying(us.state !== Us.td.Playing) : "replayChangeCameraMode" === ss ? null === Gs || void 0 === Gs || Gs.cycleCameraMode() : "replayExit" === ss ? !0 === (null === Gs || void 0 === Gs ? void 0 : Gs.inPlayback) && (0, tw.k)((0, bG.f)()) : "replayExportVideo" === ss && Ms()
          };
        let ms = !1;
        return {
          states: qs,
          events: ks,
          commands: ls,
          lookups: {
            replayCamera() {
              var ws, Gs, us;
              return !0 !== (null === (ws = Es()) || void 0 === ws ? void 0 : ws.isOpen) ? null : null !== (Gs = null === (us = ss.cameraView) || void 0 === us ? void 0 : us.call(ss)) && void 0 !== Gs ? Gs : null
            },
            leaveGameReloadsPage() {
              var ss;
              return !0 === (null === (ss = Es()) || void 0 === ss ? void 0 : ss.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var ss;
              const Gs = !0 === (null === (ss = Es()) || void 0 === ss ? void 0 : ss.inPlayback);
              Gs !== ms && (ms = Gs, os.j.bo("connectedGameChanged")), ws.fire()
            },
            recorderChanged: us.fire,
            keyDown: ss => {
              var ws;
              switch (ss) {
                case "recordGame":
                  return void ls.toggleRecording();
                case "recordClip":
                  return void((0, Mw.c)() || ls.saveClip())
              }(0, jG.e)() || ("replayViewerOpen" !== ss ? ss.startsWith("replay") && ((0, Mw.c)() || !0 === (null === (ws = Es()) || void 0 === ws ? void 0 : ws.inPlayback)) && Cs(ss) : Qs("toggle"))
            }
          }
        }
      }({
        runtime: ns.k,
        cameraView: () => {
          var ss;
          const ws = null === (ss = (0, Es.h)()) || void 0 === ss ? void 0 : ss.renderFrame;
          if (!ws) return null;
          const [Gs, us, ns] = ws.cameraPosition, [cs, Ks, bs] = ws.cameraDirection;
          return {
            position: [Gs, us, ns],
            direction: [cs, Ks, bs]
          }
        },
        canvas: () => {
          var ss, ws, Gs;
          return null !== (ss = null === (ws = (Gs = (0, cs.N)()).canvas) || void 0 === ws ? void 0 : ws.call(Gs)) && void 0 !== ss ? ss : null
        },
        freecam: ns.h
      }),
      Au = {
        states: {
          ...Zw,
          ...qw.h,
          ...Xu.states,
          ...QG,
          ...ps
        },
        events: {
          ...Uw,
          ...Qs,
          ...qw.f,
          ...zs.c,
          ...HG.h,
          ...Xu.events,
          ...MG,
          ...Fs.j
        },
        commands: {
          ...ys,
          ...Pw,
          ...Ms,
          ...qw.d,
          ...wG,
          ...BG,
          ...Fs.f,
          ...Vw,
          ...Xu.commands,
          ...FG,
          ...vs,
          ...VG,
          ...kw
        },
        queries: {
          ...qw.g,
          ...Nu
        },
        lookups: {
          ...xw,
          ...Ss,
          ...HG.k,
          ...Xu.lookups,
          ...Ds,
          ...JG,
          ...WG,
          ...Ys
        }
      };

    function du() {
      (0, Ks.i)(ks.r), (0, ns.m)(Xu.feed), (0, zs.e)(), GG || (GG = !0, (0, ks.o)(Bs.n, (ss => {
        const ws = (0, Ts.f)(Bs.n, ss);
        "string" === typeof ws && Promise.resolve().then((() => Gs(4746))).then((ss => {
          let {
            onCosmeticPackGranted: Gs
          } = ss;
          Gs(ws)
        }))
      })), (0, ks.o)(Bs.bb, (ss => {
        const ws = (0, Ts.f)(Bs.bb, ss);
        "number" === typeof ws && os.j.bo("serverUpdating", Date.now() + ws, !0)
      })), (0, ks.o)(Bs.G, (ss => {
        const ws = (0, Ts.f)(Bs.G, ss);
        if ((0, Ts.c)(ws)) {
          const {
            Xs: ss,
            ds: Gs
          } = ws;
          (0, iw.d)({
            Xs: "string" === typeof ss ? ss : null,
            ds: "string" === typeof Gs ? Gs : null
          })
        }
      })), (0, ks.o)(Zs.cc.NewUiRequest, (ss => {
        const ws = (0, Ts.i)(ss);
        (0, Ts.c)(ws) && "number" === typeof ws.id && (0, Ts.c)(ws.clientParameters) && (0, sG.g)(ws.id, ws.clientParameters)
      })), (0, ks.o)(Bs.T, (ss => {
        const ws = (0, Ts.f)(Bs.T, ss);
        "number" === typeof ws && (0, sG.k)(ws)
      })), (0, ks.l)(sG.e), (0, ks.o)(Zs.cc.UiRequestPopup, (ss => {
        const ws = (0, Ts.i)(ss);
        if ((0, Ts.c)(ws) && "number" === typeof ws.id && ("string" === typeof ws.text || (0, Ts.c)(ws.text) && "string" === typeof ws.text.translationKey)) {
          const ss = ws.id;
          (0, sG.n)(ss, ws.text, !0 === ws.destructive, (ws => {
            wG.answerUiRequest({
              id: ss,
              Uj: ws
            })
          }))
        }
      })), (0, ks.o)(Zs.cc.TopRightHelper, (ss => {
        const ws = (0, Ts.i)(ss);
        void 0 !== ws && os.j.bo("TopRightHelper", ws, !0)
      })), (0, ks.o)(Zs.cc.TaskProgress, (ss => {
        const ws = (0, Ts.i)(ss);
        (0, Ts.c)(ws) && "string" === typeof ws.taskId && "number" === typeof ws.progress && (0, dw.e)({
          taskId: ws.taskId,
          progress: ws.progress
        })
      }))), zG || (zG = !0, (0, ks.o)(Bs.u, (ss => {
        const ws = (0, Ts.f)(Bs.u, ss);
        (0, Ts.c)(ws) && os.j.bo("showShopFromServer", {
          toggle: ws.LG,
          pG: ws.pG
        }, !0)
      })), (0, ks.o)(Zs.cc.OverShopInfo, (ss => {
        const ws = (0, Ts.i)(ss);
        (0, Ts.c)(ws) && os.j.bo("overShopInfo", ws.info, !0)
      })), (0, ks.o)(Zs.cc.ShowShopTutorial, (() => {
        os.j.bo("showShopTutorial", null, !0)
      }))), rG || (rG = !0, (0, ks.i)((() => {
        var ss;
        (0, lG.resetLeaveEvents)(), null === (ss = DG) || void 0 === ss || ss(), DG = (0, ks.e)() ? (0, mG.onVisitSessionGameServerConnected)(ks.e) : null, (0, ks.e)() || os.j.FQ()
      })), (0, ks.o)(Zs.cc.SetCookie, (ss => {
        const ws = (0, Ts.i)(ss),
          Gs = (0, tw.b)().gameNameWithVariation;
        (0, Ts.c)(ws) && "string" === typeof ws.key && null !== Gs && (0, CG.setCookie)(Gs, ws.key, ws.value)
      })), (0, ks.o)(Zs.cc.LeaveValues, (ss => {
        const ws = (0, Ts.i)(ss);
        if ((0, Ts.c)(ws) && "string" === typeof ws.leaveEventType) {
          const {
            leaveEventType: ss,
            category: Gs,
            subCategory: us,
            value: ns
          } = ws;
          (0, lG.updateLeaveValue)({
            leaveEventType: ss,
            category: Gs,
            subCategory: us,
            value: ns
          })
        }
      })), (0, ks.o)(Zs.cc.CustomAnalyticsEvent, (ss => {
        const ws = (0, Ts.i)(ss);
        if ((0, Ts.c)(ws) && "string" === typeof ws.cat1) {
          const {
            cat1: ss,
            cat2: Gs,
            cat3: us,
            value: ns
          } = ws;
          (0, lG.logCustomAnalyticsEvent)({
            cat1: ss,
            cat2: Gs,
            cat3: us,
            value: ns
          })
        }
      })), (0, ks.o)(Zs.cc.ProgressionEvent, (ss => {
        const ws = (0, Ts.i)(ss);
        if ((0, Ts.c)(ws)) {
          const {
            type: ss,
            location1: Gs,
            location2: us,
            location3: ns,
            score: cs
          } = ws;
          (0, lG.logProgressionEvent)({
            type: ss,
            location1: Gs,
            location2: us,
            location3: ns,
            score: cs
          })
        }
      })), (0, ks.o)(Zs.cc.ResourceEvent, (ss => {
        const ws = (0, Ts.i)(ss);
        if ((0, Ts.c)(ws)) {
          const {
            type: ss,
            resourceType: Gs,
            amount: us,
            category: ns,
            itemName: cs
          } = ws;
          (0, lG.logResourceEvent)({
            type: ss,
            resourceType: Gs,
            amount: us,
            category: ns,
            itemName: cs
          })
        }
      })), (0, ks.o)(Zs.cc.LeaderboardResponse, (ss => {
        const ws = (0, Ts.i)(ss);
        if ((0, Ts.c)(ws)) {
          const {
            category: ss,
            timeframe: Gs,
            seeTop: us,
            data: ns
          } = ws;
          os.j.bo("leaderboardResponse", {
            category: ss,
            timeframe: Gs,
            seeTop: us,
            data: ns
          })
        }
      })), (0, ks.o)(Bs.y, (ss => {
        const ws = (0, Ts.f)(Bs.y, ss);
        "string" === typeof ws && (0, gG.e)(ss.conn, ws)
      })), (0, ks.o)(Bs.A, (ss => {
        const ws = (0, Ts.f)(Bs.A, ss);
        "string" === typeof ws && console.error(`[logErrorToConsole]: ${ws}`)
      }))), Rs(), (0, HG.d)(), Ww || (Ww = !0, (0, ks.o)(Bs.j, (ss => {
        const ws = (0, Ts.f)(Bs.j, ss);
        void 0 !== ws && (0, Rw.i)(ws)
      }))), Aw(), ew(), Ns || (Ns = !0, (0, cs.t)(Xs)), us.gameBridge.attach(Au), vu()
    }
  },
  39771: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Es,
      c: () => Ks
    });
    var us = Gs(39778);
    let ns = null,
      cs = null;

    function Es() {
      return ns ??= Gs.e(83).then((() => Gs(45640))).catch((ss => {
        throw ns = null, ss
      })), ns
    }

    function Ks() {
      return cs ??= Promise.all([Es(), (0, us.e)()]).then((ss => {
        let [ws] = ss;
        return ws
      }), (ss => {
        throw cs = null, ss
      })), cs
    }
  },
  39607: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns
    });
    const us = {
      wait: function(ss) {
        return new Promise((ws => {
          setTimeout(ws, ss)
        }))
      },
      stallMs: 2e4
    };
    class ns {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : us;
        this.url = ss, this.options = ws, this.timing = Gs, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ss
      }
      ready() {
        if (null === this.fetched) {
          const ss = new AbortController;
          this.fetchAbort = ss, this.fetched = this.fetchWithRetries(ss.signal).then((ws => (this.fetchAbort === ss && (this.fetchAbort = null), ws)))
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
        for (let ws = 0;; ws++) {
          const Gs = new URL(this.url);
          if (ws > 0 && Gs.searchParams.set("cache-bust", `${Date.now()}-${ws}`), await this.fetchWhole(Gs, ss)) return this.scriptUrl = Gs, !0;
          if (ws >= 3 || ss.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** ws), ss.aborted) return !1
        }
      }
      async fetchWhole(ss, ws) {
        const Gs = new AbortController;
        let us;
        const ns = () => {
            clearTimeout(us), us = setTimeout((() => {
              Gs.abort()
            }), this.timing.stallMs)
          },
          cs = () => {
            Gs.abort()
          };
        ws.addEventListener("abort", cs, {
          once: !0
        }), ns();
        try {
          var Es;
          const ws = await fetch(ss, {
            signal: Gs.signal
          });
          if (!ws.ok) return !1;
          const us = null === (Es = ws.body) || void 0 === Es ? void 0 : Es.getReader();
          if (!us) return !1;
          for (;;) {
            const {
              done: ss
            } = await us.read();
            if (ss) return !0;
            ns()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(us), ws.removeEventListener("abort", cs)
        }
      }
    }
  },
  41055: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us
    });
    const us = {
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
  37361: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us,
      f: () => ns
    });
    const us = "bedwarsQuickBuy",
      ns = ["damage", "protection", "generator"]
  },
  43094: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us,
      f: () => ns
    });
    const us = ["description", "label"];

    function ns(ss) {
      const ws = ss.type;
      return {
        type: ws,
        params: ss[ws]
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);