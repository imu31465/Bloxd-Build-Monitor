export const id = 60;
export const ids = [60];
export const modules = {
  43155: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => rs,
      e: () => Gs,
      g: () => Bs
    });
    const fs = 6e3;

    function Bs(ss, ds) {
      return [Math.floor(ss[0] / ds) * ds, Math.floor(ss[1] / ds) * ds, Math.floor(ss[2] / ds) * ds]
    }

    function Gs(ss) {
      const ds = (null !== ss && void 0 !== ss ? ss : "").match(/-?\d+(?:\.\d+)?/g);
      return ds && ds.length >= 3 ? [Number(ds[0]), Number(ds[1]), Number(ds[2])] : null
    }

    function Ys(ss, ds) {
      return ss === ds ? String(ss) : `${ss}-${ds}`
    }

    function Xs(ss, ds, xs, fs) {
      const Bs = [];
      let Gs = new Map;
      for (let Ys = ss[2]; Ys < ss[2] + ds; Ys++) {
        const Xs = new Map;
        let rs = ss[0];
        for (; rs < ss[0] + ds;) {
          const Bs = fs(rs, xs, Ys);
          let Es = rs;
          for (; Es + 1 < ss[0] + ds && fs(Es + 1, xs, Ys) === Bs;) Es++;
          if (null !== Bs) {
            const ss = `${rs} ${Es} ${Bs}`,
              ds = Gs.get(ss);
            ds ? (ds.z1 = Ys, Gs.delete(ss), Xs.set(ss, ds)) : Xs.set(ss, {
              x0: rs,
              x1: Es,
              z0: Ys,
              z1: Ys,
              name: Bs
            })
          }
          rs = Es + 1
        }
        Bs.push(...Gs.values()), Gs = Xs
      }
      return Bs.push(...Gs.values()), Bs.sort(((ss, ds) => ss.z0 - ds.z0 || ss.x0 - ds.x0)).map((ss => `x${Ys(ss.x0,ss.x1)} z${Ys(ss.z0,ss.z1)} ${ss.name}`))
    }

    function rs(ss, ds, xs, Bs) {
      let Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : fs;
      const rs = [ss[0] + ds - 1, ss[1] + ds - 1, ss[2] + ds - 1],
        Es = null !== Bs && Bs.every(((ds, xs) => Math.floor(ds) >= ss[xs] && Math.floor(ds) <= rs[xs])),
        qs = [`The chunk from ${ss.join(" ")} to ${rs.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== Bs && qs.push(`The player's feet are at ${Bs.map(Math.floor).join(" ")}, ${Es?"in this chunk":"outside this chunk"}.`);
      const Ns = [];
      for (let fs = ss[1]; fs <= rs[1]; fs++) {
        const Bs = Xs(ss, ds, fs, xs).join("; "),
          Gs = Ns[Ns.length - 1];
        (null === Gs || void 0 === Gs ? void 0 : Gs.boxes) === Bs ? Gs.to = fs : Ns.push({
          from: fs,
          to: fs,
          boxes: Bs
        })
      }
      const Ks = Ns.filter((ss => "" !== ss.boxes));
      0 === Ks.length && qs.push("It is all air.");
      let ws = qs.join("\n").length;
      for (const fs of Ks) {
        const ss = `y${Ys(fs.from,fs.to)}: ${fs.boxes}`;
        if (ws += ss.length + 1, ws > Gs) {
          qs.push(`Cut short: the layers from y${fs.from} up aren't shown, as there are too many blocks.`);
          break
        }
        qs.push(ss)
      }
      return qs.join("\n")
    }
  },
  10860: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs
    });
    var fs = xs(16);

    function Bs() {
      return !fs.c.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  40116: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys,
      d: () => Gs,
      g: () => Bs
    });
    const fs = [.25, .5, 1, 2, 4, 8, 16];

    function Bs(ss, ds) {
      const xs = fs;
      let Bs = xs.indexOf(ss);
      return -1 === Bs && (Bs = xs.findIndex((ds => ds >= ss)), -1 === Bs && (Bs = xs.length - 1)), "up" === ds ? xs[Math.min(Bs + 1, xs.length - 1)] : xs[Math.max(Bs - 1, 0)]
    }

    function Gs(ss) {
      return ss <= fs[0]
    }

    function Ys(ss) {
      return ss >= fs[fs.length - 1]
    }
  },
  42404: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs,
      d: () => Ys
    });
    var fs = xs(19);
    let Bs = !1;

    function Gs() {
      return Bs
    }

    function Ys(ss) {
      Bs !== ss && (Bs = ss, fs.k.EE("replayViewer|videoExportChanged"))
    }
  },
  39662: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs,
      e: () => Gs
    });
    let fs = !1;

    function Bs() {
      return fs
    }

    function Gs(ss) {
      return fs !== ss && (fs = ss, !0)
    }
  },
  42362: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs
    });
    var fs = xs(19),
      Bs = xs(2396);

    function Gs(ss) {
      let {
        taskId: ds,
        progress: xs
      } = ss;
      const fs = Bs.c.get("_tasks");
      null !== fs && void 0 !== fs && fs[ds] && Bs.c.apply({
        _tasks: {
          ...fs,
          [ds]: {
            ...fs[ds],
            progress: xs
          }
        }
      })
    }
    fs.k.subscribe("clientTaskProgress", (ss => {
      Gs(ss)
    }))
  },
  43134: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => ws,
      h: () => Vs,
      j: () => Es,
      k: () => Ns,
      l: () => Ks,
      m: () => rs,
      n: () => Ys,
      r: () => qs,
      s: () => Fs
    });
    var fs = xs(2396),
      Bs = xs(19),
      Gs = xs(2407);
    const Ys = (0, Gs.r)((function() {
        var ss, ds, xs, Bs;
        return {
          health: null !== (ss = fs.c.get("_health")) && void 0 !== ss ? ss : null,
          maxHealth: null !== (ds = fs.c.get("_totalMaxHealth")) && void 0 !== ds ? ds : null,
          shield: null !== (xs = fs.c.get("_shield")) && void 0 !== xs ? xs : null,
          maxShield: null !== (Bs = fs.c.get("maxShield")) && void 0 !== Bs ? Bs : null
        }
      }), [], (0, Gs.n)("_health", "_totalMaxHealth", "_shield", "maxShield")),
      Xs = [{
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

    function rs(ss, ds) {
      return Xs[(ss ? 2 : 0) + (ds ? 1 : 0)]
    }
    const Es = (0, Gs.r)((function() {
      var ss;
      return null !== (ss = fs.c.get("_aura")) && void 0 !== ss ? ss : null
    }), [], (0, Gs.n)("_aura"));

    function qs(ss) {
      return {
        watch: ds => (0, Bs.m)("shotPlayer", (xs => {
          let {
            playerId: fs,
            damage: Bs,
            wasCrit: Gs,
            distance: Ys
          } = xs;
          ss(fs) && ds({
            damage: Bs,
            wasCrit: Gs,
            distance: Ys
          })
        }))
      }
    }

    function Ns(ss) {
      return (0, Gs.d)("chat", (ds => {
        let {
          serverChatMsgId: xs,
          worldCodeLineId: fs,
          content: Bs,
          chatterEId: Gs,
          chatterObjectsToReplay: Ys
        } = ds;
        return {
          serverChatMsgId: null !== xs && void 0 !== xs ? xs : null,
          worldCodeLineId: null !== fs && void 0 !== fs ? fs : null,
          content: Bs,
          author: Gs ? ss(Gs) : null,
          hiddenFromReplay: !0 === Ys
        }
      }))
    }
    const Ks = (0, Gs.d)("chatRemoved");
    class ws {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const xs = this.shown;
        return ss !== this.needed && (this.needed = ss, this.neededSince = ds, null === ss && (this.shown = null)), this.shown !== this.needed && ds - this.neededSince > 200 && (this.shown = this.needed), this.shown !== xs
      }
    }

    function Ls(ss) {
      return [{
        translationKey: `touchKeys:${ss}`
      }]
    }
    const Vs = {
      open: Ls("open"),
      close: Ls("close"),
      milk: Ls("milk"),
      shear: Ls("shear"),
      tame: Ls("tame"),
      feed: Ls("feed"),
      ride: Ls("ride")
    };

    function Fs(ss) {
      return [{
        translationKey: "touchKeys:tameWith"
      }, " ", {
        icon: ss
      }]
    }
  },
  39091: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs,
      d: () => Ys
    });
    var fs = xs(5169);
    let Bs = null,
      Gs = null;

    function Ys() {
      return Gs ??= xs.e(267).then((() => xs(38923))).then((ss => {
        let {
          ITEM_SPRITES: ds,
          ITEM_SPRITES_WITHOUT_FILE: xs,
          ITEM_FILES_WITHOUT_SPRITE: Gs
        } = ss;
        Bs = function(ss, ds, xs) {
          const Bs = new Set,
            Gs = (0, fs.u)(ds);
          let Ys = 0;
          for (const [fs, Xs] of ss.entries()) fs === Gs[Ys] ? Ys++ : Bs.add(Xs);
          if ("" !== xs)
            for (const Xs of xs.split(fs.r)) Bs.add(Xs);
          return Bs
        }(ds.split(fs.r), xs, Gs)
      }), (ss => {
        throw Gs = null, ss
      })), Gs
    }

    function Xs(ss) {
      var ds, xs;
      return null !== (ds = null === (xs = Bs) || void 0 === xs ? void 0 : xs.has(ss)) && void 0 !== ds && ds
    }
  },
  43146: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs,
      h: () => Gs,
      i: () => Bs
    });
    const fs = 128;

    function Bs(ss, ds, xs, fs) {
      const Bs = 2 * ds - 1,
        Gs = 1 - 2 * xs,
        Ys = ss(0) - Bs * ss(3),
        Xs = ss(4) - Bs * ss(7),
        rs = ss(8) - Bs * ss(11),
        Es = ss(1) - Gs * ss(3),
        qs = ss(5) - Gs * ss(7),
        Ns = ss(9) - Gs * ss(11);
      fs[0] = Xs * Ns - rs * qs, fs[1] = rs * Es - Ys * Ns, fs[2] = Ys * qs - Xs * Es;
      const Ks = fs[0] * ss(3) + fs[1] * ss(7) + fs[2] * ss(11) < 0 ? -1 : 1,
        ws = Math.hypot(fs[0], fs[1], fs[2]) * Ks;
      return fs[0] /= ws, fs[1] /= ws, fs[2] /= ws, fs
    }

    function Gs(ss, ds, xs, fs, Bs, Gs) {
      const Ys = [Math.floor(ds[0]), Math.floor(ds[1]), Math.floor(ds[2])],
        Xs = [0, 0, 0],
        rs = [1 / 0, 1 / 0, 1 / 0],
        Es = [1 / 0, 1 / 0, 1 / 0];
      for (let Ks = 0; Ks < 3; Ks++) Xs[Ks] = Math.sign(xs[Ks]), 0 !== Xs[Ks] && (Es[Ks] = Math.abs(1 / xs[Ks]), rs[Ks] = (Ys[Ks] + (Xs[Ks] > 0 ? 1 : 0) - ds[Ks]) / xs[Ks]);
      let qs = 0,
        Ns = Math.abs(xs[0]) > Math.abs(xs[1]) ? 0 : 1;
      for (Math.abs(xs[2]) > Math.abs(xs[Ns]) && (Ns = 2); qs <= fs;) {
        if (ss(Ys[0], Ys[1], Ys[2])) return Bs[0] = Ys[0], Bs[1] = Ys[1], Bs[2] = Ys[2], Gs[0] = 0, Gs[1] = 0, Gs[2] = 0, Gs[Ns] = -Xs[Ns], !0;
        Ns = rs[0] < rs[1] ? 0 : 1, rs[2] < rs[Ns] && (Ns = 2), qs = rs[Ns], Ys[Ns] += Xs[Ns], rs[Ns] += Es[Ns]
      }
      return !1
    }
  },
  36494: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ls,
      g: () => ws,
      i: () => qs,
      j: () => Ns,
      l: () => rs,
      o: () => Es,
      s: () => Xs
    });
    var fs = xs(4348),
      Bs = xs(19);
    const Gs = {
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

    function Ys() {
      return (0, fs.p)("frame")
    }

    function Xs(ss, ds) {
      if (!Ys()) return ds();
      const xs = performance.now();
      try {
        return ds()
      } finally {
        const ds = performance.now() - xs;
        Gs[ss] += ds, Gs.maxMs = Math.max(Gs.maxMs, ds)
      }
    }

    function rs(ss) {
      Ys() && (ss ? Gs.modelPageDraws++ : Gs.pageDraws++)
    }

    function Es() {
      Ys() && Gs.workerDraws++
    }

    function qs() {
      Ys() && Gs.workerAskedMs < 0 && (Gs.workerAskedMs = performance.now())
    }

    function Ns() {
      Ys() && Gs.workerStartedMs < 0 && (Gs.workerStartedMs = performance.now())
    }
    let Ks = null;

    function ws() {
      return Ks
    }

    function Ls() {
      return {
        ...Gs
      }
    }
    Bs.k.subscribe("gameJoined", (() => {
      Ys() && (Gs.maxMs = 0, Ks = {
        atJoin: Ls(),
        joinedMs: performance.now()
      })
    }))
  },
  39564: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Hs,
      h: () => vs,
      j: () => es,
      n: () => us,
      q: () => Rs
    });
    var fs = xs(910),
      Bs = xs(117);
    const Gs = new(xs(39095).e)(new URL(xs.p + xs.u(3), xs.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Ys = xs(1176),
      Xs = xs(2718),
      rs = xs(36494);
    const Es = 1e4,
      qs = 3e4;
    let Ns = null,
      Ks = null,
      ws = null,
      Ls = !1,
      Vs = 0;
    const Fs = new Map;
    let is = null;
    const Os = new Map,
      ps = new Map;

    function us(ss) {
      const ds = new Promise(((ds, xs) => {
        const fs = new Image;
        fs.crossOrigin = "anonymous", fs.fetchPriority = "high", fs.onload = () => {
          ds(fs)
        }, fs.onerror = () => {
          xs(new Error(`A block icon's texture did not load: ${ss.slice(0,100)}`))
        }, fs.src = ss
      }));
      return (0, Xs.g)(ds)
    }

    function gs(ss) {
      var ds, xs;
      Ls || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ss}`), Ls = !0, null === (ds = Ns) || void 0 === ds || ds.terminate(), Ns = null, Ks = null, Os.clear(), ps.clear();
      for (const fs of Fs.values()) fs(null);
      Fs.clear(), null === (xs = is) || void 0 === xs || xs()
    }

    function es() {
      return null !== Ks
    }

    function Rs() {
      return (0, rs.i)(), ws ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === fs.d.ios_icon_worker_v1 && (0, Bs.isWebKit)()) return;
        try {
          Ns = await async function() {
            return await Gs.ready(), Gs.start()
          }()
        } catch (Xs) {
          return void gs(`did not start (${String(Xs)})`)
        }
        let ss = () => {};
        const ds = new Promise((ds => {
          ss = ds
        }));
        Ns.onmessage = ds => {
          let {
            data: xs
          } = ds;
          if ("started" === xs.type) Ks = Ns, (0, rs.j)(), ss();
          else if ("failed" === xs.type) gs(`failed a draw (${xs.message})`);
          else {
            var fs;
            const ss = Fs.get(xs.id);
            ss && ((0, rs.o)(), ss(xs.url), Fs.delete(xs.id)), null === (fs = is) || void 0 === fs || fs()
          }
        }, Ns.onerror = ds => {
          ds.preventDefault(), gs(`stopped (${ds.message||"its script did not load or run"})`), ss()
        };
        const xs = `did not start in ${qs/1e3} s`;
        await (0, Ys.j)(ds, qs, xs).catch((() => {
          gs(xs)
        }))
      }(), ws
    }

    function Ss() {
      if (null !== is || 0 === Fs.size) return;
      const ss = new Promise((ss => {
          is = ss
        })),
        ds = `did not answer in ${Es/1e3} s`;
      (0, Ys.j)(ss, Es, ds).then((() => {
        is = null, Ss()
      }), (() => {
        is = null, gs(ds)
      }))
    }

    function bs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      ss.postMessage(ds, xs)
    }

    function Ws(ss, ds, xs, fs) {
      let Bs = ds.get(xs);
      return void 0 === Bs && (Bs = fs().then((async ds => {
        let {
          image: xs,
          request: fs
        } = ds;
        try {
          const ds = await createImageBitmap(xs);
          bs(ss, fs(ds), [ds])
        } catch (Bs) {
          gs(`could not take an image (${String(Bs)})`)
        }
      })), Bs.catch((() => {
        ds.get(xs) === Bs && ds.delete(xs)
      })), ds.set(xs, Bs)), Bs
    }
    async function cs(ss, ds) {
      Rs();
      const xs = Ks;
      if (null === xs) return null;
      if (await ss(xs), Ks !== xs) return null;
      const fs = ++Vs;
      return new Promise((ss => {
        Fs.set(fs, ss), bs(xs, ds(fs)), Ss()
      }))
    }

    function Hs(ss, ds, xs) {
      return cs((ds => Promise.all([ss.top, ss.left, ss.right].map((ss => function(ss, ds) {
        return Ws(ss, Os, ds, (async () => ({
          image: await us(ds),
          request: ss => ({
            type: "texture",
            url: ds,
            bitmap: ss
          })
        })))
      }(ds, ss))))), (fs => ({
        type: "draw",
        id: fs,
        ...ss,
        size: ds,
        outlineWidth: xs
      })))
    }

    function vs(ss, ds, xs, fs) {
      return cs((xs => function(ss, ds, xs) {
        return Ws(ss, ps, ds, (async () => {
          const {
            texture: ss,
            ...fs
          } = await xs();
          return {
            image: await us(ss),
            request: ss => ({
              type: "model",
              name: ds,
              bitmap: ss,
              geometry: fs
            })
          }
        }))
      }(xs, ss, ds)), (ds => ({
        type: "drawModel",
        id: ds,
        name: ss,
        size: xs,
        outlineWidth: fs
      })))
    }
  },
  43129: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs
    });
    var fs = xs(2304);

    function Bs(ss, ds, xs) {
      return (0, fs.q)(ss, ds) < xs
    }
  },
  41637: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs,
      f: () => Bs
    });
    const fs = 100;
    class Bs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = ss
      }
      read(ss, ds, xs) {
        const fs = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          Bs = Math.max(0, this.shown - Math.max(0, ss - fs) / 1500);
        if (ds) {
          ss - this.lastBreakingAt > 200 && (this.breakingSince = ss), this.lastBreakingAt = ss;
          const ds = Math.min(1, Math.max(0, xs));
          this.shown = ss - this.breakingSince < this.settleMs ? Math.min(Bs, ds) : ds
        } else this.shown = Bs;
        return this.lastReadAt = ss, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  10790: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Bs
    });
    var fs = xs(1484);

    function Bs(ss, ds) {
      var xs, Bs;
      try {
        const xs = (0, fs.e)();
        if ("function" === typeof xs) {
          const fs = new xs(ss, ds);
          if (fs.type === ss) return fs
        }
      } catch {}
      const Gs = document.createEvent("Event");
      return Gs.initEvent(ss, null !== (xs = null === ds || void 0 === ds ? void 0 : ds.bubbles) && void 0 !== xs && xs, null !== (Bs = null === ds || void 0 === ds ? void 0 : ds.cancelable) && void 0 !== Bs && Bs), Gs
    }
  },
  39642: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ks,
      e: () => qs,
      f: () => ws,
      g: () => Ns
    });
    var fs = xs(456),
      Bs = xs(1026),
      Gs = xs(1037),
      Ys = xs(31);
    const Xs = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      rs = "playSessionGameNameWithVariation",
      Es = "wasMatchmakePlayer";

    function qs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys.m;
      (0, Gs.k)(ss, Xs)
    }

    function Ns() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys.m).setItem(Es, !0)
    }

    function Ks() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys.m;
      return (0, Gs.d)(ss, Xs)
    }

    function ws(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ys.m;
      const xs = (0, Gs.d)(ds, Xs),
        qs = function(ss) {
          const ds = ss.getItem(rs);
          return "string" !== typeof ds ? null : ds
        }(ds),
        Ns = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys.m).getItem(Es)
        }(ds);
      let Ks;
      return Ks = null !== xs && null !== qs && (0, Gs.h)(ds, Xs) && function(ss, ds, xs) {
          const Bs = (0, fs.rc)(ss),
            Gs = (0, fs.rc)(ds),
            Ys = (0, fs.mc)(ss),
            Xs = (0, fs.mc)(ds);
          return !(Bs !== Gs || !xs) || Bs === Gs && Ys === Xs
        }(qs, ss, Ns) ? xs : (0, Bs.f)(), (0, Gs.m)(ds, Xs, Ks), ds.setItem(rs, ss),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys.m).removeItem(Es)
        }(ds), Ks
    }
  },
  42351: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => qs
    });
    var fs = xs(439),
      Bs = xs(133),
      Gs = xs(16),
      Ys = xs(1607),
      Xs = xs(1621),
      rs = xs(1852),
      Es = xs(39642);

    function qs(ss) {
      let {
        Ld: ds,
        Vd: xs
      } = ss;
      const qs = null !== ds && void 0 !== ds ? ds : (0, Xs.d)().gameNameWithVariation;
      (0, fs.D)(qs) && ((0, Es.g)(), (0, Ys.ib)((() => {
        console.log("Received matchmaking order from game server to game", ds), (0, Gs.l)("inGameReplay"), (0, rs.navigatePreserveSearch)((0, Bs.c)(qs, null !== xs && void 0 !== xs ? xs : void 0))
      }), "video_start"))
    }
  },
  42514: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs
    });
    var fs = xs(19),
      Bs = xs(2330);

    function Gs(ss) {
      var ds, xs;
      const Gs = (0, Bs.q)(null !== (ds = null === (xs = Bs.v.toggleFreeCam) || void 0 === xs ? void 0 : xs[0]) && void 0 !== ds ? ds : null);
      fs.k.EE("showBottomMessage", {
        message: `Free Camera ${ss?"Enabled":"Disabled"}${Gs?` - Press ${Gs} to toggle`:""}`,
        timeoutLength: 2e3,
        type: "Warning"
      })
    }
  },
  42347: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => qs,
      e: () => rs,
      g: () => Es,
      j: () => Ns
    });
    var fs = xs(2367),
      Bs = xs(19),
      Gs = xs(1636),
      Ys = xs(1492);
    const Xs = new Map;

    function rs(ss, ds) {
      Bs.k.EE("newUiRequest", {
        id: ss,
        clientParameters: ds
      }, !0)
    }

    function Es(ss) {
      Bs.k.EE("removeUiRequest", ss, !0);
      const ds = Xs.get(ss);
      ds && (ds.tearDownNotification(), Xs.delete(ss))
    }

    function qs() {
      Bs.k.EE("clearUiRequests");
      for (const ss of Xs.values()) ss.tearDownNotification();
      Xs.clear()
    }

    function Ns(ss, ds, xs, Bs) {
      const rs = "string" === typeof ds ? {
          translationKey: ds
        } : ds,
        Es = Gs.NotificationProvider.showPromptPopup({
          title: rs.translationKey,
          textOpts: {
            title: (0, Ys.i)(rs.params, fs.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: xs,
          unlockPointerKey: "uiRequestPopup"
        });
      Xs.set(ss, Es), Es.getResult().then((ds => {
        Xs.delete(ss), "notificationTornDown" !== ds && Bs(ds)
      }))
    }
  },
  43153: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ns,
      d: () => Ks
    });
    var fs = xs(856),
      Bs = xs(43155);
    const Gs = 20;

    function Ys(ss) {
      return ss.map(Math.floor).join(" ")
    }

    function Xs(ss) {
      return null === ss.amount || 1 === ss.amount ? ss.name : `${ss.amount} ${ss.name}`
    }
    var rs = xs(43162),
      Es = xs(2396),
      qs = xs(1621);

    function Ns(ss, ds) {
      if (!ss) return rs.b;
      const xs = ss.playerFeet();
      if (!xs) return "The player isn't in the world yet, so no blocks can be seen.";
      const Gs = fs.e.SE,
        Ys = (0, Bs.g)(null !== ds && void 0 !== ds ? ds : xs, Gs),
        Xs = ss.chunkBlocks(Ys);
      return Xs ? (0, Bs.b)(Ys, Gs, ((ds, xs, fs) => {
        const Bs = Xs(ds, xs, fs);
        return 0 === Bs ? null : ss.blockName(Bs).split("|")[0]
      }), xs) : `The chunk from ${Ys.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${xs.map(Math.floor).join(" ")}.`
    }

    function Ks(ss) {
      var ds, xs, fs;
      if (!ss) return rs.e;
      const Bs = ss.playerFeet();
      if (!Bs) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: Ns,
        heldSlot: Ks
      } = ss.inventory();
      return function(ss) {
        const ds = [];
        null !== ss.game && ds.push(`Game: ${ss.game}.`);
        const xs = null === ss.health ? "" : `, health ${Math.round(ss.health)}${null===ss.maxHealth?"":` of ${Math.round(ss.maxHealth)}`}`;
        ds.push(`The player (the creator) stands at ${Ys(ss.position)}${xs}, ${ss.creative?"in":"not in"} creative mode.`);
        const fs = ss.slots[ss.heldSlot];
        ds.push(fs ? `Holding (slot ${ss.heldSlot}): ${Xs(fs)}.` : `Holding nothing (slot ${ss.heldSlot} is empty).`);
        const Bs = ss.slots.flatMap(((ss, ds) => ss ? [`slot ${ds}: ${Xs(ss)}`] : []));
        ds.push(Bs.length > 0 ? `Inventory: ${Bs.join(", ")}.` : "Inventory: empty.");
        const rs = ds => Math.hypot(ds.position[0] - ss.position[0], ds.position[1] - ss.position[1], ds.position[2] - ss.position[2]),
          Es = [...ss.nearby].sort(((ss, ds) => rs(ss) - rs(ds)));
        if (0 === Es.length) ds.push("No other players or mobs are near enough to see.");
        else {
          ds.push("Near them, nearest first:");
          for (const ss of Es.slice(0, Gs)) {
            const xs = "player" === ss.kind ? `player "${ss.name||"?"}"` : ss.name && ss.name !== ss.kind ? `${ss.kind} "${ss.name}"` : ss.kind,
              fs = Math.round(rs(ss));
            ds.push(`- ${xs} at ${Ys(ss.position)}, ${fs} block${1===fs?"":"s"} away`)
          }
          Es.length > Gs && ds.push(`- and ${Es.length-Gs} more further away`)
        }
        return ss.droppedItems > 0 && ds.push(`${ss.droppedItems} dropped item${1===ss.droppedItems?" is":"s are"} on the ground nearby.`), ds.join("\n")
      }({
        game: null !== (ds = (0, qs.d)().gameNameWithVariation) && void 0 !== ds ? ds : null,
        position: Bs,
        health: null !== (xs = Es.c.get("_health")) && void 0 !== xs ? xs : null,
        maxHealth: null !== (fs = Es.c.get("_totalMaxHealth")) && void 0 !== fs ? fs : null,
        creative: !0 === Es.c.get("creative"),
        heldSlot: Ks,
        slots: Ns,
        nearby: ss.nearby(),
        droppedItems: ss.droppedItems()
      })
    }
  },
  44494: (ss, ds, xs) => {
    xs.d(ds, {
      B: () => hs,
      F: () => zs,
      G: () => Us,
      K: () => As,
      L: () => vs,
      M: () => ks,
      N: () => Qs,
      Q: () => ys,
      e: () => Ps,
      h: () => ls,
      i: () => cs,
      j: () => ns,
      m: () => Hs,
      o: () => Ws,
      r: () => as,
      t: () => Ts,
      v: () => Cs,
      y: () => Zs
    });
    var fs = xs(1704),
      Bs = xs(19),
      Gs = xs(1530),
      Ys = xs(3820),
      Xs = xs(6629),
      rs = xs(6592),
      Es = xs(5321);
    let qs, Ns = !1,
      Ks = !1,
      ws = !1,
      Ls = !1;
    const Vs = 1300,
      Fs = 3e3;
    let is = 0,
      Os = !1,
      ps = !1,
      us = 0;
    const gs = 2;
    let es = !1,
      Rs = !1;
    const Ss = new Set,
      bs = new Set;

    function Ws() {
      return Ns
    }

    function cs() {
      return ps
    }

    function Hs() {
      return Rs
    }

    function vs() {
      return (0, Gs.u)() && !Rs
    }

    function Us(ss) {
      let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ss !== Rs) {
        Rs = ss;
        for (const ss of [...bs]) ss(Rs);
        ds && Qs()
      }
    }

    function Ts(ss) {
      return bs.add(ss), () => {
        bs.delete(ss)
      }
    }

    function ys() {
      (0, Xs.j)(Ys.u.Menu, (0, Gs.u)() ? 0 : Ys.u.Menu)
    }

    function Zs() {
      ps = !1, us = 0, ys(), Qs()
    }

    function Cs(ss) {
      return Ss.add(ss), () => {
        Ss.delete(ss)
      }
    }

    function As(ss) {
      Ks = !1, ss !== Ns && (Ns = ss, Ls = !1, clearTimeout(qs), ws = !Ns && es, Ns ? (Os = !1, ps = !1, us = 0) : vs() && !es && (ps = !0), es = !1, Ns && !vs() && ts(), Ds(), ws && Qs())
    }

    function zs(ss) {
      ss !== Os && (Os = ss, ss || Qs())
    }

    function as() {
      Ks = !1, Ls || !0 !== (0, Es.h)() || (Ls = !0, clearTimeout(qs), qs = setTimeout(os, Vs))
    }

    function ls() {
      return (!Ks || performance.now() - is > Fs) && (Ks = (0, rs.G)().lockPointer(), is = performance.now()), Ks
    }

    function os() {
      ms() && Is() && ls()
    }

    function ms() {
      return vs() && !Ns && !Os && !(0, fs.j)()
    }

    function Is() {
      return ws && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, Es.e)()
    }

    function Qs() {
      vs() ? ms() && !ps && Is() && ls() : Ns && !es && ts()
    }

    function ks() {
      ps ? (0, Es.f)() ? Ms() : us = gs : Qs()
    }

    function Ps() {
      us > 0 && 0 === --us && Ms()
    }

    function ns() {
      us = 0
    }

    function Ms() {
      ms() && !0 === (0, Es.h)() && ls()
    }

    function ts() {
      es = !0, (0, rs.G)().unlockPointer()
    }

    function hs() {
      Ks = !1, ws = !1, Ls = !1, clearTimeout(qs), Os = !1, ps = !1, us = 0, es = !1;
      const ss = Ns;
      Ns = !1, ss && Ds()
    }

    function Ds() {
      for (const ss of [...Ss]) ss(Ns);
      Bs.k.EE("pointerLockUpdate", Ns)
    }
  },
  44477: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ks,
      f: () => Xs,
      g: () => Ns,
      h: () => Es,
      i: () => Ys,
      k: () => qs,
      o: () => rs
    });
    let fs = null,
      Bs = null,
      Gs = null;

    function Ys(ss) {
      fs = ss
    }

    function Xs() {
      return fs
    }

    function rs(ss) {
      Bs = ss
    }

    function Es() {
      return Bs
    }

    function qs(ss) {
      Gs = ss
    }

    function Ns() {
      return Gs
    }

    function Ks() {
      var ss, ds;
      return !0 === (null === (ss = Bs) || void 0 === ss || null === (ds = ss.currentViewer) || void 0 === ds ? void 0 : ds.inPlayback)
    }
  },
  44611: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      attachPlayGameSources: () => Dx,
      playGameSources: () => hx
    });
    var fs = xs(2367),
      Bs = xs(44477),
      Gs = xs(6592),
      Ys = xs(39226),
      Xs = xs(44588),
      rs = xs(43134),
      Es = xs(19),
      qs = xs(6612),
      Ns = xs(6603),
      Ks = xs(44383),
      ws = xs(44406),
      Ls = xs(44615),
      Vs = xs(44394);
    (0, Vs.m)(qs.dc.Chat, (ss => {
      if (ss.payloadKind !== Ns.pc.Msgpack) return;
      const ds = function(ss) {
        if (null === ss || "object" !== typeof ss || !("content" in ss)) return null;
        const {
          chatMsgId: ds,
          worldCodeLineId: xs,
          content: fs,
          chatterEId: Bs,
          chatterObjectsToReplay: Gs
        } = ss;
        return {
          serverChatMsgId: null !== ds && void 0 !== ds ? ds : void 0,
          worldCodeLineId: null !== xs && void 0 !== xs ? xs : void 0,
          content: fs,
          chatterEId: void 0 === Bs || null === Bs ? void 0 : String(Bs),
          chatterObjectsToReplay: Gs
        }
      }((0, Ks.c)(ss.payload));
      null !== ds && Es.k.EE("chat", ds, !0)
    })), (0, Vs.m)(qs.dc.ChatRemoved, (ss => {
      if (ss.payloadKind === Ns.pc.Msgpack) {
        const {
          chatMsgId: ds
        } = (0, Ks.c)(ss.payload);
        Es.k.EE("chatRemoved", ds, !0)
      }
    }));
    const Fs = {
        chatReceived: (0, rs.k)((function(ss) {
          var ds, xs, fs;
          return {
            id: ss,
            name: null !== (ds = Ls.d.getName(ss)) && void 0 !== ds ? ds : null,
            local: (0, ws.e)() === ss,
            profileEffect: null !== (xs = null === (fs = (0, Ls.h)(ss)) || void 0 === fs ? void 0 : fs.profileEffect) && void 0 !== xs ? xs : null
          }
        })),
        chatRemoved: rs.l
      },
      is = {
        sendChatMessage(ss) {
          var ds, xs;
          let {
            XX: fs,
            channelName: Bs
          } = ss;
          return null !== (ds = null === (xs = (0, Ys.g)()) || void 0 === xs ? void 0 : xs.clientApi.sendChat(fs, Bs)) && void 0 !== ds && ds
        }
      };
    var Os = xs(856),
      ps = xs(2396),
      us = xs(44340),
      gs = xs(43129);
    const es = [0, 0, 0],
      Rs = {
        codeBlockClickable(ss) {
          var ds;
          const xs = (0, Ys.g)();
          if (null === xs || void 0 === xs || !xs.isSessionLive) return !1;
          const fs = xs.api;
          if (0 !== (us.s.playerFlags(fs.apiView, 0) & us.Cd.Crouching)) return !1;
          const Bs = fs.queries.directorEntity(fs.localId) >= us.tb.BYTES ? fs.memoryData(fs.scratch(), us.tb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === Bs) return !1;
          for (let Gs = 0; Gs < 3; Gs++) es[Gs] = us.tb.feet(Bs, 0, Gs);
          return es[1] += us.tb.eyeHeight(Bs, 0), (0, gs.d)(es, ss, null !== (ds = ps.c.get("blockReach")) && void 0 !== ds ? ds : Os.e.RV)
        }
      },
      Ss = {
        clickCodeBlock(ss) {
          var ds;
          null === (ds = (0, Ys.g)()) || void 0 === ds || ds.clickCodeBlock(ss)
        }
      };
    var bs = xs(44357),
      Ws = xs(44617),
      cs = xs(755),
      Hs = xs(42364),
      vs = xs(6583),
      Us = xs(44367),
      Ts = xs(44353),
      ys = xs(44376);

    function Zs(ss) {
      if (null === ss) return null;
      const ds = [];
      for (const xs of ss) {
        const ss = Object.keys(xs)[0];
        if ("zf" === ss) {
          const {
            str: ss,
            style: fs,
            clickableUrl: Bs
          } = xs.zf, Gs = Object.keys(ss)[0], Ys = ss[Gs];
          "string" !== Gs && "styledEntityName" !== Gs && "styledTranslatedText" !== Gs || ds.push({
            str: Ys,
            style: fs,
            clickableUrl: Bs
          })
        } else ds.push(xs[ss])
      }
      return ds
    }
    const Cs = {
      screenPos(ss) {
        var ds, xs;
        return null !== (ds = null === (xs = (0, Ys.g)()) || void 0 === xs ? void 0 : xs.renderFrame.projectWorldPosToScreenPos(ss)) && void 0 !== ds ? ds : {
          x: 0,
          y: 0
        }
      }
    };
    let As = !1;

    function zs() {
      As || (As = !0, (0, Vs.m)(qs.dc.ProgressBarUpdate, (ss => {
        const ds = (0, ys.g)(ss);
        (0, ys.d)(ds) && Es.k.EE("progressBarUpdate", ds, !0)
      })), (0, Vs.m)(Us.s, (ss => {
        const ds = (0, ys.f)(Us.s, ss);
        ds && Es.k.EE("middleScreenBarInitiate", {
          duration: ds.Md,
          hd: ds.hd,
          horizBarRemOffset: ds.Dd
        }, !0)
      })), (0, Vs.m)(qs.dc.RemoveMiddleScreenBar, (() => {
        Es.k.EE("middleScreenBarRemove")
      })), (0, Vs.m)(Us.$, (ss => {
        const ds = (0, ys.f)(Us.$, ss);
        if (ds) {
          var xs;
          const ss = ds.ds ? null === (xs = (0, Ys.g)()) || void 0 === xs ? void 0 : xs.renderFrame.projectDirectionToScreenPos(ds.ds) : void 0;
          Es.k.EE("sendHitmarker", {
            ss: ds.ss,
            screenPos: ss
          }, !0)
        }
      })), (0, Vs.m)(Us.fb, (ss => {
        const ds = (0, ys.f)(Us.fb, ss);
        if (ds) {
          const {
            id: ss,
            position: xs,
            style: fs,
            XB: Bs,
            EB: Gs
          } = ds;
          Es.k.EE("setDirectionArrow", {
            id: ss,
            position: xs,
            style: fs,
            text: Zs(Bs),
            EB: Gs
          }, !0)
        }
      })), (0, Vs.m)(Us.e, (ss => {
        const ds = (0, ys.f)(Us.e, ss);
        ds && Es.k.EE("clearDirectionArrow", {
          id: ds.id
        }, !0)
      })), (0, Vs.m)(Us.m, (ss => {
        const ds = (0, ys.f)(Us.m, ss);
        ds && Es.k.EE("flyingMiddleMessage", {
          content: Zs(ds.dB),
          xB: ds.xB,
          fB: ds.fB
        }, !0)
      })), (0, Vs.m)(qs.dc.WorldVariation, (ss => {
        const ds = (0, ys.g)(ss);
        if ("string" === typeof ds) {
          const ss = ds === cs.i ? null : {
            message: `Currently loaded as variation: ${ds}`,
            type: "Warning"
          };
          Es.k.EE("showPermanentBottomMessage", ss, !0)
        }
      })), (0, Vs.m)(Us.F, (ss => {
        const ds = (0, ys.f)(Us.F, ss);
        ds && function(ss, ds) {
          const {
            type: xs,
            params: fs
          } = (0, Hs.c)(ds), Bs = {
            ...fs
          };
          for (const Gs of Hs.b) Bs[Gs] && (Bs[Gs] = Zs(Bs[Gs]));
          vs.d.queueQTE(ss, xs, Bs).getResult().then((ds => {
            var xs;
            "boolean" === typeof ds && (null === (xs = (0, Ys.g)()) || void 0 === xs || xs.send(Ts.d.QteResponse, {
              qteId: ss,
              qteResponse: ds
            }))
          }))
        }(ds.id, ds.Hf)
      })), (0, Vs.m)(Us.T, (ss => {
        const ds = (0, ys.f)(Us.T, ss);
        "number" === typeof ds && vs.d.cancelQTE(ds)
      })), (0, Vs.g)((() => {
        vs.d.reset()
      })), (0, Vs.k)((() => {
        vs.d.reset()
      })), (0, Vs.m)(qs.dc.EditItemCraftingRecipes, (ss => {
        const ds = (0, ys.g)(ss);
        (0, ys.d)(ds) && Es.k.EE("craftingRecipesEdited", {
          itemName: ds.craftingRecipeItemName,
          recipesForItem: ds.recipesForItem
        })
      })), (0, Vs.m)(Us.P, (ss => {
        const ds = (0, ys.f)(Us.P, ss);
        ds && Es.k.EE("craftingRecipesEdited", {
          itemName: ds.Zs,
          recipesForItem: []
        })
      })))
    }
    var as = xs(16);
    const ls = [{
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

    function os(ss) {
      return us.s.playerFlags(ss.api.apiView, 0)
    }
    const ms = {
        freeCamera: (0, ws.d)((ss => () => {
          const ds = ss.isSessionLive && 0 !== (os(ss) & us.Cd.FreeCamMoves),
            xs = ss.freeCameraAllowed() && null === as.c.get("scriptedCameraFacing");
          return ls[(xs ? 2 : 0) + (ds ? 1 : 0)]
        }), ls[0], (ss => (0, Gs.t)(ss)))
      },
      Is = {
        setFreeCameraMovesFly: ss => {
          var ds;
          null === (ds = (0, Ys.g)()) || void 0 === ds || ds.setFreeCameraMovesFly(ss)
        }
      },
      Qs = {
        freeCameraPos: () => {
          const ss = (0, Ys.g)();
          return null !== ss && void 0 !== ss && ss.isSessionLive && ss.renderFrame.hasView && 0 !== (os(ss) & us.Cd.FreeCam) ? ss.renderFrame.cameraPosition : null
        }
      };
    var ks = xs(42514);
    let Ps = !1,
      ns = !1;

    function Ms() {
      const ss = (0, Ys.g)();
      if (null === ss || void 0 === ss || !ss.isSessionLive) return void(Ps = !1);
      const ds = 0 !== (us.s.playerFlags(ss.api.apiView, 0) & us.Cd.FreeCam);
      ds !== Ps && (Ps = ds, (0, ks.e)(ds))
    }
    var ts = xs(456),
      hs = xs(40190),
      Ds = xs(2407);
    var sj = xs(41637),
      jj = xs(44622),
      dj = xs(44397);
    const xj = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let fj = "off";

    function Jj(ss) {
      var ds;
      return null === ss ? null : {
        label: null !== (ds = (0, jj.e)(ss, "interactionPrompt")) && void 0 !== ds ? ds : null
      }
    }
    const Bj = new Map([
      [us.mc.Open, {
        label: rs.h.open
      }],
      [us.mc.Close, {
        label: rs.h.close
      }],
      [us.mc.Milk, {
        label: rs.h.milk
      }],
      [us.mc.Shear, {
        label: rs.h.shear
      }],
      [us.mc.Tame, {
        label: rs.h.tame
      }],
      [us.mc.Feed, {
        label: rs.h.feed
      }],
      [us.mc.Ride, {
        label: rs.h.ride
      }]
    ]);
    class Gj {
      constructor() {
        this.target = xj, this.Yr = us._c, this.optionName = null, this.pickaxe = new rs.e
      }
      read(ss) {
        var ds;
        const xs = us.s.targetBlockId(ss.api.apiView, 0);
        xs !== this.Yr && (this.Yr = xs, this.optionName = xs === us._c ? null : `${ss.tables.getMetaInfo(xs).rootName}CrosshairText`);
        const fs = null === this.optionName ? null : null !== (ds = ss.tables.getClientOption(this.optionName)) && void 0 !== ds ? ds : null;
        this.pickaxe.update(function(ss, ds) {
          var xs, fs, Bs;
          if (0 === (us.s.playerFlags(ss.api.apiView, 0) & us.Cd.Breaking) || ds === us._c || 0 === ds) return null;
          const {
            tables: Gs
          } = ss;
          if (!0 === Gs.getClientOption("creative")) return null;
          const Ys = Gs.nameOfId(ds),
            Xs = null === (xs = ss.items.er()) || void 0 === xs ? void 0 : xs.name,
            rs = null !== (fs = Gs.getItemStat(Ys, "harvestLevel")) && void 0 !== fs ? fs : 0;
          return (0, ts.hd)({
            blockHarvestType: Gs.getDefaultItemStat(Ys, "harvestType"),
            blockHarvestLevel: Gs.getDefaultItemStat(Ys, "harvestLevel"),
            harvestLevel: rs,
            heldToolType: void 0 === Xs ? void 0 : Gs.getDefaultItemStat(Xs, "harvests"),
            heldToolLevel: void 0 === Xs ? void 0 : Gs.getDefaultItemStat(Xs, "level")
          }) && null !== (Bs = hs.p[rs]) && void 0 !== Bs ? Bs : null
        }(ss, xs)), ss.watchPromptPick(fj);
        const Bs = "touch" === fj ? function(ss) {
          var ds;
          const xs = ss.interactLabel;
          return xs === us.mc.Entity ? Jj(ss.promptEntity) : xs === us.mc.TameWith ? {
            label: (0, rs.s)(ss.tables.nameOfId(ss.interactIcon))
          } : null !== (ds = Bj.get(xs)) && void 0 !== ds ? ds : null
        }(ss) : Jj(ss.promptEntity);
        return this.target = (0, Ds.v)(this.target, {
          interactPrompt: Bs,
          blockText: fs,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let Yj = null;
    const Xj = {
        current: () => {
          var ss, ds;
          return null !== (ss = null === (ds = Yj) || void 0 === ds ? void 0 : ds.target) && void 0 !== ss ? ss : xj
        },
        watch: ss => {
          const ds = new Gj;
          Yj = ds;
          const xs = (0, ws.i)((xs => {
            let fs = ds.read(xs);
            ss(fs);
            const Bs = (0, Gs.u)((() => {
              const Bs = ds.read(xs);
              Bs !== fs && (fs = Bs, ss(Bs))
            }));
            return () => {
              Bs(), xs.watchPromptPick("off")
            }
          }));
          return () => {
            xs(), Yj === ds && (Yj = null)
          }
        }
      },
      rj = new sj.f(sj.e);
    const Ej = {
        health: rs.n,
        aura: rs.j,
        hotbar: dj.b.states.hotbar,
        heldItemAim: dj.b.states.heldItemAim,
        crouching: (0, ws.d)((ss => function(ss) {
          const ds = () => 0 !== (us.s.playerFlags(ss.apiView, 0) & us.Cd.Crouching);
          return {
            current: ds,
            watch(ss) {
              let xs = ds();
              return (0, Gs.t)((() => {
                const fs = ds();
                fs !== xs && (xs = fs, ss(fs))
              }))
            }
          }
        }(ss.api).current), !1, (ss => (0, Gs.t)(ss))),
        flight: (0, ws.d)((ss => () => function(ss) {
          const ds = us.s.playerFlags(ss.apiView, 0);
          return (0, rs.m)(0 !== (ds & us.Cd.CanFly), 0 !== (ds & us.Cd.Flying))
        }(ss.api)), (0, rs.m)(!1, !1), (ss => (0, Gs.t)(ss))),
        gliderBoostFuel: (0, ws.d)((ss => () => us.s.gliderBoostFuel(ss.api.apiView, 0)), 0, (ss => (0, Gs.t)(ss))),
        crosshairTarget: Xj
      },
      qj = {
        hotbarSlotRequested: dj.b.events.hotbarSlotRequested,
        hotbarScrolled: dj.b.events.hotbarScrolled,
        numberKeyPressed: dj.b.events.numberKeyPressed,
        shotDamageToShow: (0, rs.r)((ss => !0 === (0, jj.e)(ss, "showDamageAmounts")))
      },
      Nj = {
        selectHotbarSlot: dj.b.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: ss => {
          fj = ss
        }
      },
      Kj = {
        momentumFrac: function() {
          var ss, ds, xs;
          const fs = (0, Ys.g)(),
            Bs = null === fs || void 0 === fs || null === (ss = fs.items.er()) || void 0 === ss || null === (ds = ss.attributes) || void 0 === ds || null === (xs = ds.customAttributes) || void 0 === xs ? void 0 : xs.enchantments;
          if (null === fs || null === Bs || void 0 === Bs || !Bs.Momentum) return rj.reset(), 0;
          const Gs = fs.api.apiView,
            Xs = 0 !== (us.s.playerFlags(Gs, 0) & us.Cd.Breaking);
          return rj.read(performance.now(), Xs, us.s.momentumFrac(Gs, 0))
        }
      };
    var wj = xs(44345);
    const Lj = {
      lobbyManage(ss) {
        var ds;
        null === (ds = (0, Ys.g)()) || void 0 === ds || ds.send(Ts.d.LobbyManage, ss)
      }
    };
    var Vj = xs(776),
      Fj = xs(39662),
      ij = xs(10860),
      Oj = xs(1956),
      pj = xs(3820),
      uj = xs(6620);
    let gj = !1;

    function ej(ss) {
      gj = ss
    }

    function Rj() {
      "inGame" !== as.c.get("gameState") || (0, Oj.w)() || Es.k.EE("ctrlCrouchWithoutFullscreen")
    }
    let Sj = !1;
    const bj = {
        OpenEmoteWheel: () => {
          ej(!0), Sj = !0, queueMicrotask((() => {
            Sj && (Sj = !1, Es.k.EE("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          Es.k.EE("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, Fj.b)() || Es.k.EE("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, Fj.b)() || Es.k.EE("XKeyPressed")
        },
        CtrlCrouch: Rj,
        "primary-fire": () => {
          Es.k.EE("mouseState", {
            lB: Vj.d.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          Es.k.EE("mouseState", {
            lB: Vj.d.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          Es.k.EE("mouseState", {
            lB: Vj.d.TouchDownLong,
            isDown: !0
          })
        }
      },
      Wj = {
        OpenEmoteWheel: () => {
          ej(!1), Sj ? (Sj = !1, (0, ij.d)() || Es.k.EE("requestEmoteWheelHoldOpen")) : Es.k.EE("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: Rj,
        "primary-fire": () => {
          Es.k.EE("mouseState", {
            lB: Vj.d.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          Es.k.EE("mouseState", {
            lB: Vj.d.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          Es.k.EE("mouseState", {
            lB: Vj.d.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let cj = !1;

    function Hj() {
      cj || (cj = !0, (0, uj.g)((ss => {
        if ((0, Bs.d)()) return;
        const ds = (0, uj.d)(ss) ? "primary-fire" : ss.action;
        var xs;
        if (ss.down) {
          if (0 === (ss.flags & pj.b.Synthetic)) {
            var fs;
            null === (fs = bj[ds]) || void 0 === fs || fs.call(bj)
          }
        } else null === (xs = Wj[ds]) || void 0 === xs || xs.call(Wj)
      })))
    }
    var vj = xs(447),
      Uj = xs(117),
      Tj = xs(3878),
      yj = xs(31),
      Zj = xs(44494),
      Cj = xs(1621),
      Aj = xs(3840);
    let zj = !1;
    const aj = {
      sendCodeCollab(ss) {
        var ds;
        null === (ds = (0, Ys.g)()) || void 0 === ds || ds.send(Ts.d.CodeCollab, (0, Ts.r)(ss), (0, Aj.c)(ss))
      }
    };
    var lj = xs(42425),
      oj = xs(10790);
    let mj = null,
      Ij = !1,
      Qj = null;

    function kj() {
      return "inGame" === as.c.get("gameState") && !(0, Fj.b)()
    }
    const Pj = {
        OpenInventory: ss => {
          (0, Oj.U)(ss, "inventory", (0, wj.l)())
        },
        OpenShop: ss => {
          mj && kj() && (0, Oj.T)(ss, vj.u.SHOP, !mj.shopIsEmpty(ps.c.get("shopInfo")))
        },
        OpenLobbyLeaderboard: ss => {
          var ds, xs;
          kj() && (0, Oj.W)(ss, (0, lj.d)({
            lobbyLeaderboardInfo: ps.c.get("lobbyLeaderboardInfo"),
            lobbyManage: ps.c.get("lobbyManage")
          }), null !== (ds = null === (xs = mj) || void 0 === xs ? void 0 : xs.getClientGameLeaderboardKey()) && void 0 !== ds ? ds : null)
        },
        OpenTasksAndLeaderboard: ss => {
          var ds;
          const xs = null === (ds = mj) || void 0 === ds ? void 0 : ds.getClientGameMapKey();
          xs ? (0, Oj.Z)(ss, !0, xs) : (0, Oj.U)(ss, "retentionFeatures", !(!ps.c.get("_tasks") && !ps.c.get("_availableLeaderboards")))
        },
        OpenInviteLink: Tj.f,
        OpenCodeEditor: ss => {
          kj() && function(ss) {
            const ds = (0, Ys.g)(),
              xs = null !== ds && void 0 !== ds && ds.isSessionLive ? ds.api : null,
              fs = xs ? xs.JR(xs.localId) : null;
            (0, Oj.Z)(ss, null !== fs && (0, Aj.b)((0, Cj.d)()), (() => {
              (0, Aj.g)(fs, "key")
            }))
          }(ss)
        },
        HideUi: () => {
          Es.k.EE("showUi", !1)
        }
      },
      nj = {
        HideUi: () => {
          Es.k.EE("showUi", !0)
        }
      };

    function Mj() {
      Ij || (Ij = !0, xs.e(183).then((() => xs(67149))).then((ss => {
        mj = ss
      }), (ss => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", ss)
      })), (0, Zj.v)((ss => {
        ss || !(0, Zj.i)() || (0, Uj.isMobile)() || !yj.i.getItem("disableFullscreen") || (0, Oj.s)() || as.c.set({
          openEverythingMenuName: vj.u.SETTINGS
        })
      })), (0, uj.g)((ss => {
        let {
          action: ds,
          down: xs,
          press: fs
        } = ss;
        var Gs, Ys;
        (0, Bs.d)() || (xs ? null === (Gs = Pj[ds]) || void 0 === Gs || Gs.call(Pj, function(ss) {
          var ds;
          if (0 === ss || (null === (ds = Qj) || void 0 === ds ? void 0 : ds.press) !== ss) {
            const ds = {
              press: ss,
              event: (0, oj.e)("inputAction")
            };
            Qj = ds, queueMicrotask((() => {
              Qj === ds && (Qj = null)
            }))
          }
          return Qj.event
        }(fs)) : null === (Ys = nj[ds]) || void 0 === Ys || Ys.call(nj))
      })))
    }
    var tj = xs(42362),
      hj = xs(42351),
      Dj = xs(42347);
    const sd = {
      completeTask(ss) {
        var ds;
        null === (ds = (0, Ys.g)()) || void 0 === ds || ds.send(Ts.d.CompleteTask, (0, Ts.v)(ss))
      },
      setServerCookie(ss) {
        var ds;
        let {
          key: xs,
          value: fs
        } = ss;
        null === (ds = (0, Ys.g)()) || void 0 === ds || ds.send(Ts.d.GeneralCookieSet, (0, Ts.B)({
          wr: xs,
          Lr: fs
        }))
      },
      achievementRequest(ss) {
        var ds;
        null === (ds = (0, Ys.g)()) || void 0 === ds || ds.send(Ts.d.AchievementRequest, (0, Ts.e)(JSON.stringify(ss)))
      },
      answerUiRequest(ss) {
        var ds;
        let {
          id: xs,
          GX: fs
        } = ss;
        null === (ds = (0, Ys.g)()) || void 0 === ds || ds.send(Ts.d.UiRequestResp, (0, Ts._)({
          mX: xs,
          IX: fs,
          QX: 5
        }))
      },
      chooseRewardedAd(ss) {
        var ds;
        let {
          id: xs,
          GX: fs
        } = ss;
        null === (ds = (0, Ys.g)()) || void 0 === ds || ds.send(Ts.d.UiRequestResponded, (0, Ts.X)({
          id: xs,
          GX: fs
        }))
      },
      requestLeaderboard(ss) {
        var ds;
        let {
          category: xs,
          timeframe: fs,
          seeTop: Bs
        } = ss;
        null === (ds = (0, Ys.g)()) || void 0 === ds || ds.send(Ts.d.LeaderboardRequest, {
          category: xs,
          timeframe: fs,
          seeTop: Bs
        })
      }
    };
    let jd = !1;
    const dd = Os.e.uV / 2,
      xd = [dd, -dd, -dd, -dd, dd, dd, -dd, dd],
      fd = [0, 0, 0];

    function Jd(ss, ds, xs) {
      for (let fs = 0; fs < ss.length; fs += 2)
        if (ss[fs] === ds && ss[fs + 1] === xs) return !0;
      return !1
    }
    const Bd = {
      blocksStandingOn: function() {
        const ss = (0, Ys.g)();
        if (null === ss) return [];
        const {
          api: ds,
          chunks: xs,
          tables: fs
        } = ss;
        if (!ds.readPosition(ds.localId, fd)) return [];
        const [Bs, Gs, Xs] = fd, rs = Math.ceil(Gs) - 1, Es = [], qs = [];
        for (let Ys = 0; Ys < xd.length; Ys += 2) {
          const ss = Bs + xd[Ys],
            ds = Xs + xd[Ys + 1];
          if (Number.isInteger(ss) || Number.isInteger(ds)) continue;
          const Gs = Math.floor(ss),
            Ns = Math.floor(ds);
          if (Jd(qs, Gs, Ns)) continue;
          const Ks = xs.Yr(Gs, rs, Ns);
          fs.isSolidBlockId(Ks) && (qs.push(Gs, Ns), Es.push(fs.nameOfId(Ks)))
        }
        return Es
      },
      dropAhead: function() {
        const ss = (0, Ys.g)();
        return null !== ss && 0 !== (us.s.playerFlags(ss.api.apiView, 0) & us.Cd.DropAhead)
      }
    };
    var Gd = xs(40116),
      Yd = xs(42404),
      Xd = xs(36859),
      rd = xs(1636),
      Ed = xs(44413);
    const qd = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      Nd = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function Kd() {
      const ss = new Set;
      return {
        add: ds => (ss.add(ds), () => {
          ss.delete(ds)
        }),
        fire() {
          for (const ds of ss) ds()
        }
      }
    }
    const wd = Object.freeze([]);

    function Ld(ss, ds) {
      let xs, {
        rereads: fs,
        followLocalId: Bs
      } = ds;
      const Ys = () => (xs = (0, Ds.v)(xs, ss()), xs);
      return {
        current: Ys,
        watch(ss) {
          const ds = (0, Ls.b)((ds => {
            fs(ds) && ss(Ys())
          }));
          if (!Bs) return ds;
          let xs = (0, ws.e)();
          const Xs = (0, Gs.u)((() => {
            const ds = (0, ws.e)();
            ds !== xs && (xs = ds, ss(Ys()))
          }));
          return () => {
            ds(), Xs()
          }
        }
      }
    }
    const Vd = {
        players: Ld((function() {
          const ss = Ls.d.ids(),
            ds = {};
          for (const Gs of ss) {
            var xs, fs, Bs;
            ds[Gs] = {
              name: null !== (xs = Ls.d.getName(Gs)) && void 0 !== xs ? xs : null,
              ranks: null !== (fs = Ls.d.getSetting(Gs, "ranks")) && void 0 !== fs ? fs : wd,
              cosmetics: null !== (Bs = (0, Ls.h)(Gs)) && void 0 !== Bs ? Bs : null
            }
          }
          return {
            ids: ss,
            byId: ds,
            localId: (0, ws.e)()
          }
        }), {
          rereads: ss => "roster" !== ss.kind || ss.members || ss.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: Ld((function() {
          const ss = {};
          for (const Bs of Ls.d.ids()) {
            var ds, xs, fs;
            ss[Bs] = {
              colour: null !== (ds = Ls.d.getSetting(Bs, "colorInLobbyLeaderboard")) && void 0 !== ds ? ds : null,
              values: null !== (xs = Ls.d.getSetting(Bs, "lobbyLeaderboardValues")) && void 0 !== xs ? xs : null,
              tags: null !== (fs = Ls.d.getSetting(Bs, "lobbyLeaderboardTags")) && void 0 !== fs ? fs : null
            }
          }
          return ss
        }), {
          rereads: function(ss) {
            if ("roster" !== ss.kind) return "reset" === ss.kind;
            const {
              members: ds,
              settings: xs
            } = ss;
            return ds || xs.has("colorInLobbyLeaderboard") || xs.has("lobbyLeaderboardValues") || xs.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      Fd = {
        cosmeticsUpdated: {
          watch: ss => (0, Ls.b)((ds => {
            if ("cosmetics" !== ds.kind) return;
            const xs = (0, ws.e)();
            ss(ds.updates.map((ss => {
              let {
                Oj: ds,
                pj: fs,
                uj: Bs
              } = ss;
              return {
                local: ds === xs,
                pj: fs,
                uj: Bs
              }
            })))
          }))
        }
      };
    var Od = xs(4644),
      pd = xs(2102),
      ud = xs(1034),
      gd = xs(44543);
    let ed = !1,
      Rd = null;
    var Sd = xs(36710);
    const bd = {
      setShopOpen(ss) {
        var ds;
        null === (ds = (0, Ys.g)()) || void 0 === ds || ds.send(Ts.d.ShopMenuChanged, (0, Ts.Q)(ss))
      },
      buyShopItem(ss) {
        var ds;
        let {
          categoryKey: xs,
          itemKey: fs,
          userInput: Bs
        } = ss;
        null === (ds = (0, Ys.g)()) || void 0 === ds || ds.send(Ts.d.ItemBought, {
          categoryKey: xs,
          itemKey: fs,
          shopVersion: ps.c.get("_shopVersion"),
          userInput: Bs
        })
      },
      saveBedwarsQuickBuy(ss) {
        var ds;
        let {
          pins: xs
        } = ss;
        null === (ds = (0, Ys.g)()) || void 0 === ds || ds.clientApi.sendMessageToServer(Sd.e, {
          bedwarsQuickBuyPins: xs
        })
      }
    };
    let Wd = !1;
    var cd = xs(6629);
    const Hd = pj.u.LookFrozen | pj.u.ClicksSuppressed;

    function vd(ss, ds) {
      var xs;
      null !== (xs = (0, Ys.g)()) && void 0 !== xs && xs.send(ss, ds) || console.warn(`[bloxd-wasm-client] message ${ss} not sent: no live game or the core's command ring is full`)
    }(0, Vs.m)(Us.hb, (ss => {
      const ds = (0, ys.f)(Us.hb, ss);
      void 0 !== ds && Es.k.EE("setDiscordReportKey", ds)
    }));
    const Ud = {
      ignorePlayer(ss) {
        vd(Ts.d.IgnoreUser, (0, Ts.D)({
          yB: ss
        }))
      },
      reportPlayer(ss) {
        let {
          playerId: ds,
          chatMsgId: xs,
          contextChatMsgIds: fs,
          policy: Bs,
          details: Gs
        } = ss;
        vd(Ts.d.UserReport, (0, Ts.gb)({
          OX: ds,
          pX: xs,
          policy: Bs,
          EX: Gs,
          uX: fs
        }))
      },
      reportWorldCodeChat(ss) {
        let {
          chatMsgId: ds,
          policy: xs,
          details: fs
        } = ss;
        vd(Ts.d.UserReport, (0, Ts.gb)({
          OX: "",
          pX: ds,
          policy: xs,
          EX: fs,
          uX: []
        }))
      },
      requestDiscordReportKey(ss) {
        vd(Ts.d.ReqDiscordReportKey, (0, Ts.I)(ss))
      },
      reportLobbyOrGame(ss) {
        let {
          target: ds,
          policy: xs,
          details: fs
        } = ss;
        "customGame" === ds ? vd(Ts.d.CustomGameReport, (0, Ts.w)({
          policy: xs,
          EX: fs
        })) : vd(Ts.d.LobbyReport, (0, Ts.F)({
          policy: xs,
          EX: fs
        }))
      },
      updateMyCosmetic(ss) {
        vd(Ts.d.UpdateMyCosmetic, (0, Ts.eb)(ss))
      },
      holdEmoteWheel(ss) {
        !ss || gj ? (0, cd.j)(Hd, ss ? Hd : 0) : Es.k.EE("requestEmoteWheelHoldRelease")
      }
    };
    var Td = xs(44625),
      yd = xs(11351),
      Zd = xs(43146);
    const Cd = [0, 0, 0],
      Ad = [0, 0, 0],
      zd = [0, 0, 0],
      ld = {
        blockAtViewPoint(ss) {
          let {
            x: ds,
            y: xs
          } = ss;
          const fs = (0, Ys.g)();
          if (null === fs || void 0 === fs || !fs.renderFrame.hasView) return null;
          const {
            renderFrame: Bs,
            clientApi: Gs,
            api: Xs
          } = fs;
          let rs = 0;
          return (0, Zd.h)(((ss, ds, xs) => (rs = Gs.getBlockId(ss, ds, xs), 0 !== rs)), Bs.cameraPosition, (0, Zd.i)((ss => us.s.viewProj(Xs.apiView, 0, ss)), ds, xs, Cd), Zd.d, Ad, zd) ? {
            pos: [Ad[0], Ad[1], Ad[2]],
            normal: [zd[0], zd[1], zd[2]],
            name: (0, yd.d)(rs)
          } : null
        }
      },
      od = {
        setBlockHighlight(ss) {
          var ds;
          null === (ds = (0, Ys.g)()) || void 0 === ds || ds.setBlockHighlight(ss)
        }
      };
    var md = xs(2379),
      Id = xs(39564),
      Qd = xs(44532),
      kd = xs(44629),
      Pd = xs(2505),
      nd = xs(883);
    const Md = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      td = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * Md.fallbackRem,
        asked: new Set
      },
      hd = 2e3,
      Dd = 4;
    let sx = [],
      jx = !1,
      dx = !1,
      xx = !1;
    const fx = new Set,
      Jx = [];
    let Bx = 0,
      Gx = null;

    function Yx() {
      return jx && (0, Id.j)()
    }

    function Xx() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fs.gameBridge.latest("inventory");
      if (xx && !dx) {
        for (const xs of ss.player) {
          var ds;
          if (null !== xs) rx(null !== (ds = xs.icon) && void 0 !== ds ? ds : xs.name, Md)
        }
        for (const ss of [...us.K, ...sx]) rx(ss, td);
        qx()
      }
    }

    function rx(ss, ds) {
      ds.asked.has(ss) || fx.has(ss) || ("model" === fs.gameBridge.lookup("itemIcon", ss).kind ? (ds.asked.add(ss), Jx.push({
        name: ss,
        slot: ds
      })) : fx.add(ss))
    }

    function Ex(ss) {
      sx = ss, Xx()
    }

    function qx() {
      !xx || dx || null !== Gx || 0 === Jx.length || Bx >= Dd || (Gx = (0, nd.d)((() => {
        Gx = null;
        const ss = Jx.shift();
        void 0 !== ss && xx && (Bx++, async function(ss, ds) {
          var xs, Bs;
          if (await (0, Id.q)(), !xx) return void ds.asked.delete(ss);
          if (!(0, Id.j)()) return void(dx = !0);
          const Gs = window.devicePixelRatio,
            Ys = null !== (xs = null === (Bs = document.querySelector(ds.icon)) || void 0 === Bs ? void 0 : Bs.getBoundingClientRect().width) && void 0 !== xs ? xs : 0,
            Xs = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            rs = Math.round((Ys > 0 ? Ys : ds.fallbackRem * Xs) * Gs);
          try {
            await fs.gameBridge.query("blockIcon", {
              name: ss,
              size: rs,
              lineWidth: (0, Pd.b)(Gs)
            }) || ds.asked.delete(ss)
          } catch {
            ds.asked.delete(ss)
          }
        }(ss.name, ss.slot).finally((() => {
          Bx--, qx()
        })), qx())
      }), {
        timeoutMs: hd
      }))
    }
    var Nx = xs(5900),
      Kx = xs(5869),
      wx = xs(44633),
      Lx = xs(5161),
      Vx = xs(5169);
    let Fx = null,
      ix = null;

    function Ox(ss) {
      const ds = ss.startsWith(Vx.i),
        [xs, fs = xs, Bs = xs] = (ds ? ss.slice(Vx.i.length) : ss).split(Vx.g);
      return {
        top: xs,
        left: fs,
        right: Bs,
        half: ds
      }
    }

    function px(ss) {
      const ds = null === Fx ? void 0 : (0, Lx.b)(ss),
        xs = void 0 === ds ? 0 : Fx.codes[ds];
      return 0 === xs ? void 0 : Fx.pool[xs - 1]
    }
    var ux = xs(5154),
      gx = xs(5857),
      ex = xs(5892),
      Rx = xs(39062),
      Sx = xs(39085);
    const bx = "item:";
    let Wx = null,
      cx = null,
      Hx = null,
      vx = null,
      Ux = !1,
      Tx = !1;

    function yx() {
      return Tx || (Tx = !0, (0, ex.p)().then((ss => {
        ss && (0, md.b)()
      }))), Hx ??= Promise.all([(0, ux.e)(), (ix ??= xs.e(1).then((() => xs(67163))).then((ss => {
        let {
          BLOCK_FACE_RUNS: ds,
          BLOCK_FACES: xs,
          MAX_FACE_ITEM_ID: fs
        } = ss;
        Fx = {
          codes: (0, Vx.x)(ds, fs + 1),
          pool: xs.split(Vx.r).map(Ox)
        }
      }), (ss => {
        throw ix = null, ss
      })), ix), (0, Sx.i)(), xs.e(242).then((() => xs(36692)))]).then((ss => {
        let [, , ds, xs] = ss;
        ds.followBundledTextures(), Wx = ds, cx = xs, (0, md.b)()
      }), (ss => {
        Hx = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", ss)
      })), Hx
    }

    function Zx(ss) {
      var ds, xs;
      return null !== (ds = null === (xs = (0, Rx.g)()) || void 0 === xs ? void 0 : xs.textureUrl(ss)) && void 0 !== ds ? ds : Wx.itemSpriteUrl(ss)
    }

    function Cx(ss) {
      var ds, xs;
      return null !== (ds = null === (xs = (0, Rx.g)()) || void 0 === xs ? void 0 : xs.textureUrl(ss)) && void 0 !== ds ? ds : Wx.blockTextureUrl(ss)
    }

    function Ax(ss) {
      var ds;
      return null !== (ds = (0, ux.b)(ss)) && void 0 !== ds ? ds : ss
    }

    function zx(ss, ds) {
      var xs, fs, Bs;
      return null !== (xs = null !== (fs = null !== (Bs = Cx(ss)) && void 0 !== Bs ? Bs : null === ds || void 0 === ds ? void 0 : ds.rotated[ss]) && void 0 !== fs ? fs : null === ds || void 0 === ds ? void 0 : ds.animated[ss]) && void 0 !== xs ? xs : Wx.notFoundUrl()
    }

    function ax(ss) {
      return void 0 !== (0, Lx.b)(ss) ? ss : /^[1-9][0-9]*$/.test(ss) ? (0, Lx.e)(Number(ss)) : void 0
    }

    function lx(ss) {
      var ds;
      if (ss.startsWith(bx)) {
        var xs;
        const ds = (0, ux.b)(ss.slice(5));
        return null !== (xs = void 0 === ds ? null : Zx(ds)) && void 0 !== xs ? xs : Wx.notFoundUrl()
      }
      return null !== (ds = Wx.particleUrl(ss)) && void 0 !== ds ? ds : Wx.notFoundUrl()
    }

    function ox(ss, ds) {
      return "StairsBlock" === ss ? ss : ds ? "SlabBlock" : "CubeBlock"
    }
    const mx = {
        async blockIcon(ss) {
          var ds;
          let {
            name: fs,
            size: Bs,
            lineWidth: Gs
          } = ss;
          await yx();
          const Ys = null !== (ds = ax(fs)) && void 0 !== ds ? ds : fs,
            Xs = (0, ex.h)(Ys, Bs, Gs);
          if (null !== Xs) return Xs;
          const rs = px(Ys),
            Es = (0, Lx.b)(Ys),
            qs = void 0 === Es || null === cx ? void 0 : cx.itemTypeNameOf(Es);
          if (null === Wx || void 0 === rs) return "";
          const Ns = [rs.top, rs.left, rs.right].some((ss => null === Cx(ss))),
            Ks = Ns ? await (vx ??= xs.e(259).then((() => xs(36915))).then((ss => (Ux && (Ux = !1, (0, md.b)()), {
              rotated: ss.rotatedBlockTextures,
              animated: ss.animatedBlockTextures
            })), (ss => (vx = null, Ux = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", ss), null))), vx) : null;
          if (Ns && null === Ks) return "";
          const ws = {
              top: zx(rs.top, Ks),
              left: zx(rs.left, Ks),
              right: zx(rs.right, Ks),
              itemType: ox(qs, rs.half)
            },
            Ls = (0, Rx.f)(),
            Vs = 0 === Ls ? Ys : `${Ys}#${Ls}`;
          return (await (0, gx.b)()).drawBlockIconUrl(Vs, Bs, Gs, (() => ws))
        }
      },
      Ix = {
        itemIcon: function(ss) {
          var ds, xs, Bs, Gs;
          if (null === Wx) return yx(), fs.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ss);
          if ((0, Kx.i)(ss)) return {
            kind: "icon",
            url: null !== (xs = null !== (Bs = null === (Gs = (0, Rx.g)()) || void 0 === Gs ? void 0 : Gs.textureUrl(ss)) && void 0 !== Bs ? Bs : Wx.ingameIconUrl(ss)) && void 0 !== xs ? xs : Wx.notFoundUrl()
          };
          if (ss.startsWith(Kx.b)) return {
            kind: "icon",
            url: lx(ss.slice(Kx.b.length))
          };
          if (0 === (0, Lx.i)()) return (0, wx.d)(), fs.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ss);
          const Ys = null !== (ds = ax(ss)) && void 0 !== ds ? ds : ss,
            Xs = (0, Lx.b)(Ys),
            rs = void 0 === Xs ? void 0 : cx.itemTypeNameOf(Xs);
          if (void 0 !== px(Ys)) return {
            kind: "drawnBlock"
          };
          const Es = function(ss) {
            var ds;
            return null !== (ds = Zx(Ax(ss))) && void 0 !== ds ? ds : Wx.notFoundUrl()
          }(Ys);
          if ((0, ex.l)(Ys) && ! function(ss) {
              const ds = (0, Rx.g)();
              return null !== ds && (null !== ds.textureUrl(Ax(ss)) || (0, ex.e)(ss).some((ss => null !== ds.modelUrl(ss))))
            }(Ys)) return {
            kind: "model",
            url: Es,
            drawn: (0, ex.i)(Ys)
          };
          if ("Gun" === rs) return {
            kind: "gun",
            url: Es
          };
          if (void 0 !== Xs && "GrayscaleArmour" === cx.itemTypeOf(Xs) || Object.hasOwn(Nx.d, Ys)) {
            var qs;
            const ds = null !== (qs = (0, Nx.g)(ss)) && void 0 !== qs ? qs : (0, Nx.g)(Ys);
            if (ds) return {
              kind: "item",
              url: Es,
              tint: ds
            }
          }
          return {
            kind: "item",
            url: Es
          }
        },
        hasIcon: function(ss) {
          return void 0 !== ax(ss) || (0, Kx.i)(ss) || ss.startsWith(Kx.b)
        },
        isItemName: function(ss) {
          return void 0 !== ax(ss)
        }
      };

    function Qx() {
      (0, fs.installPageSources)({
        commands: {
          ...fs.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: Qd.m,
          prewarmCreativeIcons: Ex
        },
        queries: mx,
        lookups: {
          ...fs.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...Ix,
          lR: Qd.e,
          drawCallStats: kd.i,
          iconsDrawAhead: Yx
        }
      }), (0, md.b)(), yx(), (0, Uj.isWebKit)() || (0, Id.q)(), jx || (jx = !0, Es.k.subscribe("gameJoined", (() => {
        var ss;
        xx = !1, null === (ss = Gx) || void 0 === ss || ss(), Gx = null;
        for (const {
            name: ds,
            slot: xs
          }
          of Jx.splice(0)) xs.asked.delete(ds)
      })), Es.k.subscribe("gamePlayable", (() => {
        xx = !0, Xx()
      })), fs.gameBridge.subscribe("inventory", Xx), fs.gameBridge.subscribe("itemIconsVersion", (() => {
        fx.clear(), Xx()
      })))
    }
    var kx = xs(726),
      Px = xs(43153);

    function nx(ss) {
      if (null === ss || void 0 === ss || !ss.isCoreRunning) return null;
      const {
        api: ds,
        chunks: xs,
        items: fs,
        tables: Bs
      } = ss;
      return {
        playerFeet() {
          const ss = ds.JR(ds.localId);
          return null !== ss && void 0 !== ss && ss.every(Number.isFinite) ? ss : null
        },
        chunkBlocks: ss => xs.isLoaded(ss[0], ss[1], ss[2]) ? (ss, ds, fs) => xs.Yr(ss, ds, fs) : null,
        blockName: ss => Bs.nameOfId(ss),
        inventory: () => ({
          slots: fs.playerItems().map((ss => ss ? {
            name: ss.name,
            amount: ss.amount
          } : null)),
          heldSlot: fs.selectedSlot
        }),
        nearby() {
          const xs = [];
          for (let Bs = 0; Bs < ds.idStr.length; Bs++) {
            var fs;
            const Gs = ds.idStr[Bs],
              Ys = ds.serverIds[Bs],
              Xs = ds.kinds[Bs];
            if (null === Gs || ds.isLocal(Ys) || Xs >>> us.c !== us.o.Lifeform) continue;
            const rs = ds.JR(Ys),
              Es = kx.l[Xs & us.d];
            rs && void 0 !== Es && xs.push({
              kind: "Player" === Es ? "player" : Es,
              name: null !== (fs = ss.clientApi.getEntityName(Gs)) && void 0 !== fs ? fs : null,
              position: rs
            })
          }
          return xs
        },
        droppedItems() {
          let ss = 0;
          for (let xs = 0; xs < ds.idStr.length; xs++) null !== ds.idStr[xs] && ds.kinds[xs] >>> us.c === us.o.Item && ss++;
          return ss
        }
      }
    }
    const Mx = {
        worldCodeAiChunk: ss => Promise.resolve((0, Px.b)(nx((0, Ys.g)()), ss)),
        worldCodeAiGameState: () => Promise.resolve((0, Px.d)(nx((0, Ys.g)())))
      },
      tx = function(ss) {
        const ds = Kd(),
          fs = Kd(),
          Bs = new Set,
          Gs = new Set,
          Ys = () => {
            var ds, xs;
            return null !== (ds = null === (xs = ss.runtime()) || void 0 === xs ? void 0 : xs.currentViewer) && void 0 !== ds ? ds : null
          };
        let Xs = null,
          rs = null;
        const qs = (ss, ds) => ({
            current: ss,
            watch(xs) {
              let fs = ss();
              return ds.add((() => {
                const ds = ss();
                ds !== fs && (fs = ds, xs(ds))
              }))
            }
          }),
          Ks = ss => ({
            watch: ds => (ss.add(ds), () => {
              ss.delete(ds)
            })
          }),
          ws = ss => {
            const ds = Ys(),
              xs = null === ds || void 0 === ds ? void 0 : ds.view;
            ds && xs && ds.seek(Math.max(0, Math.min(xs.totalTicks - 1, xs.zE + ss * Ns.Ld)))
          },
          Ls = {
            replay: qs((() => {
              var ss;
              const ds = Ys(),
                xs = null !== (ss = null === ds || void 0 === ds ? void 0 : ds.view) && void 0 !== ss ? ss : null;
              return null === ds || null === xs || xs.state === Ns.xd.None ? (Xs = null, null) : (Xs = (0, Ds.v)(Xs, {
                id: ds.id,
                zE: xs.zE,
                totalTicks: xs.totalTicks,
                dV: Ns.Ld,
                playing: xs.state === Ns.xd.Playing,
                speed: xs.speed,
                cameraMode: xs.cameraMode,
                freecam: "freecam" === xs.cameraMode
              }), Xs)
            }), ds),
            replayEdits: qs((() => {
              var ss;
              const ds = Ys(),
                xs = null !== (ss = null === ds || void 0 === ds ? void 0 : ds.view) && void 0 !== ss ? ss : null;
              return null === ds || null === xs || xs.state === Ns.xd.None ? (rs = null, null) : (rs = (0, Ds.v)(rs, {
                cameraKeyframes: [...ds.keyframes],
                playbackMark: xs.mark,
                fileName: ds.fileName,
                unsavedChanges: ds.unsavedChanges,
                suggestSaveAs: ds.suggestSaveAs
              }), rs)
            }), ds),
            replayRecorder: qs((() => {
              var ds, xs;
              return null !== (ds = null === (xs = ss.runtime()) || void 0 === xs ? void 0 : xs.recorder.current) && void 0 !== ds ? ds : Ed.e.states.replayRecorder.current()
            }), fs),
            replayVideoExporting: {
              current: Yd.c,
              watch: ss => (0, Es.m)("replayViewer|videoExportChanged", (() => {
                ss((0, Yd.c)())
              }))
            }
          },
          Vs = {
            replayUiActionRequested: Ks(Gs),
            replayViewerRequested: Ks(Bs)
          },
          Fs = ss => {
            for (const ds of Bs) ds(ss)
          },
          is = () => {
            var fs;
            !0 === (null === (fs = Ys()) || void 0 === fs ? void 0 : fs.isOpen) && Promise.all([xs.e(123), xs.e(86)]).then((() => xs(67151))).then((xs => {
              let {
                startWasmReplayVideoExport: fs
              } = xs;
              return fs({
                viewer: Ys,
                canvas: () => {
                  var ds, xs;
                  return null !== (ds = null === (xs = ss.canvas) || void 0 === xs ? void 0 : xs.call(ss)) && void 0 !== ds ? ds : null
                },
                watchViewer: ds.add,
                requestViewer: Fs
              })
            }), (ss => {
              console.error("Couldn't load the video export", ss), rd.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((ss => {
              console.error("The video export failed", ss)
            }))
          },
          Os = {
            replayAction(ss) {
              if ((0, Yd.c)()) return;
              const ds = Ys();
              switch (ss) {
                case "replaySkipBack":
                  ws(-1);
                  break;
                case "replaySkipForward":
                  ws(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== ds && void 0 !== ds && ds.view && ds.setSpeed((0, Gd.g)(ds.view.speed, "replaySpeedUp" === ss ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === ds || void 0 === ds || ds.addKeyframe()
              }
            },
            setReplayPlaying(ss) {
              var ds, xs;
              (0, Yd.c)() || (ss ? null === (ds = Ys()) || void 0 === ds || ds.play() : null === (xs = Ys()) || void 0 === xs || xs.pause())
            },
            seekReplay(ss) {
              var ds;
              let {
                zE: xs,
                ignorePlaybackMark: fs
              } = ss;
              null === (ds = Ys()) || void 0 === ds || ds.seek(xs, null !== fs && void 0 !== fs && fs)
            },
            setReplayCameraMode(ss) {
              var ds;
              null === (ds = Ys()) || void 0 === ds || ds.setCameraMode(ss)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(ss) {
              var ds;
              null === (ds = Ys()) || void 0 === ds || ds.setKeyframe(ss)
            },
            moveReplayCameraKeyframe(ss) {
              var ds;
              let {
                from: xs,
                to: fs
              } = ss;
              null === (ds = Ys()) || void 0 === ds || ds.moveKeyframe(xs, fs)
            },
            deleteReplayCameraKeyframes(ss) {
              var ds;
              let {
                start: xs,
                end: fs
              } = ss;
              null === (ds = Ys()) || void 0 === ds || ds.deleteKeyframes(xs, fs)
            },
            setReplayPlaybackMark(ss) {
              var ds;
              null === (ds = Ys()) || void 0 === ds || ds.setMark(ss)
            },
            cropReplay(ss) {
              var ds, xs;
              let {
                start: fs,
                end: Bs
              } = ss;
              return !(0, Yd.c)() && (null !== (ds = null === (xs = Ys()) || void 0 === xs ? void 0 : xs.crop(fs, Bs)) && void 0 !== ds && ds)
            },
            holdReplayForShaderPackFailure(ss) {
              const ds = Ys();
              ds && (ds.holdForShaderPackFailure(), function(ss) {
                Promise.resolve().then((() => xs(4495))).then((ds => {
                  let {
                    shaderPackPage: xs
                  } = ds;
                  xs.block(ss)
                })).catch((ss => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", ss)
                }))
              }(ss))
            },
            exportReplayVideo() {
              is()
            },
            toggleRecording() {
              var ds;
              null === (ds = ss.runtime()) || void 0 === ds || ds.recorder.toggleRecording()
            },
            saveClip() {
              var ds;
              null === (ds = ss.runtime()) || void 0 === ds || ds.recorder.saveClip()
            },
            setRecorderPrefs(ds) {
              var xs;
              let {
                clipping: fs,
                clipSeconds: Bs
              } = ds;
              null === (xs = ss.runtime()) || void 0 === xs || xs.recorder.setPrefs(fs, Bs)
            },
            setReplayViewerOpen(ds) {
              var xs;
              (0, Fj.e)(ds) && (null === (xs = ss.runtime()) || void 0 === xs || xs.recorder.viewerShown(ds))
            },
            recordFlyingMiddleText(ds) {
              var xs;
              let {
                content: fs,
                xB: Bs,
                angle: Gs,
                fB: Ys
              } = ds;
              null === (xs = ss.runtime()) || void 0 === xs || xs.recorder.recordFlyingText(JSON.stringify(fs), Bs, Gs, Ys)
            },
            dragReplayCamera(ds) {
              var xs;
              let {
                dx: fs,
                dy: Bs
              } = ds;
              null === (xs = ss.freecam()) || void 0 === xs || xs.drag(fs, Bs)
            },
            moveReplayFreecam(ds) {
              var xs;
              null === (xs = ss.freecam()) || void 0 === xs || xs.move(ds)
            },
            holdReplayFreecamVertical(ds) {
              var xs;
              let {
                action: fs,
                er: Bs
              } = ds;
              null === (xs = ss.freecam()) || void 0 === xs || xs.holdVertical(fs, Bs)
            }
          },
          ps = ss => {
            var ds;
            const xs = Ys(),
              fs = null !== (ds = null === xs || void 0 === xs ? void 0 : xs.view) && void 0 !== ds ? ds : null;
            qd.has(ss) ? (ss => {
              for (const ds of Gs) ds(ss)
            })(ss) : Nd.has(ss) ? Os.replayAction(ss) : "replayPlayPause" === ss ? xs && fs && fs.state !== Ns.xd.None && Os.setReplayPlaying(fs.state !== Ns.xd.Playing) : "replayChangeCameraMode" === ss ? null === xs || void 0 === xs || xs.cycleCameraMode() : "replayExit" === ss ? !0 === (null === xs || void 0 === xs ? void 0 : xs.inPlayback) && (0, Cj.k)((0, Xd.e)()) : "replayExportVideo" === ss && is()
          };
        let us = !1;
        return {
          states: Ls,
          events: Vs,
          commands: Os,
          lookups: {
            replayCamera() {
              var ds, xs, fs;
              return !0 !== (null === (ds = Ys()) || void 0 === ds ? void 0 : ds.isOpen) ? null : null !== (xs = null === (fs = ss.cameraView) || void 0 === fs ? void 0 : fs.call(ss)) && void 0 !== xs ? xs : null
            },
            leaveGameReloadsPage() {
              var ss;
              return !0 === (null === (ss = Ys()) || void 0 === ss ? void 0 : ss.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var ss;
              const xs = !0 === (null === (ss = Ys()) || void 0 === ss ? void 0 : ss.inPlayback);
              xs !== us && (us = xs, Es.k.EE("connectedGameChanged")), ds.fire()
            },
            recorderChanged: fs.fire,
            keyDown: ss => {
              var ds;
              switch (ss) {
                case "recordGame":
                  return void Os.toggleRecording();
                case "recordClip":
                  return void((0, Fj.b)() || Os.saveClip())
              }(0, Yd.c)() || ("replayViewerOpen" !== ss ? ss.startsWith("replay") && ((0, Fj.b)() || !0 === (null === (ds = Ys()) || void 0 === ds ? void 0 : ds.inPlayback)) && ps(ss) : Fs("toggle"))
            }
          }
        }
      }({
        runtime: Bs.h,
        cameraView: () => {
          var ss;
          const ds = null === (ss = (0, Ys.g)()) || void 0 === ss ? void 0 : ss.renderFrame;
          if (!ds) return null;
          const [xs, fs, Bs] = ds.cameraPosition, [Gs, Xs, rs] = ds.cameraDirection;
          return {
            position: [xs, fs, Bs],
            direction: [Gs, Xs, rs]
          }
        },
        canvas: () => {
          var ss, ds, xs;
          return null !== (ss = null === (ds = (xs = (0, Gs.G)()).canvas) || void 0 === ds ? void 0 : ds.call(xs)) && void 0 !== ss ? ss : null
        },
        freecam: Bs.g
      }),
      hx = {
        states: {
          ...Ej,
          ...wj.i,
          ...tx.states,
          ...Vd,
          ...ms
        },
        events: {
          ...qj,
          ...Fs,
          ...wj.g,
          ...Ws.d,
          ...Td.i,
          ...tx.events,
          ...Fd,
          ...bs.e
        },
        commands: {
          ...Ss,
          ...Nj,
          ...is,
          ...wj.c,
          ...sd,
          ...Ud,
          ...bs.d,
          ...aj,
          ...tx.commands,
          ...bd,
          ...Is,
          ...od,
          ...Lj
        },
        queries: {
          ...wj.h,
          ...Mx
        },
        lookups: {
          ...Kj,
          ...Cs,
          ...Td.j,
          ...tx.lookups,
          ...Rs,
          ...Bd,
          ...ld,
          ...Qs
        }
      };

    function Dx() {
      (0, Xs.d)(Vs.o), (0, Bs.i)(tx.feed), (0, Ws.e)(), jd || (jd = !0, (0, Vs.m)(Us.g, (ss => {
        const ds = (0, ys.f)(Us.g, ss);
        "string" === typeof ds && Promise.resolve().then((() => xs(5498))).then((ss => {
          let {
            onCosmeticPackGranted: xs
          } = ss;
          xs(ds)
        }))
      })), (0, Vs.m)(Us.cb, (ss => {
        const ds = (0, ys.f)(Us.cb, ss);
        "number" === typeof ds && Es.k.EE("serverUpdating", Date.now() + ds, !0)
      })), (0, Vs.m)(Us.C, (ss => {
        const ds = (0, ys.f)(Us.C, ss);
        if ((0, ys.d)(ds)) {
          const {
            Ld: ss,
            Vd: xs
          } = ds;
          (0, hj.b)({
            Ld: "string" === typeof ss ? ss : null,
            Vd: "string" === typeof xs ? xs : null
          })
        }
      })), (0, Vs.m)(qs.dc.NewUiRequest, (ss => {
        const ds = (0, ys.g)(ss);
        (0, ys.d)(ds) && "number" === typeof ds.id && (0, ys.d)(ds.clientParameters) && (0, Dj.e)(ds.id, ds.clientParameters)
      })), (0, Vs.m)(Us.W, (ss => {
        const ds = (0, ys.f)(Us.W, ss);
        "number" === typeof ds && (0, Dj.g)(ds)
      })), (0, Vs.k)(Dj.b), (0, Vs.m)(qs.dc.UiRequestPopup, (ss => {
        const ds = (0, ys.g)(ss);
        if ((0, ys.d)(ds) && "number" === typeof ds.id && ("string" === typeof ds.text || (0, ys.d)(ds.text) && "string" === typeof ds.text.translationKey)) {
          const ss = ds.id;
          (0, Dj.j)(ss, ds.text, !0 === ds.destructive, (ds => {
            sd.answerUiRequest({
              id: ss,
              GX: ds
            })
          }))
        }
      })), (0, Vs.m)(qs.dc.TopRightHelper, (ss => {
        const ds = (0, ys.g)(ss);
        void 0 !== ds && Es.k.EE("TopRightHelper", ds, !0)
      })), (0, Vs.m)(qs.dc.TaskProgress, (ss => {
        const ds = (0, ys.g)(ss);
        (0, ys.d)(ds) && "string" === typeof ds.taskId && "number" === typeof ds.progress && (0, tj.c)({
          taskId: ds.taskId,
          progress: ds.progress
        })
      }))), Wd || (Wd = !0, (0, Vs.m)(Us.n, (ss => {
        const ds = (0, ys.f)(Us.n, ss);
        (0, ys.d)(ds) && Es.k.EE("showShopFromServer", {
          toggle: ds.Yf,
          Xf: ds.Xf
        }, !0)
      })), (0, Vs.m)(qs.dc.OverShopInfo, (ss => {
        const ds = (0, ys.g)(ss);
        (0, ys.d)(ds) && Es.k.EE("overShopInfo", ds.info, !0)
      })), (0, Vs.m)(qs.dc.ShowShopTutorial, (() => {
        Es.k.EE("showShopTutorial", null, !0)
      }))), ed || (ed = !0, (0, Vs.g)((() => {
        var ss;
        (0, Od.resetLeaveEvents)(), null === (ss = Rd) || void 0 === ss || ss(), Rd = (0, Vs.e)() ? (0, ud.onVisitSessionGameServerConnected)(Vs.e) : null, (0, Vs.e)() || Es.k.uF()
      })), (0, Vs.m)(qs.dc.SetCookie, (ss => {
        const ds = (0, ys.g)(ss),
          xs = (0, Cj.d)().gameNameWithVariation;
        (0, ys.d)(ds) && "string" === typeof ds.key && null !== xs && (0, pd.setCookie)(xs, ds.key, ds.value)
      })), (0, Vs.m)(qs.dc.LeaveValues, (ss => {
        const ds = (0, ys.g)(ss);
        if ((0, ys.d)(ds) && "string" === typeof ds.leaveEventType) {
          const {
            leaveEventType: ss,
            category: xs,
            subCategory: fs,
            value: Bs
          } = ds;
          (0, Od.updateLeaveValue)({
            leaveEventType: ss,
            category: xs,
            subCategory: fs,
            value: Bs
          })
        }
      })), (0, Vs.m)(qs.dc.CustomAnalyticsEvent, (ss => {
        const ds = (0, ys.g)(ss);
        if ((0, ys.d)(ds) && "string" === typeof ds.cat1) {
          const {
            cat1: ss,
            cat2: xs,
            cat3: fs,
            value: Bs
          } = ds;
          (0, Od.logCustomAnalyticsEvent)({
            cat1: ss,
            cat2: xs,
            cat3: fs,
            value: Bs
          })
        }
      })), (0, Vs.m)(qs.dc.ProgressionEvent, (ss => {
        const ds = (0, ys.g)(ss);
        if ((0, ys.d)(ds)) {
          const {
            type: ss,
            location1: xs,
            location2: fs,
            location3: Bs,
            score: Gs
          } = ds;
          (0, Od.logProgressionEvent)({
            type: ss,
            location1: xs,
            location2: fs,
            location3: Bs,
            score: Gs
          })
        }
      })), (0, Vs.m)(qs.dc.ResourceEvent, (ss => {
        const ds = (0, ys.g)(ss);
        if ((0, ys.d)(ds)) {
          const {
            type: ss,
            resourceType: xs,
            amount: fs,
            category: Bs,
            itemName: Gs
          } = ds;
          (0, Od.logResourceEvent)({
            type: ss,
            resourceType: xs,
            amount: fs,
            category: Bs,
            itemName: Gs
          })
        }
      })), (0, Vs.m)(qs.dc.LeaderboardResponse, (ss => {
        const ds = (0, ys.g)(ss);
        if ((0, ys.d)(ds)) {
          const {
            category: ss,
            timeframe: xs,
            data: fs
          } = ds;
          Es.k.EE("leaderboardResponse", {
            category: ss,
            timeframe: xs,
            data: fs
          })
        }
      })), (0, Vs.m)(Us.u, (ss => {
        const ds = (0, ys.f)(Us.u, ss);
        "string" === typeof ds && (0, gd.d)(ss.conn, ds)
      })), (0, Vs.m)(Us.x, (ss => {
        const ds = (0, ys.f)(Us.x, ss);
        "string" === typeof ds && console.error(`[logErrorToConsole]: ${ds}`)
      }))), zs(), (0, Td.e)(), zj || (zj = !0, (0, Vs.m)(Us.f, (ss => {
        const ds = (0, ys.f)(Us.f, ss);
        void 0 !== ds && (0, Aj.i)(ds)
      }))), Mj(), Hj(), ns || (ns = !0, (0, Gs.t)(Ms)), fs.gameBridge.attach(hx), Qx()
    }
  },
  39085: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ys,
      i: () => Xs
    });
    var fs = xs(39091);
    let Bs = null,
      Gs = null;

    function Ys() {
      return Bs ??= xs.e(81).then((() => xs(44936))).catch((ss => {
        throw Bs = null, ss
      })), Bs
    }

    function Xs() {
      return Gs ??= Promise.all([Ys(), (0, fs.d)()]).then((ss => {
        let [ds] = ss;
        return ds
      }), (ss => {
        throw Gs = null, ss
      })), Gs
    }
  },
  39095: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Bs
    });
    const fs = {
      wait: function(ss) {
        return new Promise((ds => {
          setTimeout(ds, ss)
        }))
      },
      stallMs: 2e4
    };
    class Bs {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fs;
        this.url = ss, this.options = ds, this.timing = xs, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ss
      }
      ready() {
        if (null === this.fetched) {
          const ss = new AbortController;
          this.fetchAbort = ss, this.fetched = this.fetchWithRetries(ss.signal).then((ds => (this.fetchAbort === ss && (this.fetchAbort = null), ds)))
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
        for (let ds = 0;; ds++) {
          const xs = new URL(this.url);
          if (ds > 0 && xs.searchParams.set("cache-bust", `${Date.now()}-${ds}`), await this.fetchWhole(xs, ss)) return this.scriptUrl = xs, !0;
          if (ds >= 3 || ss.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** ds), ss.aborted) return !1
        }
      }
      async fetchWhole(ss, ds) {
        const xs = new AbortController;
        let fs;
        const Bs = () => {
            clearTimeout(fs), fs = setTimeout((() => {
              xs.abort()
            }), this.timing.stallMs)
          },
          Gs = () => {
            xs.abort()
          };
        ds.addEventListener("abort", Gs, {
          once: !0
        }), Bs();
        try {
          var Ys;
          const ds = await fetch(ss, {
            signal: xs.signal
          });
          if (!ds.ok) return !1;
          const fs = null === (Ys = ds.body) || void 0 === Ys ? void 0 : Ys.getReader();
          if (!fs) return !1;
          for (;;) {
            const {
              done: ss
            } = await fs.read();
            if (ss) return !0;
            Bs()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(fs), ds.removeEventListener("abort", Gs)
        }
      }
    }
  },
  40224: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs
    });
    const fs = {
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
  36710: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs,
      h: () => Bs
    });
    const fs = "bedwarsQuickBuy",
      Bs = ["damage", "protection", "generator"]
  },
  42364: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs,
      c: () => Bs
    });
    const fs = ["description", "label"];

    function Bs(ss) {
      const ds = ss.type;
      return {
        type: ds,
        params: ss[ds]
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);