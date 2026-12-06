export const id = 60;
export const ids = [60];
export const modules = {
  43001: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => zs,
      g: () => Es,
      k: () => os
    });
    const ks = 6e3;

    function os(ss, Cs) {
      return [Math.floor(ss[0] / Cs) * Cs, Math.floor(ss[1] / Cs) * Cs, Math.floor(ss[2] / Cs) * Cs]
    }

    function Es(ss) {
      const Cs = (null !== ss && void 0 !== ss ? ss : "").match(/-?\d+(?:\.\d+)?/g);
      return Cs && Cs.length >= 3 ? [Number(Cs[0]), Number(Cs[1]), Number(Cs[2])] : null
    }

    function Ps(ss, Cs) {
      return ss === Cs ? String(ss) : `${ss}-${Cs}`
    }

    function Os(ss, Cs, ts, ks) {
      const os = [];
      let Es = new Map;
      for (let Ps = ss[2]; Ps < ss[2] + Cs; Ps++) {
        const Os = new Map;
        let zs = ss[0];
        for (; zs < ss[0] + Cs;) {
          const os = ks(zs, ts, Ps);
          let hs = zs;
          for (; hs + 1 < ss[0] + Cs && ks(hs + 1, ts, Ps) === os;) hs++;
          if (null !== os) {
            const ss = `${zs} ${hs} ${os}`,
              Cs = Es.get(ss);
            Cs ? (Cs.z1 = Ps, Es.delete(ss), Os.set(ss, Cs)) : Os.set(ss, {
              x0: zs,
              x1: hs,
              z0: Ps,
              z1: Ps,
              name: os
            })
          }
          zs = hs + 1
        }
        os.push(...Es.values()), Es = Os
      }
      return os.push(...Es.values()), os.sort(((ss, Cs) => ss.z0 - Cs.z0 || ss.x0 - Cs.x0)).map((ss => `x${Ps(ss.x0,ss.x1)} z${Ps(ss.z0,ss.z1)} ${ss.name}`))
    }

    function zs(ss, Cs, ts, os) {
      let Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ks;
      const zs = [ss[0] + Cs - 1, ss[1] + Cs - 1, ss[2] + Cs - 1],
        hs = null !== os && os.every(((Cs, ts) => Math.floor(Cs) >= ss[ts] && Math.floor(Cs) <= zs[ts])),
        ps = [`The chunk from ${ss.join(" ")} to ${zs.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== os && ps.push(`The player's feet are at ${os.map(Math.floor).join(" ")}, ${hs?"in this chunk":"outside this chunk"}.`);
      const xs = [];
      for (let ks = ss[1]; ks <= zs[1]; ks++) {
        const os = Os(ss, Cs, ks, ts).join("; "),
          Es = xs[xs.length - 1];
        (null === Es || void 0 === Es ? void 0 : Es.boxes) === os ? Es.to = ks : xs.push({
          from: ks,
          to: ks,
          boxes: os
        })
      }
      const Ds = xs.filter((ss => "" !== ss.boxes));
      0 === Ds.length && ps.push("It is all air.");
      let qs = ps.join("\n").length;
      for (const ks of Ds) {
        const ss = `y${Ps(ks.from,ks.to)}: ${ks.boxes}`;
        if (qs += ss.length + 1, qs > Es) {
          ps.push(`Cut short: the layers from y${ks.from} up aren't shown, as there are too many blocks.`);
          break
        }
        ps.push(ss)
      }
      return ps.join("\n")
    }
  },
  10985: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os
    });
    var ks = ts(12);

    function os() {
      return !ks.c.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  40029: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps,
      g: () => Es,
      h: () => os
    });
    const ks = [.25, .5, 1, 2, 4, 8, 16];

    function os(ss, Cs) {
      const ts = ks;
      let os = ts.indexOf(ss);
      return -1 === os && (os = ts.findIndex((Cs => Cs >= ss)), -1 === os && (os = ts.length - 1)), "up" === Cs ? ts[Math.min(os + 1, ts.length - 1)] : ts[Math.max(os - 1, 0)]
    }

    function Es(ss) {
      return ss <= ks[0]
    }

    function Ps(ss) {
      return ss >= ks[ks.length - 1]
    }
  },
  42242: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es,
      g: () => Ps
    });
    var ks = ts(14);
    let os = !1;

    function Es() {
      return os
    }

    function Ps(ss) {
      os !== ss && (os = ss, ks.j.vx("replayViewer|videoExportChanged"))
    }
  },
  39584: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os,
      c: () => Es
    });
    let ks = !1;

    function os() {
      return ks
    }

    function Es(ss) {
      return ks !== ss && (ks = ss, !0)
    }
  },
  42196: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es
    });
    var ks = ts(14),
      os = ts(2380);

    function Es(ss) {
      let {
        taskId: Cs,
        progress: ts
      } = ss;
      const ks = os.e.get("_tasks");
      null !== ks && void 0 !== ks && ks[Cs] && os.e.apply({
        _tasks: {
          ...ks,
          [Cs]: {
            ...ks[Cs],
            progress: ts
          }
        }
      })
    }
    ks.j.subscribe("clientTaskProgress", (ss => {
      Es(ss)
    }))
  },
  42979: (ss, Cs, ts) => {
    ts.d(Cs, {
      A: () => ps,
      C: () => Ts,
      c: () => qs,
      f: () => Hs,
      j: () => hs,
      n: () => xs,
      r: () => Ds,
      v: () => zs,
      y: () => Ps
    });
    var ks = ts(2380),
      os = ts(14),
      Es = ts(2398);
    const Ps = (0, Es.j)((function() {
        var ss, Cs, ts, os;
        return {
          health: null !== (ss = ks.e.get("_health")) && void 0 !== ss ? ss : null,
          maxHealth: null !== (Cs = ks.e.get("_totalMaxHealth")) && void 0 !== Cs ? Cs : null,
          shield: null !== (ts = ks.e.get("_shield")) && void 0 !== ts ? ts : null,
          maxShield: null !== (os = ks.e.get("maxShield")) && void 0 !== os ? os : null
        }
      }), [], (0, Es.i)("_health", "_totalMaxHealth", "_shield", "maxShield")),
      Os = [{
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

    function zs(ss, Cs) {
      return Os[(ss ? 2 : 0) + (Cs ? 1 : 0)]
    }
    const hs = (0, Es.j)((function() {
      var ss;
      return null !== (ss = ks.e.get("_aura")) && void 0 !== ss ? ss : null
    }), [], (0, Es.i)("_aura"));

    function ps(ss) {
      return {
        watch: Cs => (0, os.l)("shotPlayer", (ts => {
          let {
            playerId: ks,
            damage: os,
            wasCrit: Es,
            distance: Ps
          } = ts;
          ss(ks) && Cs({
            damage: os,
            wasCrit: Es,
            distance: Ps
          })
        }))
      }
    }

    function xs(ss) {
      return (0, Es.c)("chat", (Cs => {
        let {
          serverChatMsgId: ts,
          worldCodeLineId: ks,
          content: os,
          chatterEId: Es,
          chatterObjectsToReplay: Ps
        } = Cs;
        return {
          serverChatMsgId: null !== ts && void 0 !== ts ? ts : null,
          worldCodeLineId: null !== ks && void 0 !== ks ? ks : null,
          content: os,
          author: Es ? ss(Es) : null,
          hiddenFromReplay: !0 === Ps
        }
      }))
    }
    const Ds = (0, Es.c)("chatRemoved");
    class qs {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const ts = this.shown;
        return ss !== this.needed && (this.needed = ss, this.neededSince = Cs, null === ss && (this.shown = null)), this.shown !== this.needed && Cs - this.neededSince > 200 && (this.shown = this.needed), this.shown !== ts
      }
    }

    function fs(ss) {
      return [{
        translationKey: `touchKeys:${ss}`
      }]
    }
    const Hs = {
      open: fs("open"),
      close: fs("close"),
      milk: fs("milk"),
      shear: fs("shear"),
      tame: fs("tame"),
      feed: fs("feed"),
      ride: fs("ride")
    };

    function Ts(ss) {
      return [{
        translationKey: "touchKeys:tameWith"
      }, " ", {
        icon: ss
      }]
    }
  },
  39032: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      e: () => Ps
    });
    var ks = ts(5219);
    let os = null,
      Es = null;

    function Ps() {
      return Es ??= ts.e(267).then((() => ts(38868))).then((ss => {
        let {
          ITEM_SPRITES: Cs,
          ITEM_SPRITES_WITHOUT_FILE: ts,
          ITEM_FILES_WITHOUT_SPRITE: Es
        } = ss;
        os = function(ss, Cs, ts) {
          const os = new Set,
            Es = (0, ks.E)(Cs);
          let Ps = 0;
          for (const [ks, Os] of ss.entries()) ks === Es[Ps] ? Ps++ : os.add(Os);
          if ("" !== ts)
            for (const Os of ts.split(ks.w)) os.add(Os);
          return os
        }(Cs.split(ks.w), ts, Es)
      }), (ss => {
        throw Es = null, ss
      })), Es
    }

    function Os(ss) {
      var Cs, ts;
      return null !== (Cs = null === (ts = os) || void 0 === ts ? void 0 : ts.has(ss)) && void 0 !== Cs && Cs
    }
  },
  42994: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ks,
      d: () => Es,
      f: () => os
    });
    const ks = 128;

    function os(ss, Cs, ts, ks) {
      const os = 2 * Cs - 1,
        Es = 1 - 2 * ts,
        Ps = ss(0) - os * ss(3),
        Os = ss(4) - os * ss(7),
        zs = ss(8) - os * ss(11),
        hs = ss(1) - Es * ss(3),
        ps = ss(5) - Es * ss(7),
        xs = ss(9) - Es * ss(11);
      ks[0] = Os * xs - zs * ps, ks[1] = zs * hs - Ps * xs, ks[2] = Ps * ps - Os * hs;
      const Ds = ks[0] * ss(3) + ks[1] * ss(7) + ks[2] * ss(11) < 0 ? -1 : 1,
        qs = Math.hypot(ks[0], ks[1], ks[2]) * Ds;
      return ks[0] /= qs, ks[1] /= qs, ks[2] /= qs, ks
    }

    function Es(ss, Cs, ts, ks, os, Es) {
      const Ps = [Math.floor(Cs[0]), Math.floor(Cs[1]), Math.floor(Cs[2])],
        Os = [0, 0, 0],
        zs = [1 / 0, 1 / 0, 1 / 0],
        hs = [1 / 0, 1 / 0, 1 / 0];
      for (let Ds = 0; Ds < 3; Ds++) Os[Ds] = Math.sign(ts[Ds]), 0 !== Os[Ds] && (hs[Ds] = Math.abs(1 / ts[Ds]), zs[Ds] = (Ps[Ds] + (Os[Ds] > 0 ? 1 : 0) - Cs[Ds]) / ts[Ds]);
      let ps = 0,
        xs = Math.abs(ts[0]) > Math.abs(ts[1]) ? 0 : 1;
      for (Math.abs(ts[2]) > Math.abs(ts[xs]) && (xs = 2); ps <= ks;) {
        if (ss(Ps[0], Ps[1], Ps[2])) return os[0] = Ps[0], os[1] = Ps[1], os[2] = Ps[2], Es[0] = 0, Es[1] = 0, Es[2] = 0, Es[xs] = -Os[xs], !0;
        xs = zs[0] < zs[1] ? 0 : 1, zs[2] < zs[xs] && (xs = 2), ps = zs[xs], Ps[xs] += Os[xs], zs[xs] += hs[xs]
      }
      return !1
    }
  },
  36343: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => fs,
      d: () => qs,
      h: () => ps,
      j: () => xs,
      l: () => zs,
      m: () => hs,
      n: () => Os
    });
    var ks = ts(4391),
      os = ts(14);
    const Es = {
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

    function Ps() {
      return (0, ks.p)("frame")
    }

    function Os(ss, Cs) {
      if (!Ps()) return Cs();
      const ts = performance.now();
      try {
        return Cs()
      } finally {
        const Cs = performance.now() - ts;
        Es[ss] += Cs, Es.maxMs = Math.max(Es.maxMs, Cs)
      }
    }

    function zs(ss) {
      Ps() && (ss ? Es.modelPageDraws++ : Es.pageDraws++)
    }

    function hs() {
      Ps() && Es.workerDraws++
    }

    function ps() {
      Ps() && Es.workerAskedMs < 0 && (Es.workerAskedMs = performance.now())
    }

    function xs() {
      Ps() && Es.workerStartedMs < 0 && (Es.workerStartedMs = performance.now())
    }
    let Ds = null;

    function qs() {
      return Ds
    }

    function fs() {
      return {
        ...Es
      }
    }
    os.j.subscribe("gameJoined", (() => {
      Ps() && (Es.maxMs = 0, Ds = {
        atJoin: fs(),
        joinedMs: performance.now()
      })
    }))
  },
  39482: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => as,
      g: () => Fs,
      h: () => us,
      k: () => As,
      l: () => ns
    });
    var ks = ts(881),
      os = ts(91);
    const Es = new(ts(39039).d)(new URL(ts.p + ts.u(3), ts.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Ps = ts(1170),
      Os = ts(2717),
      zs = ts(36343);
    const hs = 1e4,
      ps = 3e4;
    let xs = null,
      Ds = null,
      qs = null,
      fs = !1,
      Hs = 0;
    const Ts = new Map;
    let Ms = null;
    const ws = new Map,
      Xs = new Map;

    function As(ss) {
      const Cs = new Promise(((Cs, ts) => {
        const ks = new Image;
        ks.crossOrigin = "anonymous", ks.fetchPriority = "high", ks.onload = () => {
          Cs(ks)
        }, ks.onerror = () => {
          ts(new Error(`A block icon's texture did not load: ${ss.slice(0,100)}`))
        }, ks.src = ss
      }));
      return (0, Os.h)(Cs)
    }

    function Ss(ss) {
      var Cs, ts;
      fs || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ss}`), fs = !0, null === (Cs = xs) || void 0 === Cs || Cs.terminate(), xs = null, Ds = null, ws.clear(), Xs.clear();
      for (const ks of Ts.values()) ks(null);
      Ts.clear(), null === (ts = Ms) || void 0 === ts || ts()
    }

    function us() {
      return null !== Ds
    }

    function ns() {
      return (0, zs.h)(), qs ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === ks.b.ios_icon_worker_v1 && (0, os.isWebKit)()) return;
        try {
          xs = await async function() {
            return await Es.ready(), Es.start()
          }()
        } catch (Os) {
          return void Ss(`did not start (${String(Os)})`)
        }
        let ss = () => {};
        const Cs = new Promise((Cs => {
          ss = Cs
        }));
        xs.onmessage = Cs => {
          let {
            data: ts
          } = Cs;
          if ("started" === ts.type) Ds = xs, (0, zs.j)(), ss();
          else if ("failed" === ts.type) Ss(`failed a draw (${ts.message})`);
          else {
            var ks;
            const ss = Ts.get(ts.id);
            ss && ((0, zs.m)(), ss(ts.url), Ts.delete(ts.id)), null === (ks = Ms) || void 0 === ks || ks()
          }
        }, xs.onerror = Cs => {
          Cs.preventDefault(), Ss(`stopped (${Cs.message||"its script did not load or run"})`), ss()
        };
        const ts = `did not start in ${ps/1e3} s`;
        await (0, Ps.k)(Cs, ps, ts).catch((() => {
          Ss(ts)
        }))
      }(), qs
    }

    function vs() {
      if (null !== Ms || 0 === Ts.size) return;
      const ss = new Promise((ss => {
          Ms = ss
        })),
        Cs = `did not answer in ${hs/1e3} s`;
      (0, Ps.k)(ss, hs, Cs).then((() => {
        Ms = null, vs()
      }), (() => {
        Ms = null, Ss(Cs)
      }))
    }

    function ls(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      ss.postMessage(Cs, ts)
    }

    function Vs(ss, Cs, ts, ks) {
      let os = Cs.get(ts);
      return void 0 === os && (os = ks().then((async Cs => {
        let {
          image: ts,
          request: ks
        } = Cs;
        try {
          const Cs = await createImageBitmap(ts);
          ls(ss, ks(Cs), [Cs])
        } catch (os) {
          Ss(`could not take an image (${String(os)})`)
        }
      })), os.catch((() => {
        Cs.get(ts) === os && Cs.delete(ts)
      })), Cs.set(ts, os)), os
    }
    async function Gs(ss, Cs) {
      ns();
      const ts = Ds;
      if (null === ts) return null;
      if (await ss(ts), Ds !== ts) return null;
      const ks = ++Hs;
      return new Promise((ss => {
        Ts.set(ks, ss), ls(ts, Cs(ks)), vs()
      }))
    }

    function as(ss, Cs, ts) {
      return Gs((Cs => Promise.all([ss.top, ss.left, ss.right].map((ss => function(ss, Cs) {
        return Vs(ss, ws, Cs, (async () => ({
          image: await As(Cs),
          request: ss => ({
            type: "texture",
            url: Cs,
            bitmap: ss
          })
        })))
      }(Cs, ss))))), (ks => ({
        type: "draw",
        id: ks,
        ...ss,
        size: Cs,
        outlineWidth: ts
      })))
    }

    function Fs(ss, Cs, ts, ks) {
      return Gs((ts => function(ss, Cs, ts) {
        return Vs(ss, Xs, Cs, (async () => {
          const {
            texture: ss,
            ...ks
          } = await ts();
          return {
            image: await As(ss),
            request: ss => ({
              type: "model",
              name: Cs,
              bitmap: ss,
              geometry: ks
            })
          }
        }))
      }(ts, ss, Cs)), (Cs => ({
        type: "drawModel",
        id: Cs,
        name: ss,
        size: ts,
        outlineWidth: ks
      })))
    }
  },
  42972: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os
    });
    var ks = ts(2291);

    function os(ss, Cs, ts) {
      return (0, ks.n)(ss, Cs) < ts
    }
  },
  41484: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ks,
      c: () => os
    });
    const ks = 100;
    class os {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = ss
      }
      read(ss, Cs, ts) {
        const ks = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          os = Math.max(0, this.shown - Math.max(0, ss - ks) / 1500);
        if (Cs) {
          ss - this.lastBreakingAt > 200 && (this.breakingSince = ss), this.lastBreakingAt = ss;
          const Cs = Math.min(1, Math.max(0, ts));
          this.shown = ss - this.breakingSince < this.settleMs ? Math.min(os, Cs) : Cs
        } else this.shown = os;
        return this.lastReadAt = ss, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  10910: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os
    });
    var ks = ts(1467);

    function os(ss, Cs) {
      var ts, os;
      try {
        const ts = (0, ks.d)();
        if ("function" === typeof ts) {
          const ks = new ts(ss, Cs);
          if (ks.type === ss) return ks
        }
      } catch {}
      const Es = document.createEvent("Event");
      return Es.initEvent(ss, null !== (ts = null === Cs || void 0 === Cs ? void 0 : Cs.bubbles) && void 0 !== ts && ts, null !== (os = null === Cs || void 0 === Cs ? void 0 : Cs.cancelable) && void 0 !== os && os), Es
    }
  },
  39560: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ds,
      g: () => ps,
      i: () => qs,
      k: () => xs
    });
    var ks = ts(404),
      os = ts(1007),
      Es = ts(1020),
      Ps = ts(21);
    const Os = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      zs = "playSessionGameNameWithVariation",
      hs = "wasMatchmakePlayer";

    function ps() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ps.m;
      (0, Es.j)(ss, Os)
    }

    function xs() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ps.m).setItem(hs, !0)
    }

    function Ds() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ps.m;
      return (0, Es.e)(ss, Os)
    }

    function qs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ps.m;
      const ts = (0, Es.e)(Cs, Os),
        ps = function(ss) {
          const Cs = ss.getItem(zs);
          return "string" !== typeof Cs ? null : Cs
        }(Cs),
        xs = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ps.m).getItem(hs)
        }(Cs);
      let Ds;
      return Ds = null !== ts && null !== ps && (0, Es.i)(Cs, Os) && function(ss, Cs, ts) {
          const os = (0, ks.mc)(ss),
            Es = (0, ks.mc)(Cs),
            Ps = (0, ks.ic)(ss),
            Os = (0, ks.ic)(Cs);
          return !(os !== Es || !ts) || os === Es && Ps === Os
        }(ps, ss, xs) ? ts : (0, os.i)(), (0, Es.n)(Cs, Os, Ds), Cs.setItem(zs, ss),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ps.m).removeItem(hs)
        }(Cs), Ds
    }
  },
  42187: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ps
    });
    var ks = ts(380),
      os = ts(103),
      Es = ts(12),
      Ps = ts(1610),
      Os = ts(1619),
      zs = ts(1839),
      hs = ts(39560);

    function ps(ss) {
      let {
        Ss: Cs,
        vs: ts
      } = ss;
      const ps = null !== Cs && void 0 !== Cs ? Cs : (0, Os.b)().gameNameWithVariation;
      (0, ks.y)(ps) && ((0, hs.k)(), (0, Ps.$)((() => {
        console.log("Received matchmaking order from game server to game", Cs), (0, Es.g)("inGameReplay"), (0, zs.navigatePreserveSearch)((0, os.b)(ps, null !== ts && void 0 !== ts ? ts : void 0))
      }), "video_start"))
    }
  },
  42377: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es
    });
    var ks = ts(14),
      os = ts(2312);

    function Es(ss) {
      var Cs, ts;
      const Es = (0, os.l)(null !== (Cs = null === (ts = os.p.toggleFreeCam) || void 0 === ts ? void 0 : ts[0]) && void 0 !== Cs ? Cs : null);
      ks.j.vx("showBottomMessage", {
        message: `Free Camera ${ss?"Enabled":"Disabled"}${Es?` - Press ${Es} to toggle`:""}`,
        timeoutLength: 2e3,
        type: "Warning"
      })
    }
  },
  42185: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ps,
      g: () => zs,
      i: () => hs,
      k: () => xs
    });
    var ks = ts(2347),
      os = ts(14),
      Es = ts(1636),
      Ps = ts(1469);
    const Os = new Map;

    function zs(ss, Cs) {
      os.j.vx("newUiRequest", {
        id: ss,
        clientParameters: Cs
      }, !0)
    }

    function hs(ss) {
      os.j.vx("removeUiRequest", ss, !0);
      const Cs = Os.get(ss);
      Cs && (Cs.tearDownNotification(), Os.delete(ss))
    }

    function ps() {
      os.j.vx("clearUiRequests");
      for (const ss of Os.values()) ss.tearDownNotification();
      Os.clear()
    }

    function xs(ss, Cs, ts, os) {
      const zs = "string" === typeof Cs ? {
          translationKey: Cs
        } : Cs,
        hs = Es.NotificationProvider.showPromptPopup({
          title: zs.translationKey,
          textOpts: {
            title: (0, Ps.f)(zs.params, ks.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: ts,
          unlockPointerKey: "uiRequestPopup"
        });
      Os.set(ss, hs), hs.getResult().then((Cs => {
        Os.delete(ss), "notificationTornDown" !== Cs && os(Cs)
      }))
    }
  },
  42997: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => xs,
      i: () => Ds
    });
    var ks = ts(831),
      os = ts(43001);
    const Es = 20;

    function Ps(ss) {
      return ss.map(Math.floor).join(" ")
    }

    function Os(ss) {
      return null === ss.amount || 1 === ss.amount ? ss.name : `${ss.amount} ${ss.name}`
    }
    var zs = ts(43010),
      hs = ts(2380),
      ps = ts(1619);

    function xs(ss, Cs) {
      if (!ss) return zs.c;
      const ts = ss.playerFeet();
      if (!ts) return "The player isn't in the world yet, so no blocks can be seen.";
      const Es = ks.f.Zx,
        Ps = (0, os.k)(null !== Cs && void 0 !== Cs ? Cs : ts, Es),
        Os = ss.chunkBlocks(Ps);
      return Os ? (0, os.c)(Ps, Es, ((Cs, ts, ks) => {
        const os = Os(Cs, ts, ks);
        return 0 === os ? null : ss.blockName(os).split("|")[0]
      }), ts) : `The chunk from ${Ps.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${ts.map(Math.floor).join(" ")}.`
    }

    function Ds(ss) {
      var Cs, ts, ks;
      if (!ss) return zs.g;
      const os = ss.playerFeet();
      if (!os) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: xs,
        heldSlot: Ds
      } = ss.inventory();
      return function(ss) {
        const Cs = [];
        null !== ss.game && Cs.push(`Game: ${ss.game}.`);
        const ts = null === ss.health ? "" : `, health ${Math.round(ss.health)}${null===ss.maxHealth?"":` of ${Math.round(ss.maxHealth)}`}`;
        Cs.push(`The player (the creator) stands at ${Ps(ss.position)}${ts}, ${ss.creative?"in":"not in"} creative mode.`);
        const ks = ss.slots[ss.heldSlot];
        Cs.push(ks ? `Holding (slot ${ss.heldSlot}): ${Os(ks)}.` : `Holding nothing (slot ${ss.heldSlot} is empty).`);
        const os = ss.slots.flatMap(((ss, Cs) => ss ? [`slot ${Cs}: ${Os(ss)}`] : []));
        Cs.push(os.length > 0 ? `Inventory: ${os.join(", ")}.` : "Inventory: empty.");
        const zs = Cs => Math.hypot(Cs.position[0] - ss.position[0], Cs.position[1] - ss.position[1], Cs.position[2] - ss.position[2]),
          hs = [...ss.nearby].sort(((ss, Cs) => zs(ss) - zs(Cs)));
        if (0 === hs.length) Cs.push("No other players or mobs are near enough to see.");
        else {
          Cs.push("Near them, nearest first:");
          for (const ss of hs.slice(0, Es)) {
            const ts = "player" === ss.kind ? `player "${ss.name||"?"}"` : ss.name && ss.name !== ss.kind ? `${ss.kind} "${ss.name}"` : ss.kind,
              ks = Math.round(zs(ss));
            Cs.push(`- ${ts} at ${Ps(ss.position)}, ${ks} block${1===ks?"":"s"} away`)
          }
          hs.length > Es && Cs.push(`- and ${hs.length-Es} more further away`)
        }
        return ss.droppedItems > 0 && Cs.push(`${ss.droppedItems} dropped item${1===ss.droppedItems?" is":"s are"} on the ground nearby.`), Cs.join("\n")
      }({
        game: null !== (Cs = (0, ps.b)().gameNameWithVariation) && void 0 !== Cs ? Cs : null,
        position: os,
        health: null !== (ts = hs.e.get("_health")) && void 0 !== ts ? ts : null,
        maxHealth: null !== (ks = hs.e.get("_totalMaxHealth")) && void 0 !== ks ? ks : null,
        creative: !0 === hs.e.get("creative"),
        heldSlot: Ds,
        slots: xs,
        nearby: ss.nearby(),
        droppedItems: ss.droppedItems()
      })
    }
  },
  44278: (ss, Cs, ts) => {
    ts.d(Cs, {
      C: () => Rs,
      E: () => Ks,
      H: () => Ns,
      K: () => gs,
      O: () => Bs,
      R: () => Ls,
      V: () => Fs,
      Y: () => Qs,
      ab: () => Zs,
      bb: () => cs,
      e: () => Is,
      g: () => ys,
      k: () => Gs,
      o: () => Ys,
      r: () => as,
      u: () => Vs,
      w: () => Us,
      z: () => bs
    });
    var ks = ts(1705),
      os = ts(14),
      Es = ts(1528),
      Ps = ts(3811),
      Os = ts(6691),
      zs = ts(6644),
      hs = ts(5375);
    let ps, xs = !1,
      Ds = !1,
      qs = !1,
      fs = !1;
    const Hs = 1300,
      Ts = 3e3;
    let Ms = 0,
      ws = !1,
      Xs = !1,
      As = 0;
    const Ss = 2;
    let us = !1,
      ns = !1;
    const vs = new Set,
      ls = new Set;

    function Vs() {
      return xs
    }

    function Gs() {
      return Xs
    }

    function as() {
      return ns
    }

    function Fs() {
      return (0, Es.w)() && !ns
    }

    function Bs(ss) {
      let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ss !== ns) {
        ns = ss;
        for (const ss of [...ls]) ss(ns);
        Cs && Zs()
      }
    }

    function bs(ss) {
      return ls.add(ss), () => {
        ls.delete(ss)
      }
    }

    function cs() {
      (0, Os.j)(Ps.v.Menu, (0, Es.w)() ? 0 : Ps.v.Menu)
    }

    function Ks() {
      Xs = !1, As = 0, cs(), Zs()
    }

    function Rs(ss) {
      return vs.add(ss), () => {
        vs.delete(ss)
      }
    }

    function Ls(ss) {
      Ds = !1, ss !== xs && (xs = ss, fs = !1, clearTimeout(ps), qs = !xs && us, xs ? (ws = !1, Xs = !1, As = 0) : Fs() && !us && (Xs = !0), us = !1, xs && !Fs() && es(), ms(), qs && Zs())
    }

    function gs(ss) {
      ss !== ws && (ws = ss, ss || Zs())
    }

    function Us() {
      Ds = !1, fs || !0 !== (0, hs.e)() || (fs = !0, clearTimeout(ps), ps = setTimeout(Ws, Hs))
    }

    function ys() {
      return (!Ds || performance.now() - Ms > Ts) && (Ds = (0, zs.L)().lockPointer(), Ms = performance.now()), Ds
    }

    function Ws() {
      is() && rs() && ys()
    }

    function is() {
      return Fs() && !xs && !ws && !(0, ks.m)()
    }

    function rs() {
      return qs && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, hs.c)()
    }

    function Zs() {
      Fs() ? is() && !Xs && rs() && ys() : xs && !us && es()
    }

    function Qs() {
      Xs ? (0, hs.d)() ? ds() : As = Ss : Zs()
    }

    function Is() {
      As > 0 && 0 === --As && ds()
    }

    function Ys() {
      As = 0
    }

    function ds() {
      is() && !0 === (0, hs.e)() && ys()
    }

    function es() {
      us = !0, (0, zs.L)().unlockPointer()
    }

    function Ns() {
      Ds = !1, qs = !1, fs = !1, clearTimeout(ps), ws = !1, Xs = !1, As = 0, us = !1;
      const ss = xs;
      xs = !1, ss && ms()
    }

    function ms() {
      for (const ss of [...vs]) ss(xs);
      os.j.vx("pointerLockUpdate", xs)
    }
  },
  44260: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ds,
      c: () => Os,
      g: () => xs,
      j: () => hs,
      m: () => Ps,
      o: () => ps,
      r: () => zs
    });
    let ks = null,
      os = null,
      Es = null;

    function Ps(ss) {
      ks = ss
    }

    function Os() {
      return ks
    }

    function zs(ss) {
      os = ss
    }

    function hs() {
      return os
    }

    function ps(ss) {
      Es = ss
    }

    function xs() {
      return Es
    }

    function Ds() {
      var ss, Cs;
      return !0 === (null === (ss = os) || void 0 === ss || null === (Cs = ss.currentViewer) || void 0 === Cs ? void 0 : Cs.inPlayback)
    }
  },
  44401: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      attachPlayGameSources: () => jk,
      playGameSources: () => mk
    });
    var ks = ts(2347),
      os = ts(44260),
      Es = ts(6644),
      Ps = ts(39159),
      Os = ts(44385),
      zs = ts(42979),
      hs = ts(14),
      ps = ts(6665),
      xs = ts(6656),
      Ds = ts(44181),
      qs = ts(44201),
      fs = ts(44405),
      Hs = ts(44191);
    (0, Hs.j)(ps.lc.Chat, (ss => {
      if (ss.payloadKind !== xs.wc.Msgpack) return;
      const Cs = function(ss) {
        if (null === ss || "object" !== typeof ss || !("content" in ss)) return null;
        const {
          chatMsgId: Cs,
          worldCodeLineId: ts,
          content: ks,
          chatterEId: os,
          chatterObjectsToReplay: Es
        } = ss;
        return {
          serverChatMsgId: null !== Cs && void 0 !== Cs ? Cs : void 0,
          worldCodeLineId: null !== ts && void 0 !== ts ? ts : void 0,
          content: ks,
          chatterEId: void 0 === os || null === os ? void 0 : String(os),
          chatterObjectsToReplay: Es
        }
      }((0, Ds.b)(ss.payload));
      null !== Cs && hs.j.vx("chat", Cs, !0)
    })), (0, Hs.j)(ps.lc.ChatRemoved, (ss => {
      if (ss.payloadKind === xs.wc.Msgpack) {
        const {
          chatMsgId: Cs
        } = (0, Ds.b)(ss.payload);
        hs.j.vx("chatRemoved", Cs, !0)
      }
    }));
    const Ts = {
        chatReceived: (0, zs.n)((function(ss) {
          var Cs, ts, ks;
          return {
            id: ss,
            name: null !== (Cs = fs.f.getName(ss)) && void 0 !== Cs ? Cs : null,
            local: (0, qs.f)() === ss,
            profileEffect: null !== (ts = null === (ks = (0, fs.j)(ss)) || void 0 === ks ? void 0 : ks.profileEffect) && void 0 !== ts ? ts : null
          }
        })),
        chatRemoved: zs.r
      },
      Ms = {
        sendChatMessage(ss) {
          var Cs, ts;
          let {
            zx: ks,
            channelName: os
          } = ss;
          return null !== (Cs = null === (ts = (0, Ps.h)()) || void 0 === ts ? void 0 : ts.clientApi.sendChat(ks, os)) && void 0 !== Cs && Cs
        }
      };
    var ws = ts(831),
      Xs = ts(2380),
      As = ts(44137),
      Ss = ts(42972);
    const us = [0, 0, 0],
      ns = {
        codeBlockClickable(ss) {
          var Cs;
          const ts = (0, Ps.h)();
          if (null === ts || void 0 === ts || !ts.isSessionLive) return !1;
          const ks = ts.api;
          if (0 !== (As.z.playerFlags(ks.apiView, 0) & As.zd.Crouching)) return !1;
          const os = ks.queries.directorEntity(ks.localId) >= As.qb.BYTES ? ks.memoryData(ks.scratch(), As.qb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === os) return !1;
          for (let Es = 0; Es < 3; Es++) us[Es] = As.qb.feet(os, 0, Es);
          return us[1] += As.qb.eyeHeight(os, 0), (0, Ss.e)(us, ss, null !== (Cs = Xs.e.get("blockReach")) && void 0 !== Cs ? Cs : ws.f.iM)
        }
      },
      vs = {
        clickCodeBlock(ss) {
          var Cs;
          null === (Cs = (0, Ps.h)()) || void 0 === Cs || Cs.clickCodeBlock(ss)
        }
      };
    var ls = ts(44153),
      Vs = ts(44410),
      Gs = ts(717),
      as = ts(42200),
      Fs = ts(6638),
      Bs = ts(44166),
      bs = ts(44149),
      cs = ts(44172);

    function Ks(ss) {
      if (null === ss) return null;
      const Cs = [];
      for (const ts of ss) {
        const ss = Object.keys(ts)[0];
        if ("Fs" === ss) {
          const {
            str: ss,
            style: ks,
            clickableUrl: os
          } = ts.Fs, Es = Object.keys(ss)[0], Ps = ss[Es];
          "string" !== Es && "styledEntityName" !== Es && "styledTranslatedText" !== Es || Cs.push({
            str: Ps,
            style: ks,
            clickableUrl: os
          })
        } else Cs.push(ts[ss])
      }
      return Cs
    }
    const Rs = {
      screenPos(ss) {
        var Cs, ts;
        return null !== (Cs = null === (ts = (0, Ps.h)()) || void 0 === ts ? void 0 : ts.renderFrame.projectWorldPosToScreenPos(ss)) && void 0 !== Cs ? Cs : {
          x: 0,
          y: 0
        }
      }
    };
    let Ls = !1;

    function gs() {
      Ls || (Ls = !0, (0, Hs.j)(ps.lc.ProgressBarUpdate, (ss => {
        const Cs = (0, cs.i)(ss);
        (0, cs.b)(Cs) && hs.j.vx("progressBarUpdate", Cs, !0)
      })), (0, Hs.j)(Bs.u, (ss => {
        const Cs = (0, cs.e)(Bs.u, ss);
        Cs && hs.j.vx("middleScreenBarInitiate", {
          duration: Cs.vE,
          lE: Cs.lE,
          horizBarRemOffset: Cs.VE
        }, !0)
      })), (0, Hs.j)(ps.lc.RemoveMiddleScreenBar, (() => {
        hs.j.vx("middleScreenBarRemove")
      })), (0, Hs.j)(Bs.T, (ss => {
        const Cs = (0, cs.e)(Bs.T, ss);
        if (Cs) {
          var ts;
          const ss = Cs.yo ? null === (ts = (0, Ps.h)()) || void 0 === ts ? void 0 : ts.renderFrame.projectDirectionToScreenPos(Cs.yo) : void 0;
          hs.j.vx("sendHitmarker", {
            Uo: Cs.Uo,
            screenPos: ss
          }, !0)
        }
      })), (0, Hs.j)(Bs.Z, (ss => {
        const Cs = (0, cs.e)(Bs.Z, ss);
        if (Cs) {
          const {
            id: ss,
            position: ts,
            style: ks,
            Et: os,
            Ot: Es
          } = Cs;
          hs.j.vx("setDirectionArrow", {
            id: ss,
            position: ts,
            style: ks,
            text: Ks(os),
            Ot: Es
          }, !0)
        }
      })), (0, Hs.j)(Bs.c, (ss => {
        const Cs = (0, cs.e)(Bs.c, ss);
        Cs && hs.j.vx("clearDirectionArrow", {
          id: Cs.id
        }, !0)
      })), (0, Hs.j)(Bs.l, (ss => {
        const Cs = (0, cs.e)(Bs.l, ss);
        Cs && hs.j.vx("flyingMiddleMessage", {
          content: Ks(Cs.Gs),
          bs: Cs.bs,
          cs: Cs.cs
        }, !0)
      })), (0, Hs.j)(ps.lc.WorldVariation, (ss => {
        const Cs = (0, cs.i)(ss);
        if ("string" === typeof Cs) {
          const ss = Cs === Gs.f ? null : {
            message: `Currently loaded as variation: ${Cs}`,
            type: "Warning"
          };
          hs.j.vx("showPermanentBottomMessage", ss, !0)
        }
      })), (0, Hs.j)(Bs.G, (ss => {
        const Cs = (0, cs.e)(Bs.G, ss);
        Cs && function(ss, Cs) {
          const {
            type: ts,
            params: ks
          } = (0, as.c)(Cs), os = {
            ...ks
          };
          for (const Es of as.b) os[Es] && (os[Es] = Ks(os[Es]));
          Fs.c.queueQTE(ss, ts, os).getResult().then((Cs => {
            var ts;
            "boolean" === typeof Cs && (null === (ts = (0, Ps.h)()) || void 0 === ts || ts.send(bs.e.QteResponse, {
              qteId: ss,
              qteResponse: Cs
            }))
          }))
        }(Cs.id, Cs.Xt)
      })), (0, Hs.j)(Bs.Q, (ss => {
        const Cs = (0, cs.e)(Bs.Q, ss);
        "number" === typeof Cs && Fs.c.cancelQTE(Cs)
      })), (0, Hs.f)((() => {
        Fs.c.reset()
      })), (0, Hs.g)((() => {
        Fs.c.reset()
      })), (0, Hs.j)(ps.lc.EditItemCraftingRecipes, (ss => {
        const Cs = (0, cs.i)(ss);
        (0, cs.b)(Cs) && hs.j.vx("craftingRecipesEdited", {
          itemName: Cs.craftingRecipeItemName,
          recipesForItem: Cs.recipesForItem
        })
      })), (0, Hs.j)(Bs.M, (ss => {
        const Cs = (0, cs.e)(Bs.M, ss);
        Cs && hs.j.vx("craftingRecipesEdited", {
          itemName: Cs.DE,
          recipesForItem: []
        })
      })))
    }
    var Us = ts(12);
    const ys = [{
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

    function Ws(ss) {
      return As.z.playerFlags(ss.api.apiView, 0)
    }
    const is = {
        freeCamera: (0, qs.b)((ss => () => {
          const Cs = ss.isSessionLive && 0 !== (Ws(ss) & As.zd.FreeCamMoves),
            ts = ss.freeCameraAllowed() && null === Us.c.get("scriptedCameraFacing");
          return ys[(ts ? 2 : 0) + (Cs ? 1 : 0)]
        }), ys[0], (ss => (0, Es.y)(ss)))
      },
      rs = {
        setFreeCameraMovesFly: ss => {
          var Cs;
          null === (Cs = (0, Ps.h)()) || void 0 === Cs || Cs.setFreeCameraMovesFly(ss)
        }
      },
      Zs = {
        freeCameraPos: () => {
          const ss = (0, Ps.h)();
          return null !== ss && void 0 !== ss && ss.isSessionLive && ss.renderFrame.hasView && 0 !== (Ws(ss) & As.zd.FreeCam) ? ss.renderFrame.cameraPosition : null
        }
      };
    var Qs = ts(42377);
    let Is = !1,
      Ys = !1;

    function ds() {
      const ss = (0, Ps.h)();
      if (null === ss || void 0 === ss || !ss.isSessionLive) return void(Is = !1);
      const Cs = 0 !== (As.z.playerFlags(ss.api.apiView, 0) & As.zd.FreeCam);
      Cs !== Is && (Is = Cs, (0, Qs.b)(Cs))
    }
    var es = ts(404),
      Ns = ts(40113),
      ms = ts(2398);
    var sC = ts(41484),
      CC = ts(44416),
      tC = ts(44198);
    const kC = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let oC = "off";

    function EC(ss) {
      var Cs;
      return null === ss ? null : {
        label: null !== (Cs = (0, CC.e)(ss, "interactionPrompt")) && void 0 !== Cs ? Cs : null
      }
    }
    const PC = new Map([
      [As.wc.Open, {
        label: zs.f.open
      }],
      [As.wc.Close, {
        label: zs.f.close
      }],
      [As.wc.Milk, {
        label: zs.f.milk
      }],
      [As.wc.Shear, {
        label: zs.f.shear
      }],
      [As.wc.Tame, {
        label: zs.f.tame
      }],
      [As.wc.Feed, {
        label: zs.f.feed
      }],
      [As.wc.Ride, {
        label: zs.f.ride
      }]
    ]);
    class OC {
      constructor() {
        this.target = kC, this.Yp = As.Uc, this.optionName = null, this.pickaxe = new zs.c
      }
      read(ss) {
        var Cs;
        const ts = As.z.targetBlockId(ss.api.apiView, 0);
        ts !== this.Yp && (this.Yp = ts, this.optionName = ts === As.Uc ? null : `${ss.tables.getMetaInfo(ts).rootName}CrosshairText`);
        const ks = null === this.optionName ? null : null !== (Cs = ss.tables.getClientOption(this.optionName)) && void 0 !== Cs ? Cs : null;
        this.pickaxe.update(function(ss, Cs) {
          var ts, ks, os;
          if (0 === (As.z.playerFlags(ss.api.apiView, 0) & As.zd.Breaking) || Cs === As.Uc || 0 === Cs) return null;
          const {
            tables: Es
          } = ss;
          if (!0 === Es.getClientOption("creative")) return null;
          const Ps = Es.nameOfId(Cs),
            Os = null === (ts = ss.items.hO()) || void 0 === ts ? void 0 : ts.name,
            zs = null !== (ks = Es.getItemStat(Ps, "harvestLevel")) && void 0 !== ks ? ks : 0;
          return (0, es.$c)({
            blockHarvestType: Es.getDefaultItemStat(Ps, "harvestType"),
            blockHarvestLevel: Es.getDefaultItemStat(Ps, "harvestLevel"),
            harvestLevel: zs,
            heldToolType: void 0 === Os ? void 0 : Es.getDefaultItemStat(Os, "harvests"),
            heldToolLevel: void 0 === Os ? void 0 : Es.getDefaultItemStat(Os, "level")
          }) && null !== (os = Ns.o[zs]) && void 0 !== os ? os : null
        }(ss, ts)), ss.watchPromptPick(oC);
        const os = "touch" === oC ? function(ss) {
          var Cs;
          const ts = ss.interactLabel;
          return ts === As.wc.Entity ? EC(ss.promptEntity) : ts === As.wc.TameWith ? {
            label: (0, zs.C)(ss.tables.nameOfId(ss.interactIcon))
          } : null !== (Cs = PC.get(ts)) && void 0 !== Cs ? Cs : null
        }(ss) : EC(ss.promptEntity);
        return this.target = (0, ms.n)(this.target, {
          interactPrompt: os,
          blockText: ks,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let zC = null;
    const hC = {
        current: () => {
          var ss, Cs;
          return null !== (ss = null === (Cs = zC) || void 0 === Cs ? void 0 : Cs.target) && void 0 !== ss ? ss : kC
        },
        watch: ss => {
          const Cs = new OC;
          zC = Cs;
          const ts = (0, qs.g)((ts => {
            let ks = Cs.read(ts);
            ss(ks);
            const os = (0, Es.z)((() => {
              const os = Cs.read(ts);
              os !== ks && (ks = os, ss(os))
            }));
            return () => {
              os(), ts.watchPromptPick("off")
            }
          }));
          return () => {
            ts(), zC === Cs && (zC = null)
          }
        }
      },
      pC = new sC.c(sC.b);
    const xC = {
        health: zs.y,
        aura: zs.j,
        hotbar: tC.d.states.hotbar,
        heldItemAim: tC.d.states.heldItemAim,
        crouching: (0, qs.b)((ss => function(ss) {
          const Cs = () => 0 !== (As.z.playerFlags(ss.apiView, 0) & As.zd.Crouching);
          return {
            current: Cs,
            watch(ss) {
              let ts = Cs();
              return (0, Es.y)((() => {
                const ks = Cs();
                ks !== ts && (ts = ks, ss(ks))
              }))
            }
          }
        }(ss.api).current), !1, (ss => (0, Es.y)(ss))),
        flight: (0, qs.b)((ss => () => function(ss) {
          const Cs = As.z.playerFlags(ss.apiView, 0);
          return (0, zs.v)(0 !== (Cs & As.zd.CanFly), 0 !== (Cs & As.zd.Flying))
        }(ss.api)), (0, zs.v)(!1, !1), (ss => (0, Es.y)(ss))),
        gliderBoostFuel: (0, qs.b)((ss => () => As.z.gliderBoostFuel(ss.api.apiView, 0)), 0, (ss => (0, Es.y)(ss))),
        crosshairTarget: hC
      },
      DC = {
        hotbarSlotRequested: tC.d.events.hotbarSlotRequested,
        hotbarScrolled: tC.d.events.hotbarScrolled,
        numberKeyPressed: tC.d.events.numberKeyPressed,
        shotDamageToShow: (0, zs.A)((ss => !0 === (0, CC.e)(ss, "showDamageAmounts")))
      },
      qC = {
        selectHotbarSlot: tC.d.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: ss => {
          oC = ss
        }
      },
      fC = {
        momentumFrac: function() {
          var ss, Cs, ts;
          const ks = (0, Ps.h)(),
            os = null === ks || void 0 === ks || null === (ss = ks.items.hO()) || void 0 === ss || null === (Cs = ss.attributes) || void 0 === Cs || null === (ts = Cs.customAttributes) || void 0 === ts ? void 0 : ts.enchantments;
          if (null === ks || null === os || void 0 === os || !os.Momentum) return pC.reset(), 0;
          const Es = ks.api.apiView,
            Os = 0 !== (As.z.playerFlags(Es, 0) & As.zd.Breaking);
          return pC.read(performance.now(), Os, As.z.momentumFrac(Es, 0))
        }
      };
    var HC = ts(44144);
    const TC = {
      lobbyManage(ss) {
        var Cs;
        null === (Cs = (0, Ps.h)()) || void 0 === Cs || Cs.send(bs.e.LobbyManage, ss)
      }
    };
    var MC = ts(727),
      wC = ts(39584),
      XC = ts(10985),
      AC = ts(1974),
      SC = ts(3811),
      uC = ts(6674);
    let nC = !1;

    function vC(ss) {
      nC = ss
    }

    function lC() {
      "inGame" !== Us.c.get("gameState") || (0, AC.t)() || hs.j.vx("ctrlCrouchWithoutFullscreen")
    }
    let VC = !1;
    const GC = {
        OpenEmoteWheel: () => {
          vC(!0), VC = !0, queueMicrotask((() => {
            VC && (VC = !1, hs.j.vx("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          hs.j.vx("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, wC.b)() || hs.j.vx("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, wC.b)() || hs.j.vx("XKeyPressed")
        },
        CtrlCrouch: lC,
        "primary-fire": () => {
          hs.j.vx("mouseState", {
            Dx: MC.e.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          hs.j.vx("mouseState", {
            Dx: MC.e.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          hs.j.vx("mouseState", {
            Dx: MC.e.TouchDownLong,
            isDown: !0
          })
        }
      },
      aC = {
        OpenEmoteWheel: () => {
          vC(!1), VC ? (VC = !1, (0, XC.c)() || hs.j.vx("requestEmoteWheelHoldOpen")) : hs.j.vx("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: lC,
        "primary-fire": () => {
          hs.j.vx("mouseState", {
            Dx: MC.e.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          hs.j.vx("mouseState", {
            Dx: MC.e.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          hs.j.vx("mouseState", {
            Dx: MC.e.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let FC = !1;

    function BC() {
      FC || (FC = !0, (0, uC.h)((ss => {
        if ((0, os.b)()) return;
        const Cs = (0, uC.d)(ss) ? "primary-fire" : ss.action;
        var ts;
        if (ss.down) {
          if (0 === (ss.flags & SC.b.Synthetic)) {
            var ks;
            null === (ks = GC[Cs]) || void 0 === ks || ks.call(GC)
          }
        } else null === (ts = aC[Cs]) || void 0 === ts || ts.call(aC)
      })))
    }
    var bC = ts(392),
      cC = ts(91),
      KC = ts(3882),
      RC = ts(21),
      LC = ts(44278),
      gC = ts(1619),
      UC = ts(3834);
    let yC = !1;
    const WC = {
      sendCodeCollab(ss) {
        var Cs;
        null === (Cs = (0, Ps.h)()) || void 0 === Cs || Cs.send(bs.e.CodeCollab, (0, bs.o)(ss), (0, UC.h)(ss))
      }
    };
    var iC = ts(42268),
      rC = ts(10910);
    let ZC = null,
      QC = !1,
      JC = null;

    function IC() {
      return "inGame" === Us.c.get("gameState") && !(0, wC.b)()
    }
    const YC = {
        OpenInventory: ss => {
          (0, AC.L)(ss, "inventory", (0, HC.o)())
        },
        OpenShop: ss => {
          ZC && IC() && (0, AC.K)(ss, bC.l.SHOP, !ZC.shopIsEmpty(Xs.e.get("shopInfo")))
        },
        OpenLobbyLeaderboard: ss => {
          var Cs, ts;
          IC() && (0, AC.P)(ss, (0, iC.b)({
            lobbyLeaderboardInfo: Xs.e.get("lobbyLeaderboardInfo"),
            lobbyManage: Xs.e.get("lobbyManage")
          }), null !== (Cs = null === (ts = ZC) || void 0 === ts ? void 0 : ts.getClientGameLeaderboardKey()) && void 0 !== Cs ? Cs : null)
        },
        OpenTasksAndLeaderboard: ss => {
          var Cs;
          const ts = null === (Cs = ZC) || void 0 === Cs ? void 0 : Cs.getClientGameMapKey();
          ts ? (0, AC.T)(ss, !0, ts) : (0, AC.L)(ss, "retentionFeatures", !(!Xs.e.get("_tasks") && !Xs.e.get("_availableLeaderboards")))
        },
        OpenInviteLink: KC.f,
        OpenCodeEditor: ss => {
          IC() && function(ss) {
            const Cs = (0, Ps.h)(),
              ts = null !== Cs && void 0 !== Cs && Cs.isSessionLive ? Cs.api : null,
              ks = ts ? ts.cV(ts.localId) : null;
            (0, AC.T)(ss, null !== ks && (0, UC.d)((0, gC.b)()), (() => {
              (0, UC.k)(ks, "key")
            }))
          }(ss)
        },
        HideUi: () => {
          hs.j.vx("showUi", !1)
        }
      },
      dC = {
        HideUi: () => {
          hs.j.vx("showUi", !0)
        }
      };

    function eC() {
      QC || (QC = !0, ts.e(183).then((() => ts(67117))).then((ss => {
        ZC = ss
      }), (ss => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", ss)
      })), (0, LC.C)((ss => {
        ss || !(0, LC.k)() || (0, cC.isMobile)() || !RC.i.getItem("disableFullscreen") || (0, AC.p)() || Us.c.set({
          openEverythingMenuName: bC.l.SETTINGS
        })
      })), (0, uC.h)((ss => {
        let {
          action: Cs,
          down: ts,
          press: ks
        } = ss;
        var Es, Ps;
        (0, os.b)() || (ts ? null === (Es = YC[Cs]) || void 0 === Es || Es.call(YC, function(ss) {
          var Cs;
          if (0 === ss || (null === (Cs = JC) || void 0 === Cs ? void 0 : Cs.press) !== ss) {
            const Cs = {
              press: ss,
              event: (0, rC.c)("inputAction")
            };
            JC = Cs, queueMicrotask((() => {
              JC === Cs && (JC = null)
            }))
          }
          return JC.event
        }(ks)) : null === (Ps = dC[Cs]) || void 0 === Ps || Ps.call(dC))
      })))
    }
    var NC = ts(42196),
      mC = ts(42187),
      jC = ts(42185);
    const st = {
      completeTask(ss) {
        var Cs;
        null === (Cs = (0, Ps.h)()) || void 0 === Cs || Cs.send(bs.e.CompleteTask, (0, bs.q)(ss))
      },
      setServerCookie(ss) {
        var Cs;
        let {
          key: ts,
          value: ks
        } = ss;
        null === (Cs = (0, Ps.h)()) || void 0 === Cs || Cs.send(bs.e.GeneralCookieSet, (0, bs.u)({
          Mx: ts,
          wx: ks
        }))
      },
      achievementRequest(ss) {
        var Cs;
        null === (Cs = (0, Ps.h)()) || void 0 === Cs || Cs.send(bs.e.AchievementRequest, (0, bs.f)(JSON.stringify(ss)))
      },
      answerUiRequest(ss) {
        var Cs;
        let {
          id: ts,
          wz: ks
        } = ss;
        null === (Cs = (0, Ps.h)()) || void 0 === Cs || Cs.send(bs.e.UiRequestResp, (0, bs.N)({
          uz: ts,
          nz: ks,
          vz: 5
        }))
      },
      chooseRewardedAd(ss) {
        var Cs;
        let {
          id: ts,
          wz: ks
        } = ss;
        null === (Cs = (0, Ps.h)()) || void 0 === Cs || Cs.send(bs.e.UiRequestResponded, (0, bs.M)({
          id: ts,
          wz: ks
        }))
      },
      requestLeaderboard(ss) {
        var Cs;
        let {
          category: ts,
          timeframe: ks,
          seeTop: os
        } = ss;
        null === (Cs = (0, Ps.h)()) || void 0 === Cs || Cs.send(bs.e.LeaderboardRequest, {
          category: ts,
          timeframe: ks,
          seeTop: os
        })
      }
    };
    let Ct = !1;
    const tt = ws.f.gM / 2,
      kt = [tt, -tt, -tt, -tt, tt, tt, -tt, tt],
      ot = [0, 0, 0];

    function Et(ss, Cs, ts) {
      for (let ks = 0; ks < ss.length; ks += 2)
        if (ss[ks] === Cs && ss[ks + 1] === ts) return !0;
      return !1
    }
    const Pt = {
      blocksStandingOn: function() {
        const ss = (0, Ps.h)();
        if (null === ss) return [];
        const {
          api: Cs,
          chunks: ts,
          tables: ks
        } = ss;
        if (!Cs.readPosition(Cs.localId, ot)) return [];
        const [os, Es, Os] = ot, zs = Math.ceil(Es) - 1, hs = [], ps = [];
        for (let Ps = 0; Ps < kt.length; Ps += 2) {
          const ss = os + kt[Ps],
            Cs = Os + kt[Ps + 1];
          if (Number.isInteger(ss) || Number.isInteger(Cs)) continue;
          const Es = Math.floor(ss),
            xs = Math.floor(Cs);
          if (Et(ps, Es, xs)) continue;
          const Ds = ts.Yp(Es, zs, xs);
          ks.isSolidBlockId(Ds) && (ps.push(Es, xs), hs.push(ks.nameOfId(Ds)))
        }
        return hs
      },
      dropAhead: function() {
        const ss = (0, Ps.h)();
        return null !== ss && 0 !== (As.z.playerFlags(ss.api.apiView, 0) & As.zd.DropAhead)
      }
    };
    var Ot = ts(40029),
      zt = ts(42242),
      ht = ts(36704),
      pt = ts(1636),
      xt = ts(44208);
    const Dt = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      qt = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function ft() {
      const ss = new Set;
      return {
        add: Cs => (ss.add(Cs), () => {
          ss.delete(Cs)
        }),
        fire() {
          for (const Cs of ss) Cs()
        }
      }
    }
    const Ht = Object.freeze([]);

    function Tt(ss, Cs) {
      let ts, {
        rereads: ks,
        followLocalId: os
      } = Cs;
      const Ps = () => (ts = (0, ms.n)(ts, ss()), ts);
      return {
        current: Ps,
        watch(ss) {
          const Cs = (0, fs.b)((Cs => {
            ks(Cs) && ss(Ps())
          }));
          if (!os) return Cs;
          let ts = (0, qs.f)();
          const Os = (0, Es.z)((() => {
            const Cs = (0, qs.f)();
            Cs !== ts && (ts = Cs, ss(Ps()))
          }));
          return () => {
            Cs(), Os()
          }
        }
      }
    }
    const Mt = {
        players: Tt((function() {
          const ss = fs.f.ids(),
            Cs = {};
          for (const Es of ss) {
            var ts, ks, os;
            Cs[Es] = {
              name: null !== (ts = fs.f.getName(Es)) && void 0 !== ts ? ts : null,
              ranks: null !== (ks = fs.f.getSetting(Es, "ranks")) && void 0 !== ks ? ks : Ht,
              cosmetics: null !== (os = (0, fs.j)(Es)) && void 0 !== os ? os : null
            }
          }
          return {
            ids: ss,
            byId: Cs,
            localId: (0, qs.f)()
          }
        }), {
          rereads: ss => "roster" !== ss.kind || ss.members || ss.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: Tt((function() {
          const ss = {};
          for (const os of fs.f.ids()) {
            var Cs, ts, ks;
            ss[os] = {
              colour: null !== (Cs = fs.f.getSetting(os, "colorInLobbyLeaderboard")) && void 0 !== Cs ? Cs : null,
              values: null !== (ts = fs.f.getSetting(os, "lobbyLeaderboardValues")) && void 0 !== ts ? ts : null,
              tags: null !== (ks = fs.f.getSetting(os, "lobbyLeaderboardTags")) && void 0 !== ks ? ks : null
            }
          }
          return ss
        }), {
          rereads: function(ss) {
            if ("roster" !== ss.kind) return "reset" === ss.kind;
            const {
              members: Cs,
              settings: ts
            } = ss;
            return Cs || ts.has("colorInLobbyLeaderboard") || ts.has("lobbyLeaderboardValues") || ts.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      wt = {
        cosmeticsUpdated: {
          watch: ss => (0, fs.b)((Cs => {
            if ("cosmetics" !== Cs.kind) return;
            const ts = (0, qs.f)();
            ss(Cs.updates.map((ss => {
              let {
                jt: Cs,
                sk: ks,
                Ck: os
              } = ss;
              return {
                local: Cs === ts,
                sk: ks,
                Ck: os
              }
            })))
          }))
        }
      };
    var Xt = ts(4686),
      At = ts(2083),
      St = ts(1016),
      ut = ts(44321);
    let nt = !1,
      vt = null;
    var lt = ts(36561);
    const Vt = {
      setShopOpen(ss) {
        var Cs;
        null === (Cs = (0, Ps.h)()) || void 0 === Cs || Cs.send(bs.e.ShopMenuChanged, (0, bs.K)(ss))
      },
      buyShopItem(ss) {
        var Cs;
        let {
          categoryKey: ts,
          itemKey: ks,
          userInput: os
        } = ss;
        null === (Cs = (0, Ps.h)()) || void 0 === Cs || Cs.send(bs.e.ItemBought, {
          categoryKey: ts,
          itemKey: ks,
          shopVersion: Xs.e.get("_shopVersion"),
          userInput: os
        })
      },
      saveBedwarsQuickBuy(ss) {
        var Cs;
        let {
          pins: ts
        } = ss;
        null === (Cs = (0, Ps.h)()) || void 0 === Cs || Cs.clientApi.sendMessageToServer(lt.e, {
          bedwarsQuickBuyPins: ts
        })
      }
    };
    let Gt = !1;
    var Ft = ts(6691);
    const Bt = SC.v.LookFrozen | SC.v.ClicksSuppressed;

    function bt(ss, Cs) {
      var ts;
      null !== (ts = (0, Ps.h)()) && void 0 !== ts && ts.send(ss, Cs) || console.warn(`[bloxd-wasm-client] message ${ss} not sent: no live game or the core's command ring is full`)
    }(0, Hs.j)(Bs.ab, (ss => {
      const Cs = (0, cs.e)(Bs.ab, ss);
      void 0 !== Cs && hs.j.vx("setDiscordReportKey", Cs)
    }));
    const ct = {
      ignorePlayer(ss) {
        bt(bs.e.IgnoreUser, (0, bs.v)({
          Mz: ss
        }))
      },
      reportPlayer(ss) {
        let {
          playerId: Cs,
          chatMsgId: ts,
          contextChatMsgIds: ks,
          policy: os,
          details: Es
        } = ss;
        bt(bs.e.UserReport, (0, bs.X)({
          Sx: Cs,
          ux: ts,
          policy: os,
          az: Es,
          nx: ks
        }))
      },
      reportWorldCodeChat(ss) {
        let {
          chatMsgId: Cs,
          policy: ts,
          details: ks
        } = ss;
        bt(bs.e.UserReport, (0, bs.X)({
          Sx: "",
          ux: Cs,
          policy: ts,
          az: ks,
          nx: []
        }))
      },
      requestDiscordReportKey(ss) {
        bt(bs.e.ReqDiscordReportKey, (0, bs.E)(ss))
      },
      reportLobbyOrGame(ss) {
        let {
          target: Cs,
          policy: ts,
          details: ks
        } = ss;
        "customGame" === Cs ? bt(bs.e.CustomGameReport, (0, bs.r)({
          policy: ts,
          az: ks
        })) : bt(bs.e.LobbyReport, (0, bs.y)({
          policy: ts,
          az: ks
        }))
      },
      updateMyCosmetic(ss) {
        bt(bs.e.UpdateMyCosmetic, (0, bs.T)(ss))
      },
      holdEmoteWheel(ss) {
        !ss || nC ? (0, Ft.j)(Bt, ss ? Bt : 0) : hs.j.vx("requestEmoteWheelHoldRelease")
      }
    };
    var Kt = ts(44425),
      Rt = ts(11557),
      Lt = ts(42994);
    const gt = [0, 0, 0],
      Ut = [0, 0, 0],
      yt = [0, 0, 0],
      Wt = {
        blockAtViewPoint(ss) {
          let {
            x: Cs,
            y: ts
          } = ss;
          const ks = (0, Ps.h)();
          if (null === ks || void 0 === ks || !ks.renderFrame.hasView) return null;
          const {
            renderFrame: os,
            clientApi: Es,
            api: Os
          } = ks;
          let zs = 0;
          return (0, Lt.d)(((ss, Cs, ts) => (zs = Es.getBlockId(ss, Cs, ts), 0 !== zs)), os.cameraPosition, (0, Lt.f)((ss => As.z.viewProj(Os.apiView, 0, ss)), Cs, ts, gt), Lt.c, Ut, yt) ? {
            pos: [Ut[0], Ut[1], Ut[2]],
            normal: [yt[0], yt[1], yt[2]],
            name: (0, Rt.e)(zs)
          } : null
        }
      },
      it = {
        setBlockHighlight(ss) {
          var Cs;
          null === (Cs = (0, Ps.h)()) || void 0 === Cs || Cs.setBlockHighlight(ss)
        }
      };
    var rt = ts(2360),
      Zt = ts(39482),
      Qt = ts(44312),
      Jt = ts(44430),
      It = ts(2486),
      Yt = ts(857);
    const dt = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      et = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * dt.fallbackRem,
        asked: new Set
      },
      Nt = 2e3,
      mt = 4;
    let jt = [],
      sk = !1,
      Ck = !1,
      tk = !1;
    const kk = new Set,
      Ek = [];
    let Pk = 0,
      Ok = null;

    function zk() {
      return sk && (0, Zt.h)()
    }

    function hk() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ks.gameBridge.latest("inventory");
      if (tk && !Ck) {
        for (const ts of ss.player) {
          var Cs;
          if (null !== ts) pk(null !== (Cs = ts.icon) && void 0 !== Cs ? Cs : ts.name, dt)
        }
        for (const ss of [...As.K, ...jt]) pk(ss, et);
        Dk()
      }
    }

    function pk(ss, Cs) {
      Cs.asked.has(ss) || kk.has(ss) || ("model" === ks.gameBridge.lookup("itemIcon", ss).kind ? (Cs.asked.add(ss), Ek.push({
        name: ss,
        slot: Cs
      })) : kk.add(ss))
    }

    function xk(ss) {
      jt = ss, hk()
    }

    function Dk() {
      !tk || Ck || null !== Ok || 0 === Ek.length || Pk >= mt || (Ok = (0, Yt.d)((() => {
        Ok = null;
        const ss = Ek.shift();
        void 0 !== ss && tk && (Pk++, async function(ss, Cs) {
          var ts, os;
          if (await (0, Zt.l)(), !tk) return void Cs.asked.delete(ss);
          if (!(0, Zt.h)()) return void(Ck = !0);
          const Es = window.devicePixelRatio,
            Ps = null !== (ts = null === (os = document.querySelector(Cs.icon)) || void 0 === os ? void 0 : os.getBoundingClientRect().width) && void 0 !== ts ? ts : 0,
            Os = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            zs = Math.round((Ps > 0 ? Ps : Cs.fallbackRem * Os) * Es);
          try {
            await ks.gameBridge.query("blockIcon", {
              name: ss,
              size: zs,
              lineWidth: (0, It.c)(Es)
            }) || Cs.asked.delete(ss)
          } catch {
            Cs.asked.delete(ss)
          }
        }(ss.name, ss.slot).finally((() => {
          Pk--, Dk()
        })), Dk())
      }), {
        timeoutMs: Nt
      }))
    }
    var qk = ts(5930),
      fk = ts(5901),
      Hk = ts(44438),
      Tk = ts(5215),
      Mk = ts(5219);
    let wk = null,
      Xk = null;

    function Ak(ss) {
      const Cs = ss.startsWith(Mk.o),
        [ts, ks = ts, os = ts] = (Cs ? ss.slice(Mk.o.length) : ss).split(Mk.k);
      return {
        top: ts,
        left: ks,
        right: os,
        half: Cs
      }
    }

    function Sk(ss) {
      const Cs = null === wk ? void 0 : (0, Tk.b)(ss),
        ts = void 0 === Cs ? 0 : wk.codes[Cs];
      return 0 === ts ? void 0 : wk.pool[ts - 1]
    }
    var uk = ts(5213),
      nk = ts(5888),
      vk = ts(5923),
      lk = ts(39006),
      Vk = ts(39024);
    const Gk = "item:";
    let ak = null,
      Fk = null,
      Bk = null,
      bk = null,
      ck = !1,
      Kk = !1;

    function Rk() {
      return Kk || (Kk = !0, (0, vk.m)().then((ss => {
        ss && (0, rt.d)()
      }))), Bk ??= Promise.all([(0, uk.e)(), (Xk ??= ts.e(1).then((() => ts(67139))).then((ss => {
        let {
          BLOCK_FACE_RUNS: Cs,
          BLOCK_FACES: ts,
          MAX_FACE_ITEM_ID: ks
        } = ss;
        wk = {
          codes: (0, Mk.H)(Cs, ks + 1),
          pool: ts.split(Mk.w).map(Ak)
        }
      }), (ss => {
        throw Xk = null, ss
      })), Xk), (0, Vk.g)(), ts.e(242).then((() => ts(36541)))]).then((ss => {
        let [, , Cs, ts] = ss;
        Cs.followBundledTextures(), ak = Cs, Fk = ts, (0, rt.d)()
      }), (ss => {
        Bk = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", ss)
      })), Bk
    }

    function Lk(ss) {
      var Cs, ts;
      return null !== (Cs = null === (ts = (0, lk.j)()) || void 0 === ts ? void 0 : ts.textureUrl(ss)) && void 0 !== Cs ? Cs : ak.itemSpriteUrl(ss)
    }

    function gk(ss) {
      var Cs, ts;
      return null !== (Cs = null === (ts = (0, lk.j)()) || void 0 === ts ? void 0 : ts.textureUrl(ss)) && void 0 !== Cs ? Cs : ak.blockTextureUrl(ss)
    }

    function Uk(ss) {
      var Cs;
      return null !== (Cs = (0, uk.d)(ss)) && void 0 !== Cs ? Cs : ss
    }

    function yk(ss, Cs) {
      var ts, ks, os;
      return null !== (ts = null !== (ks = null !== (os = gk(ss)) && void 0 !== os ? os : null === Cs || void 0 === Cs ? void 0 : Cs.rotated[ss]) && void 0 !== ks ? ks : null === Cs || void 0 === Cs ? void 0 : Cs.animated[ss]) && void 0 !== ts ? ts : ak.notFoundUrl()
    }

    function Wk(ss) {
      return void 0 !== (0, Tk.b)(ss) ? ss : /^[1-9][0-9]*$/.test(ss) ? (0, Tk.e)(Number(ss)) : void 0
    }

    function ik(ss) {
      var Cs;
      if (ss.startsWith(Gk)) {
        var ts;
        const Cs = (0, uk.d)(ss.slice(5));
        return null !== (ts = void 0 === Cs ? null : Lk(Cs)) && void 0 !== ts ? ts : ak.notFoundUrl()
      }
      return null !== (Cs = ak.particleUrl(ss)) && void 0 !== Cs ? Cs : ak.notFoundUrl()
    }

    function rk(ss, Cs) {
      return "StairsBlock" === ss ? ss : Cs ? "SlabBlock" : "CubeBlock"
    }
    const Zk = {
        async blockIcon(ss) {
          var Cs;
          let {
            name: ks,
            size: os,
            lineWidth: Es
          } = ss;
          await Rk();
          const Ps = null !== (Cs = Wk(ks)) && void 0 !== Cs ? Cs : ks,
            Os = (0, vk.i)(Ps, os, Es);
          if (null !== Os) return Os;
          const zs = Sk(Ps),
            hs = (0, Tk.b)(Ps),
            ps = void 0 === hs || null === Fk ? void 0 : Fk.itemTypeNameOf(hs);
          if (null === ak || void 0 === zs) return "";
          const xs = [zs.top, zs.left, zs.right].some((ss => null === gk(ss))),
            Ds = xs ? await (bk ??= ts.e(259).then((() => ts(36749))).then((ss => (ck && (ck = !1, (0, rt.d)()), {
              rotated: ss.rotatedBlockTextures,
              animated: ss.animatedBlockTextures
            })), (ss => (bk = null, ck = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", ss), null))), bk) : null;
          if (xs && null === Ds) return "";
          const qs = {
              top: yk(zs.top, Ds),
              left: yk(zs.left, Ds),
              right: yk(zs.right, Ds),
              itemType: rk(ps, zs.half)
            },
            fs = (0, lk.g)(),
            Hs = 0 === fs ? Ps : `${Ps}#${fs}`;
          return (await (0, nk.c)()).drawBlockIconUrl(Hs, os, Es, (() => qs))
        }
      },
      Qk = {
        itemIcon: function(ss) {
          var Cs, ts, os, Es;
          if (null === ak) return Rk(), ks.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ss);
          if ((0, fk.m)(ss)) return {
            kind: "icon",
            url: null !== (ts = null !== (os = null === (Es = (0, lk.j)()) || void 0 === Es ? void 0 : Es.textureUrl(ss)) && void 0 !== os ? os : ak.ingameIconUrl(ss)) && void 0 !== ts ? ts : ak.notFoundUrl()
          };
          if (ss.startsWith(fk.e)) return {
            kind: "icon",
            url: ik(ss.slice(fk.e.length))
          };
          if (0 === (0, Tk.g)()) return (0, Hk.b)(), ks.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ss);
          const Ps = null !== (Cs = Wk(ss)) && void 0 !== Cs ? Cs : ss,
            Os = (0, Tk.b)(Ps),
            zs = void 0 === Os ? void 0 : Fk.itemTypeNameOf(Os);
          if (void 0 !== Sk(Ps)) return {
            kind: "drawnBlock"
          };
          const hs = function(ss) {
            var Cs;
            return null !== (Cs = Lk(Uk(ss))) && void 0 !== Cs ? Cs : ak.notFoundUrl()
          }(Ps);
          if ((0, vk.l)(Ps) && ! function(ss) {
              const Cs = (0, lk.j)();
              return null !== Cs && (null !== Cs.textureUrl(Uk(ss)) || (0, vk.e)(ss).some((ss => null !== Cs.modelUrl(ss))))
            }(Ps)) return {
            kind: "model",
            url: hs,
            drawn: (0, vk.j)(Ps)
          };
          if ("Gun" === zs) return {
            kind: "gun",
            url: hs
          };
          if (void 0 !== Os && "GrayscaleArmour" === Fk.itemTypeOf(Os) || Object.hasOwn(qk.b, Ps)) {
            var ps;
            const Cs = null !== (ps = (0, qk.e)(ss)) && void 0 !== ps ? ps : (0, qk.e)(Ps);
            if (Cs) return {
              kind: "item",
              url: hs,
              tint: Cs
            }
          }
          return {
            kind: "item",
            url: hs
          }
        },
        hasIcon: function(ss) {
          return void 0 !== Wk(ss) || (0, fk.m)(ss) || ss.startsWith(fk.e)
        },
        isItemName: function(ss) {
          return void 0 !== Wk(ss)
        }
      };

    function Jk() {
      (0, ks.installPageSources)({
        commands: {
          ...ks.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: Qt.m,
          prewarmCreativeIcons: xk
        },
        queries: Zk,
        lookups: {
          ...ks.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...Qk,
          YV: Qt.e,
          drawCallStats: Jt.g,
          iconsDrawAhead: zk
        }
      }), (0, rt.d)(), Rk(), (0, cC.isWebKit)() || (0, Zt.l)(), sk || (sk = !0, hs.j.subscribe("gameJoined", (() => {
        var ss;
        tk = !1, null === (ss = Ok) || void 0 === ss || ss(), Ok = null;
        for (const {
            name: Cs,
            slot: ts
          }
          of Ek.splice(0)) ts.asked.delete(Cs)
      })), hs.j.subscribe("gamePlayable", (() => {
        tk = !0, hk()
      })), ks.gameBridge.subscribe("inventory", hk), ks.gameBridge.subscribe("itemIconsVersion", (() => {
        kk.clear(), hk()
      })))
    }
    var Ik = ts(698),
      Yk = ts(42997);

    function dk(ss) {
      if (null === ss || void 0 === ss || !ss.isCoreRunning) return null;
      const {
        api: Cs,
        chunks: ts,
        items: ks,
        tables: os
      } = ss;
      return {
        playerFeet() {
          const ss = Cs.cV(Cs.localId);
          return null !== ss && void 0 !== ss && ss.every(Number.isFinite) ? ss : null
        },
        chunkBlocks: ss => ts.isLoaded(ss[0], ss[1], ss[2]) ? (ss, Cs, ks) => ts.Yp(ss, Cs, ks) : null,
        blockName: ss => os.nameOfId(ss),
        inventory: () => ({
          slots: ks.playerItems().map((ss => ss ? {
            name: ss.name,
            amount: ss.amount
          } : null)),
          heldSlot: ks.selectedSlot
        }),
        nearby() {
          const ts = [];
          for (let os = 0; os < Cs.idStr.length; os++) {
            var ks;
            const Es = Cs.idStr[os],
              Ps = Cs.serverIds[os],
              Os = Cs.kinds[os];
            if (null === Es || Cs.isLocal(Ps) || Os >>> As.e !== As.w.Lifeform) continue;
            const zs = Cs.cV(Ps),
              hs = Ik.i[Os & As.f];
            zs && void 0 !== hs && ts.push({
              kind: "Player" === hs ? "player" : hs,
              name: null !== (ks = ss.clientApi.getEntityName(Es)) && void 0 !== ks ? ks : null,
              position: zs
            })
          }
          return ts
        },
        droppedItems() {
          let ss = 0;
          for (let ts = 0; ts < Cs.idStr.length; ts++) null !== Cs.idStr[ts] && Cs.kinds[ts] >>> As.e === As.w.Item && ss++;
          return ss
        }
      }
    }
    const ek = {
        worldCodeAiChunk: ss => Promise.resolve((0, Yk.e)(dk((0, Ps.h)()), ss)),
        worldCodeAiGameState: () => Promise.resolve((0, Yk.i)(dk((0, Ps.h)())))
      },
      Nk = function(ss) {
        const Cs = ft(),
          ks = ft(),
          os = new Set,
          Es = new Set,
          Ps = () => {
            var Cs, ts;
            return null !== (Cs = null === (ts = ss.runtime()) || void 0 === ts ? void 0 : ts.currentViewer) && void 0 !== Cs ? Cs : null
          };
        let Os = null,
          zs = null;
        const ps = (ss, Cs) => ({
            current: ss,
            watch(ts) {
              let ks = ss();
              return Cs.add((() => {
                const Cs = ss();
                Cs !== ks && (ks = Cs, ts(Cs))
              }))
            }
          }),
          Ds = ss => ({
            watch: Cs => (ss.add(Cs), () => {
              ss.delete(Cs)
            })
          }),
          qs = ss => {
            const Cs = Ps(),
              ts = null === Cs || void 0 === Cs ? void 0 : Cs.view;
            Cs && ts && Cs.seek(Math.max(0, Math.min(ts.totalTicks - 1, ts.kD + ss * xs.Ld)))
          },
          fs = {
            replay: ps((() => {
              var ss;
              const Cs = Ps(),
                ts = null !== (ss = null === Cs || void 0 === Cs ? void 0 : Cs.view) && void 0 !== ss ? ss : null;
              return null === Cs || null === ts || ts.state === xs.zd.None ? (Os = null, null) : (Os = (0, ms.n)(Os, {
                id: Cs.id,
                kD: ts.kD,
                totalTicks: ts.totalTicks,
                zM: xs.Ld,
                playing: ts.state === xs.zd.Playing,
                speed: ts.speed,
                cameraMode: ts.cameraMode,
                freecam: "freecam" === ts.cameraMode
              }), Os)
            }), Cs),
            replayEdits: ps((() => {
              var ss;
              const Cs = Ps(),
                ts = null !== (ss = null === Cs || void 0 === Cs ? void 0 : Cs.view) && void 0 !== ss ? ss : null;
              return null === Cs || null === ts || ts.state === xs.zd.None ? (zs = null, null) : (zs = (0, ms.n)(zs, {
                cameraKeyframes: [...Cs.keyframes],
                playbackMark: ts.mark,
                fileName: Cs.fileName,
                unsavedChanges: Cs.unsavedChanges,
                suggestSaveAs: Cs.suggestSaveAs
              }), zs)
            }), Cs),
            replayRecorder: ps((() => {
              var Cs, ts;
              return null !== (Cs = null === (ts = ss.runtime()) || void 0 === ts ? void 0 : ts.recorder.current) && void 0 !== Cs ? Cs : xt.e.states.replayRecorder.current()
            }), ks),
            replayVideoExporting: {
              current: zt.c,
              watch: ss => (0, hs.l)("replayViewer|videoExportChanged", (() => {
                ss((0, zt.c)())
              }))
            }
          },
          Hs = {
            replayUiActionRequested: Ds(Es),
            replayViewerRequested: Ds(os)
          },
          Ts = ss => {
            for (const Cs of os) Cs(ss)
          },
          Ms = () => {
            var ks;
            !0 === (null === (ks = Ps()) || void 0 === ks ? void 0 : ks.isOpen) && Promise.all([ts.e(123), ts.e(86)]).then((() => ts(67126))).then((ts => {
              let {
                startWasmReplayVideoExport: ks
              } = ts;
              return ks({
                viewer: Ps,
                canvas: () => {
                  var Cs, ts;
                  return null !== (Cs = null === (ts = ss.canvas) || void 0 === ts ? void 0 : ts.call(ss)) && void 0 !== Cs ? Cs : null
                },
                watchViewer: Cs.add,
                requestViewer: Ts
              })
            }), (ss => {
              console.error("Couldn't load the video export", ss), pt.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((ss => {
              console.error("The video export failed", ss)
            }))
          },
          ws = {
            replayAction(ss) {
              if ((0, zt.c)()) return;
              const Cs = Ps();
              switch (ss) {
                case "replaySkipBack":
                  qs(-1);
                  break;
                case "replaySkipForward":
                  qs(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== Cs && void 0 !== Cs && Cs.view && Cs.setSpeed((0, Ot.h)(Cs.view.speed, "replaySpeedUp" === ss ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === Cs || void 0 === Cs || Cs.addKeyframe()
              }
            },
            setReplayPlaying(ss) {
              var Cs, ts;
              (0, zt.c)() || (ss ? null === (Cs = Ps()) || void 0 === Cs || Cs.play() : null === (ts = Ps()) || void 0 === ts || ts.pause())
            },
            seekReplay(ss) {
              var Cs;
              let {
                kD: ts,
                ignorePlaybackMark: ks
              } = ss;
              null === (Cs = Ps()) || void 0 === Cs || Cs.seek(ts, null !== ks && void 0 !== ks && ks)
            },
            setReplayCameraMode(ss) {
              var Cs;
              null === (Cs = Ps()) || void 0 === Cs || Cs.setCameraMode(ss)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(ss) {
              var Cs;
              null === (Cs = Ps()) || void 0 === Cs || Cs.setKeyframe(ss)
            },
            moveReplayCameraKeyframe(ss) {
              var Cs;
              let {
                from: ts,
                to: ks
              } = ss;
              null === (Cs = Ps()) || void 0 === Cs || Cs.moveKeyframe(ts, ks)
            },
            deleteReplayCameraKeyframes(ss) {
              var Cs;
              let {
                start: ts,
                end: ks
              } = ss;
              null === (Cs = Ps()) || void 0 === Cs || Cs.deleteKeyframes(ts, ks)
            },
            setReplayPlaybackMark(ss) {
              var Cs;
              null === (Cs = Ps()) || void 0 === Cs || Cs.setMark(ss)
            },
            cropReplay(ss) {
              var Cs, ts;
              let {
                start: ks,
                end: os
              } = ss;
              return !(0, zt.c)() && (null !== (Cs = null === (ts = Ps()) || void 0 === ts ? void 0 : ts.crop(ks, os)) && void 0 !== Cs && Cs)
            },
            holdReplayForShaderPackFailure(ss) {
              const Cs = Ps();
              Cs && (Cs.holdForShaderPackFailure(), function(ss) {
                Promise.resolve().then((() => ts(4537))).then((Cs => {
                  let {
                    shaderPackPage: ts
                  } = Cs;
                  ts.block(ss)
                })).catch((ss => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", ss)
                }))
              }(ss))
            },
            exportReplayVideo() {
              Ms()
            },
            toggleRecording() {
              var Cs;
              null === (Cs = ss.runtime()) || void 0 === Cs || Cs.recorder.toggleRecording()
            },
            saveClip() {
              var Cs;
              null === (Cs = ss.runtime()) || void 0 === Cs || Cs.recorder.saveClip()
            },
            setRecorderPrefs(Cs) {
              var ts;
              let {
                clipping: ks,
                clipSeconds: os
              } = Cs;
              null === (ts = ss.runtime()) || void 0 === ts || ts.recorder.setPrefs(ks, os)
            },
            setReplayViewerOpen(Cs) {
              var ts;
              (0, wC.c)(Cs) && (null === (ts = ss.runtime()) || void 0 === ts || ts.recorder.viewerShown(Cs))
            },
            recordFlyingMiddleText(Cs) {
              var ts;
              let {
                content: ks,
                bs: os,
                angle: Es,
                cs: Ps
              } = Cs;
              null === (ts = ss.runtime()) || void 0 === ts || ts.recorder.recordFlyingText(JSON.stringify(ks), os, Es, Ps)
            },
            dragReplayCamera(Cs) {
              var ts;
              let {
                dx: ks,
                dy: os
              } = Cs;
              null === (ts = ss.freecam()) || void 0 === ts || ts.drag(ks, os)
            },
            moveReplayFreecam(Cs) {
              var ts;
              null === (ts = ss.freecam()) || void 0 === ts || ts.move(Cs)
            },
            holdReplayFreecamVertical(Cs) {
              var ts;
              let {
                action: ks,
                hO: os
              } = Cs;
              null === (ts = ss.freecam()) || void 0 === ts || ts.holdVertical(ks, os)
            }
          },
          Xs = ss => {
            var Cs;
            const ts = Ps(),
              ks = null !== (Cs = null === ts || void 0 === ts ? void 0 : ts.view) && void 0 !== Cs ? Cs : null;
            Dt.has(ss) ? (ss => {
              for (const Cs of Es) Cs(ss)
            })(ss) : qt.has(ss) ? ws.replayAction(ss) : "replayPlayPause" === ss ? ts && ks && ks.state !== xs.zd.None && ws.setReplayPlaying(ks.state !== xs.zd.Playing) : "replayChangeCameraMode" === ss ? null === ts || void 0 === ts || ts.cycleCameraMode() : "replayExit" === ss ? !0 === (null === ts || void 0 === ts ? void 0 : ts.inPlayback) && (0, gC.l)((0, ht.d)()) : "replayExportVideo" === ss && Ms()
          };
        let As = !1;
        return {
          states: fs,
          events: Hs,
          commands: ws,
          lookups: {
            replayCamera() {
              var Cs, ts, ks;
              return !0 !== (null === (Cs = Ps()) || void 0 === Cs ? void 0 : Cs.isOpen) ? null : null !== (ts = null === (ks = ss.cameraView) || void 0 === ks ? void 0 : ks.call(ss)) && void 0 !== ts ? ts : null
            },
            leaveGameReloadsPage() {
              var ss;
              return !0 === (null === (ss = Ps()) || void 0 === ss ? void 0 : ss.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var ss;
              const ts = !0 === (null === (ss = Ps()) || void 0 === ss ? void 0 : ss.inPlayback);
              ts !== As && (As = ts, hs.j.vx("connectedGameChanged")), Cs.fire()
            },
            recorderChanged: ks.fire,
            keyDown: ss => {
              var Cs;
              switch (ss) {
                case "recordGame":
                  return void ws.toggleRecording();
                case "recordClip":
                  return void((0, wC.b)() || ws.saveClip())
              }(0, zt.c)() || ("replayViewerOpen" !== ss ? ss.startsWith("replay") && ((0, wC.b)() || !0 === (null === (Cs = Ps()) || void 0 === Cs ? void 0 : Cs.inPlayback)) && Xs(ss) : Ts("toggle"))
            }
          }
        }
      }({
        runtime: os.j,
        cameraView: () => {
          var ss;
          const Cs = null === (ss = (0, Ps.h)()) || void 0 === ss ? void 0 : ss.renderFrame;
          if (!Cs) return null;
          const [ts, ks, os] = Cs.cameraPosition, [Es, Os, zs] = Cs.cameraDirection;
          return {
            position: [ts, ks, os],
            direction: [Es, Os, zs]
          }
        },
        canvas: () => {
          var ss, Cs, ts;
          return null !== (ss = null === (Cs = (ts = (0, Es.L)()).canvas) || void 0 === Cs ? void 0 : Cs.call(ts)) && void 0 !== ss ? ss : null
        },
        freecam: os.g
      }),
      mk = {
        states: {
          ...xC,
          ...HC.k,
          ...Nk.states,
          ...Mt,
          ...is
        },
        events: {
          ...DC,
          ...Ts,
          ...HC.d,
          ...Vs.d,
          ...Kt.i,
          ...Nk.events,
          ...wt,
          ...ls.f
        },
        commands: {
          ...vs,
          ...qC,
          ...Ms,
          ...HC.c,
          ...st,
          ...ct,
          ...ls.e,
          ...WC,
          ...Nk.commands,
          ...Vt,
          ...rs,
          ...it,
          ...TC
        },
        queries: {
          ...HC.g,
          ...ek
        },
        lookups: {
          ...fC,
          ...Rs,
          ...Kt.m,
          ...Nk.lookups,
          ...ns,
          ...Pt,
          ...Wt,
          ...Zs
        }
      };

    function jk() {
      (0, Os.f)(Hs.l), (0, os.m)(Nk.feed), (0, Vs.h)(), Ct || (Ct = !0, (0, Hs.j)(Bs.i, (ss => {
        const Cs = (0, cs.e)(Bs.i, ss);
        "string" === typeof Cs && Promise.resolve().then((() => ts(5543))).then((ss => {
          let {
            onCosmeticPackGranted: ts
          } = ss;
          ts(Cs)
        }))
      })), (0, Hs.j)(Bs.W, (ss => {
        const Cs = (0, cs.e)(Bs.W, ss);
        "number" === typeof Cs && hs.j.vx("serverUpdating", Date.now() + Cs, !0)
      })), (0, Hs.j)(Bs.C, (ss => {
        const Cs = (0, cs.e)(Bs.C, ss);
        if ((0, cs.b)(Cs)) {
          const {
            Ss: ss,
            vs: ts
          } = Cs;
          (0, mC.b)({
            Ss: "string" === typeof ss ? ss : null,
            vs: "string" === typeof ts ? ts : null
          })
        }
      })), (0, Hs.j)(ps.lc.NewUiRequest, (ss => {
        const Cs = (0, cs.i)(ss);
        (0, cs.b)(Cs) && "number" === typeof Cs.id && (0, cs.b)(Cs.clientParameters) && (0, jC.g)(Cs.id, Cs.clientParameters)
      })), (0, Hs.j)(Bs.R, (ss => {
        const Cs = (0, cs.e)(Bs.R, ss);
        "number" === typeof Cs && (0, jC.i)(Cs)
      })), (0, Hs.g)(jC.d), (0, Hs.j)(ps.lc.UiRequestPopup, (ss => {
        const Cs = (0, cs.i)(ss);
        if ((0, cs.b)(Cs) && "number" === typeof Cs.id && ("string" === typeof Cs.text || (0, cs.b)(Cs.text) && "string" === typeof Cs.text.translationKey)) {
          const ss = Cs.id;
          (0, jC.k)(ss, Cs.text, !0 === Cs.destructive, (Cs => {
            st.answerUiRequest({
              id: ss,
              wz: Cs
            })
          }))
        }
      })), (0, Hs.j)(ps.lc.TopRightHelper, (ss => {
        const Cs = (0, cs.i)(ss);
        void 0 !== Cs && hs.j.vx("TopRightHelper", Cs, !0)
      })), (0, Hs.j)(ps.lc.TaskProgress, (ss => {
        const Cs = (0, cs.i)(ss);
        (0, cs.b)(Cs) && "string" === typeof Cs.taskId && "number" === typeof Cs.progress && (0, NC.d)({
          taskId: Cs.taskId,
          progress: Cs.progress
        })
      }))), Gt || (Gt = !0, (0, Hs.j)(Bs.n, (ss => {
        const Cs = (0, cs.e)(Bs.n, ss);
        (0, cs.b)(Cs) && hs.j.vx("showShopFromServer", {
          toggle: Cs.vC,
          lC: Cs.lC
        }, !0)
      })), (0, Hs.j)(ps.lc.OverShopInfo, (ss => {
        const Cs = (0, cs.i)(ss);
        (0, cs.b)(Cs) && hs.j.vx("overShopInfo", Cs.info, !0)
      })), (0, Hs.j)(ps.lc.ShowShopTutorial, (() => {
        hs.j.vx("showShopTutorial", null, !0)
      }))), nt || (nt = !0, (0, Hs.f)((() => {
        var ss;
        (0, Xt.resetLeaveEvents)(), null === (ss = vt) || void 0 === ss || ss(), vt = (0, Hs.e)() ? (0, St.onVisitSessionGameServerConnected)(Hs.e) : null, (0, Hs.e)() || hs.j.BX()
      })), (0, Hs.j)(ps.lc.SetCookie, (ss => {
        const Cs = (0, cs.i)(ss),
          ts = (0, gC.b)().gameNameWithVariation;
        (0, cs.b)(Cs) && "string" === typeof Cs.key && null !== ts && (0, At.setCookie)(ts, Cs.key, Cs.value)
      })), (0, Hs.j)(ps.lc.LeaveValues, (ss => {
        const Cs = (0, cs.i)(ss);
        if ((0, cs.b)(Cs) && "string" === typeof Cs.leaveEventType) {
          const {
            leaveEventType: ss,
            category: ts,
            subCategory: ks,
            value: os
          } = Cs;
          (0, Xt.updateLeaveValue)({
            leaveEventType: ss,
            category: ts,
            subCategory: ks,
            value: os
          })
        }
      })), (0, Hs.j)(ps.lc.CustomAnalyticsEvent, (ss => {
        const Cs = (0, cs.i)(ss);
        if ((0, cs.b)(Cs) && "string" === typeof Cs.cat1) {
          const {
            cat1: ss,
            cat2: ts,
            cat3: ks,
            value: os
          } = Cs;
          (0, Xt.logCustomAnalyticsEvent)({
            cat1: ss,
            cat2: ts,
            cat3: ks,
            value: os
          })
        }
      })), (0, Hs.j)(ps.lc.ProgressionEvent, (ss => {
        const Cs = (0, cs.i)(ss);
        if ((0, cs.b)(Cs)) {
          const {
            type: ss,
            location1: ts,
            location2: ks,
            location3: os,
            score: Es
          } = Cs;
          (0, Xt.logProgressionEvent)({
            type: ss,
            location1: ts,
            location2: ks,
            location3: os,
            score: Es
          })
        }
      })), (0, Hs.j)(ps.lc.ResourceEvent, (ss => {
        const Cs = (0, cs.i)(ss);
        if ((0, cs.b)(Cs)) {
          const {
            type: ss,
            resourceType: ts,
            amount: ks,
            category: os,
            itemName: Es
          } = Cs;
          (0, Xt.logResourceEvent)({
            type: ss,
            resourceType: ts,
            amount: ks,
            category: os,
            itemName: Es
          })
        }
      })), (0, Hs.j)(ps.lc.LeaderboardResponse, (ss => {
        const Cs = (0, cs.i)(ss);
        if ((0, cs.b)(Cs)) {
          const {
            category: ss,
            timeframe: ts,
            data: ks
          } = Cs;
          hs.j.vx("leaderboardResponse", {
            category: ss,
            timeframe: ts,
            data: ks
          })
        }
      })), (0, Hs.j)(Bs.w, (ss => {
        const Cs = (0, cs.e)(Bs.w, ss);
        "string" === typeof Cs && (0, ut.d)(ss.conn, Cs)
      })), (0, Hs.j)(Bs.z, (ss => {
        const Cs = (0, cs.e)(Bs.z, ss);
        "string" === typeof Cs && console.error(`[logErrorToConsole]: ${Cs}`)
      }))), gs(), (0, Kt.e)(), yC || (yC = !0, (0, Hs.j)(Bs.g, (ss => {
        const Cs = (0, cs.e)(Bs.g, ss);
        void 0 !== Cs && (0, UC.n)(Cs)
      }))), eC(), BC(), Ys || (Ys = !0, (0, Es.y)(ds)), ks.gameBridge.attach(mk), Jk()
    }
  },
  39024: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps,
      g: () => Os
    });
    var ks = ts(39032);
    let os = null,
      Es = null;

    function Ps() {
      return os ??= ts.e(81).then((() => ts(44733))).catch((ss => {
        throw os = null, ss
      })), os
    }

    function Os() {
      return Es ??= Promise.all([Ps(), (0, ks.e)()]).then((ss => {
        let [Cs] = ss;
        return Cs
      }), (ss => {
        throw Es = null, ss
      })), Es
    }
  },
  39039: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os
    });
    const ks = {
      wait: function(ss) {
        return new Promise((Cs => {
          setTimeout(Cs, ss)
        }))
      },
      stallMs: 2e4
    };
    class os {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ks;
        this.url = ss, this.options = Cs, this.timing = ts, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ss
      }
      ready() {
        if (null === this.fetched) {
          const ss = new AbortController;
          this.fetchAbort = ss, this.fetched = this.fetchWithRetries(ss.signal).then((Cs => (this.fetchAbort === ss && (this.fetchAbort = null), Cs)))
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
        for (let Cs = 0;; Cs++) {
          const ts = new URL(this.url);
          if (Cs > 0 && ts.searchParams.set("cache-bust", `${Date.now()}-${Cs}`), await this.fetchWhole(ts, ss)) return this.scriptUrl = ts, !0;
          if (Cs >= 3 || ss.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Cs), ss.aborted) return !1
        }
      }
      async fetchWhole(ss, Cs) {
        const ts = new AbortController;
        let ks;
        const os = () => {
            clearTimeout(ks), ks = setTimeout((() => {
              ts.abort()
            }), this.timing.stallMs)
          },
          Es = () => {
            ts.abort()
          };
        Cs.addEventListener("abort", Es, {
          once: !0
        }), os();
        try {
          var Ps;
          const Cs = await fetch(ss, {
            signal: ts.signal
          });
          if (!Cs.ok) return !1;
          const ks = null === (Ps = Cs.body) || void 0 === Ps ? void 0 : Ps.getReader();
          if (!ks) return !1;
          for (;;) {
            const {
              done: ss
            } = await ks.read();
            if (ss) return !0;
            os()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(ks), Cs.removeEventListener("abort", Es)
        }
      }
    }
  },
  40139: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks
    });
    const ks = {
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
  36561: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks,
      h: () => os
    });
    const ks = "bedwarsQuickBuy",
      os = ["damage", "protection", "generator"]
  },
  42200: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ks,
      c: () => os
    });
    const ks = ["description", "label"];

    function os(ss) {
      const Cs = ss.type;
      return {
        type: Cs,
        params: ss[Cs]
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);