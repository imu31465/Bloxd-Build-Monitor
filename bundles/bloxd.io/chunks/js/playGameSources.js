export const id = 56;
export const ids = [56];
export const modules = {
  41790: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Fs,
      c: () => Ds,
      d: () => ws
    });
    const Ts = 6e3;

    function ws(ss, Qs) {
      return [Math.floor(ss[0] / Qs) * Qs, Math.floor(ss[1] / Qs) * Qs, Math.floor(ss[2] / Qs) * Qs]
    }

    function Ds(ss) {
      const Qs = (null !== ss && void 0 !== ss ? ss : "").match(/-?\d+(?:\.\d+)?/g);
      return Qs && Qs.length >= 3 ? [Number(Qs[0]), Number(Qs[1]), Number(Qs[2])] : null
    }

    function Ks(ss, Qs) {
      return ss === Qs ? String(ss) : `${ss}-${Qs}`
    }

    function ls(ss, Qs, fs, Ts) {
      const ws = [];
      let Ds = new Map;
      for (let Ks = ss[2]; Ks < ss[2] + Qs; Ks++) {
        const ls = new Map;
        let Fs = ss[0];
        for (; Fs < ss[0] + Qs;) {
          const ws = Ts(Fs, fs, Ks);
          let vs = Fs;
          for (; vs + 1 < ss[0] + Qs && Ts(vs + 1, fs, Ks) === ws;) vs++;
          if (null !== ws) {
            const ss = `${Fs} ${vs} ${ws}`,
              Qs = Ds.get(ss);
            Qs ? (Qs.z1 = Ks, Ds.delete(ss), ls.set(ss, Qs)) : ls.set(ss, {
              x0: Fs,
              x1: vs,
              z0: Ks,
              z1: Ks,
              name: ws
            })
          }
          Fs = vs + 1
        }
        ws.push(...Ds.values()), Ds = ls
      }
      return ws.push(...Ds.values()), ws.sort(((ss, Qs) => ss.z0 - Qs.z0 || ss.x0 - Qs.x0)).map((ss => `x${Ks(ss.x0,ss.x1)} z${Ks(ss.z0,ss.z1)} ${ss.name}`))
    }

    function Fs(ss, Qs, fs, ws) {
      let Ds = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ts;
      const Fs = [ss[0] + Qs - 1, ss[1] + Qs - 1, ss[2] + Qs - 1],
        vs = null !== ws && ws.every(((Qs, fs) => Math.floor(Qs) >= ss[fs] && Math.floor(Qs) <= Fs[fs])),
        Us = [`The chunk from ${ss.join(" ")} to ${Fs.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== ws && Us.push(`The player's feet are at ${ws.map(Math.floor).join(" ")}, ${vs?"in this chunk":"outside this chunk"}.`);
      const Hs = [];
      for (let Ts = ss[1]; Ts <= Fs[1]; Ts++) {
        const ws = ls(ss, Qs, Ts, fs).join("; "),
          Ds = Hs[Hs.length - 1];
        (null === Ds || void 0 === Ds ? void 0 : Ds.boxes) === ws ? Ds.to = Ts : Hs.push({
          from: Ts,
          to: Ts,
          boxes: ws
        })
      }
      const as = Hs.filter((ss => "" !== ss.boxes));
      0 === as.length && Us.push("It is all air.");
      let Bs = Us.join("\n").length;
      for (const Ts of as) {
        const ss = `y${Ks(Ts.from,Ts.to)}: ${Ts.boxes}`;
        if (Bs += ss.length + 1, Bs > Ds) {
          Us.push(`Cut short: the layers from y${Ts.from} up aren't shown, as there are too many blocks.`);
          break
        }
        Us.push(ss)
      }
      return Us.join("\n")
    }
  },
  10178: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws
    });
    var Ts = fs(20);

    function ws() {
      return !Ts.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  38918: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks,
      i: () => Ds,
      k: () => ws
    });
    const Ts = [.25, .5, 1, 2, 4, 8, 16];

    function ws(ss, Qs) {
      const fs = Ts;
      let ws = fs.indexOf(ss);
      return -1 === ws && (ws = fs.findIndex((Qs => Qs >= ss)), -1 === ws && (ws = fs.length - 1)), "up" === Qs ? fs[Math.min(ws + 1, fs.length - 1)] : fs[Math.max(ws - 1, 0)]
    }

    function Ds(ss) {
      return ss <= Ts[0]
    }

    function Ks(ss) {
      return ss >= Ts[Ts.length - 1]
    }
  },
  41151: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds,
      d: () => Ks
    });
    var Ts = fs(28);
    let ws = !1;

    function Ds() {
      return ws
    }

    function Ks(ss) {
      ws !== ss && (ws = ss, Ts.k.oU("replayViewer|videoExportChanged"))
    }
  },
  38584: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws,
      f: () => Ds
    });
    let Ts = !1;

    function ws() {
      return Ts
    }

    function Ds(ss) {
      return Ts !== ss && (Ts = ss, !0)
    }
  },
  41102: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds
    });
    var Ts = fs(28),
      ws = fs(2169);

    function Ds(ss) {
      let {
        taskId: Qs,
        progress: fs
      } = ss;
      const Ts = ws.b.get("_tasks");
      null !== Ts && void 0 !== Ts && Ts[Qs] && ws.b.apply({
        _tasks: {
          ...Ts,
          [Qs]: {
            ...Ts[Qs],
            progress: fs
          }
        }
      })
    }
    Ts.k.subscribe("clientTaskProgress", (ss => {
      Ds(ss)
    }))
  },
  41759: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Bs,
      c: () => As,
      d: () => vs,
      f: () => Hs,
      h: () => as,
      j: () => Fs,
      l: () => Ks,
      m: () => Us,
      n: () => Ms
    });
    var Ts = fs(2169),
      ws = fs(28),
      Ds = fs(2184);
    const Ks = (0, Ds.l)((function() {
        var ss, Qs, fs, ws;
        return {
          health: null !== (ss = Ts.b.get("_health")) && void 0 !== ss ? ss : null,
          maxHealth: null !== (Qs = Ts.b.get("_totalMaxHealth")) && void 0 !== Qs ? Qs : null,
          shield: null !== (fs = Ts.b.get("_shield")) && void 0 !== fs ? fs : null,
          maxShield: null !== (ws = Ts.b.get("maxShield")) && void 0 !== ws ? ws : null
        }
      }), [], (0, Ds.k)("_health", "_totalMaxHealth", "_shield", "maxShield")),
      ls = [{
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

    function Fs(ss, Qs) {
      return ls[(ss ? 2 : 0) + (Qs ? 1 : 0)]
    }
    const vs = (0, Ds.l)((function() {
      var ss;
      return null !== (ss = Ts.b.get("_aura")) && void 0 !== ss ? ss : null
    }), [], (0, Ds.k)("_aura"));

    function Us(ss) {
      return {
        watch: Qs => (0, ws.m)("shotPlayer", (fs => {
          let {
            playerId: Ts,
            damage: ws,
            wasCrit: Ds,
            distance: Ks
          } = fs;
          ss(Ts) && Qs({
            damage: ws,
            wasCrit: Ds,
            distance: Ks
          })
        }))
      }
    }

    function Hs(ss) {
      return (0, Ds.c)("chat", (Qs => {
        let {
          serverChatMsgId: fs,
          worldCodeLineId: Ts,
          content: ws,
          chatterEId: Ds,
          chatterObjectsToReplay: Ks
        } = Qs;
        return {
          serverChatMsgId: null !== fs && void 0 !== fs ? fs : null,
          worldCodeLineId: null !== Ts && void 0 !== Ts ? Ts : null,
          content: ws,
          author: Ds ? ss(Ds) : null,
          hiddenFromReplay: !0 === Ks
        }
      }))
    }
    const as = (0, Ds.c)("chatRemoved");
    class Bs {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const fs = this.shown;
        return ss !== this.needed && (this.needed = ss, this.neededSince = Qs, null === ss && (this.shown = null)), this.shown !== this.needed && Qs - this.neededSince > 200 && (this.shown = this.needed), this.shown !== fs
      }
    }

    function Os(ss) {
      return [{
        translationKey: `touchKeys:${ss}`
      }]
    }
    const As = {
      open: Os("open"),
      close: Os("close"),
      milk: Os("milk"),
      shear: Os("shear"),
      tame: Os("tame"),
      feed: Os("feed"),
      ride: Os("ride")
    };

    function Ms(ss) {
      return [{
        translationKey: "touchKeys:tameWith"
      }, " ", {
        icon: ss
      }]
    }
  },
  38108: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls,
      g: () => Ks
    });
    var Ts = fs(4746);
    let ws = null,
      Ds = null;

    function Ks() {
      return Ds ??= fs.e(248).then((() => fs(37962))).then((ss => {
        let {
          ITEM_SPRITES: Qs,
          ITEM_SPRITES_WITHOUT_FILE: fs,
          ITEM_FILES_WITHOUT_SPRITE: Ds
        } = ss;
        ws = function(ss, Qs, fs) {
          const ws = new Set,
            Ds = (0, Ts.x)(Qs);
          let Ks = 0;
          for (const [Ts, ls] of ss.entries()) Ts === Ds[Ks] ? Ks++ : ws.add(ls);
          if ("" !== fs)
            for (const ls of fs.split(Ts.s)) ws.add(ls);
          return ws
        }(Qs.split(Ts.s), fs, Ds)
      }), (ss => {
        throw Ds = null, ss
      })), Ds
    }

    function ls(ss) {
      var Qs, fs;
      return null !== (Qs = null === (fs = ws) || void 0 === fs ? void 0 : fs.has(ss)) && void 0 !== Qs && Qs
    }
  },
  41777: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts,
      h: () => Ds,
      j: () => ws
    });
    const Ts = 128;

    function ws(ss, Qs, fs, Ts) {
      const ws = 2 * Qs - 1,
        Ds = 1 - 2 * fs,
        Ks = ss(0) - ws * ss(3),
        ls = ss(4) - ws * ss(7),
        Fs = ss(8) - ws * ss(11),
        vs = ss(1) - Ds * ss(3),
        Us = ss(5) - Ds * ss(7),
        Hs = ss(9) - Ds * ss(11);
      Ts[0] = ls * Hs - Fs * Us, Ts[1] = Fs * vs - Ks * Hs, Ts[2] = Ks * Us - ls * vs;
      const as = Ts[0] * ss(3) + Ts[1] * ss(7) + Ts[2] * ss(11) < 0 ? -1 : 1,
        Bs = Math.hypot(Ts[0], Ts[1], Ts[2]) * as;
      return Ts[0] /= Bs, Ts[1] /= Bs, Ts[2] /= Bs, Ts
    }

    function Ds(ss, Qs, fs, Ts, ws, Ds) {
      const Ks = [Math.floor(Qs[0]), Math.floor(Qs[1]), Math.floor(Qs[2])],
        ls = [0, 0, 0],
        Fs = [1 / 0, 1 / 0, 1 / 0],
        vs = [1 / 0, 1 / 0, 1 / 0];
      for (let as = 0; as < 3; as++) ls[as] = Math.sign(fs[as]), 0 !== ls[as] && (vs[as] = Math.abs(1 / fs[as]), Fs[as] = (Ks[as] + (ls[as] > 0 ? 1 : 0) - Qs[as]) / fs[as]);
      let Us = 0,
        Hs = Math.abs(fs[0]) > Math.abs(fs[1]) ? 0 : 1;
      for (Math.abs(fs[2]) > Math.abs(fs[Hs]) && (Hs = 2); Us <= Ts;) {
        if (ss(Ks[0], Ks[1], Ks[2])) return ws[0] = Ks[0], ws[1] = Ks[1], ws[2] = Ks[2], Ds[0] = 0, Ds[1] = 0, Ds[2] = 0, Ds[Hs] = -ls[Hs], !0;
        Hs = Fs[0] < Fs[1] ? 0 : 1, Fs[2] < Fs[Hs] && (Hs = 2), Us = Fs[Hs], Ks[Hs] += ls[Hs], Fs[Hs] += vs[Hs]
      }
      return !1
    }
  },
  35571: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Os,
      h: () => Bs,
      j: () => Us,
      k: () => Hs,
      m: () => Fs,
      o: () => vs,
      r: () => ls
    });
    var Ts = fs(4071),
      ws = fs(28);
    const Ds = {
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

    function Ks() {
      return (0, Ts.o)("frame")
    }

    function ls(ss, Qs) {
      if (!Ks()) return Qs();
      const fs = performance.now();
      try {
        return Qs()
      } finally {
        const Qs = performance.now() - fs;
        Ds[ss] += Qs, Ds.maxMs = Math.max(Ds.maxMs, Qs)
      }
    }

    function Fs(ss) {
      Ks() && (ss ? Ds.modelPageDraws++ : Ds.pageDraws++)
    }

    function vs() {
      Ks() && Ds.workerDraws++
    }

    function Us() {
      Ks() && Ds.workerAskedMs < 0 && (Ds.workerAskedMs = performance.now())
    }

    function Hs() {
      Ks() && Ds.workerStartedMs < 0 && (Ds.workerStartedMs = performance.now())
    }
    let as = null;

    function Bs() {
      return as
    }

    function Os() {
      return {
        ...Ds
      }
    }
    ws.k.subscribe("gameJoined", (() => {
      Ks() && (Ds.maxMs = 0, as = {
        atJoin: Os(),
        joinedMs: performance.now()
      })
    }))
  },
  38507: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ds,
      f: () => ts,
      j: () => Gs,
      m: () => Ns,
      q: () => Cs
    });
    var Ts = fs(272),
      ws = fs(101);
    const Ds = new(fs(38127).b)(new URL(fs.p + fs.u(3), fs.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Ks = fs(1814),
      ls = fs(2373),
      Fs = fs(35571);
    const vs = 1e4,
      Us = 3e4;
    let Hs = null,
      as = null,
      Bs = null,
      Os = !1,
      As = 0;
    const Ms = new Map;
    let ys = null;
    const es = new Map,
      ns = new Map;

    function Ns(ss) {
      const Qs = new Promise(((Qs, fs) => {
        const Ts = new Image;
        Ts.crossOrigin = "anonymous", Ts.fetchPriority = "high", Ts.onload = () => {
          Qs(Ts)
        }, Ts.onerror = () => {
          fs(new Error(`A block icon's texture did not load: ${ss.slice(0,100)}`))
        }, Ts.src = ss
      }));
      return (0, ls.g)(Qs)
    }

    function cs(ss) {
      var Qs, fs;
      Os || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ss}`), Os = !0, null === (Qs = Hs) || void 0 === Qs || Qs.terminate(), Hs = null, as = null, es.clear(), ns.clear();
      for (const Ts of Ms.values()) Ts(null);
      Ms.clear(), null === (fs = ys) || void 0 === fs || fs()
    }

    function Gs() {
      return null !== as
    }

    function Cs() {
      return (0, Fs.j)(), Bs ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === Ts.d.ios_icon_worker_v1 && (0, ws.isWebKit)()) return;
        try {
          Hs = await async function() {
            return await Ds.ready(), Ds.start()
          }()
        } catch (ls) {
          return void cs(`did not start (${String(ls)})`)
        }
        let ss = () => {};
        const Qs = new Promise((Qs => {
          ss = Qs
        }));
        Hs.onmessage = Qs => {
          let {
            data: fs
          } = Qs;
          if ("started" === fs.type) as = Hs, (0, Fs.k)(), ss();
          else if ("failed" === fs.type) cs(`failed a draw (${fs.message})`);
          else {
            var Ts;
            const ss = Ms.get(fs.id);
            ss && ((0, Fs.o)(), ss(fs.url), Ms.delete(fs.id)), null === (Ts = ys) || void 0 === Ts || Ts()
          }
        }, Hs.onerror = Qs => {
          Qs.preventDefault(), cs(`stopped (${Qs.message||"its script did not load or run"})`), ss()
        };
        const fs = `did not start in ${Us/1e3} s`;
        await (0, Ks.l)(Qs, Us, fs).catch((() => {
          cs(fs)
        }))
      }(), Bs
    }

    function ks() {
      if (null !== ys || 0 === Ms.size) return;
      const ss = new Promise((ss => {
          ys = ss
        })),
        Qs = `did not answer in ${vs/1e3} s`;
      (0, Ks.l)(ss, vs, Qs).then((() => {
        ys = null, ks()
      }), (() => {
        ys = null, cs(Qs)
      }))
    }

    function hs(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      ss.postMessage(Qs, fs)
    }

    function Zs(ss, Qs, fs, Ts) {
      let ws = Qs.get(fs);
      return void 0 === ws && (ws = Ts().then((async Qs => {
        let {
          image: fs,
          request: Ts
        } = Qs;
        try {
          const Qs = await createImageBitmap(fs);
          hs(ss, Ts(Qs), [Qs])
        } catch (ws) {
          cs(`could not take an image (${String(ws)})`)
        }
      })), ws.catch((() => {
        Qs.get(fs) === ws && Qs.delete(fs)
      })), Qs.set(fs, ws)), ws
    }
    async function Ls(ss, Qs) {
      Cs();
      const fs = as;
      if (null === fs) return null;
      if (await ss(fs), as !== fs) return null;
      const Ts = ++As;
      return new Promise((ss => {
        Ms.set(Ts, ss), hs(fs, Qs(Ts)), ks()
      }))
    }

    function ds(ss, Qs, fs) {
      return Ls((Qs => Promise.all([ss.top, ss.left, ss.right].map((ss => function(ss, Qs) {
        return Zs(ss, es, Qs, (async () => ({
          image: await Ns(Qs),
          request: ss => ({
            type: "texture",
            url: Qs,
            bitmap: ss
          })
        })))
      }(Qs, ss))))), (Ts => ({
        type: "draw",
        id: Ts,
        ...ss,
        size: Qs,
        outlineWidth: fs
      })))
    }

    function ts(ss, Qs, fs, Ts) {
      return Ls((fs => function(ss, Qs, fs) {
        return Zs(ss, ns, Qs, (async () => {
          const {
            texture: ss,
            ...Ts
          } = await fs();
          return {
            image: await Ns(ss),
            request: ss => ({
              type: "model",
              name: Qs,
              bitmap: ss,
              geometry: Ts
            })
          }
        }))
      }(fs, ss, Qs)), (Qs => ({
        type: "drawModel",
        id: Qs,
        name: ss,
        size: fs,
        outlineWidth: Ts
      })))
    }
  },
  41757: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws
    });
    var Ts = fs(2110);

    function ws(ss, Qs, fs) {
      return (0, Ts.h)(ss, Qs) < fs
    }
  },
  40394: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws,
      e: () => Ts
    });
    const Ts = 3e3,
      ws = Ts - 500
  },
  10092: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ws
    });
    var Ts = fs(1328);

    function ws(ss, Qs) {
      var fs, ws;
      try {
        const fs = (0, Ts.d)();
        if ("function" === typeof fs) {
          const Ts = new fs(ss, Qs);
          if (Ts.type === ss) return Ts
        }
      } catch {}
      const Ds = document.createEvent("Event");
      return Ds.initEvent(ss, null !== (fs = null === Qs || void 0 === Qs ? void 0 : Qs.bubbles) && void 0 !== fs && fs, null !== (ws = null === Qs || void 0 === Qs ? void 0 : Qs.cancelable) && void 0 !== ws && ws), Ds
    }
  },
  38565: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => as,
      f: () => Us,
      h: () => Bs,
      l: () => Hs
    });
    var Ts = fs(351),
      ws = fs(694),
      Ds = fs(709),
      Ks = fs(34);
    const ls = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Fs = "playSessionGameNameWithVariation",
      vs = "wasMatchmakePlayer";

    function Us() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ks.o;
      (0, Ds.g)(ss, ls)
    }

    function Hs() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ks.o).setItem(vs, !0)
    }

    function as() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ks.o;
      return (0, Ds.d)(ss, ls)
    }

    function Bs(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ks.o;
      const fs = (0, Ds.d)(Qs, ls),
        Us = function(ss) {
          const Qs = ss.getItem(Fs);
          return "string" !== typeof Qs ? null : Qs
        }(Qs),
        Hs = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ks.o).getItem(vs)
        }(Qs);
      let as;
      return as = null !== fs && null !== Us && (0, Ds.e)(Qs, ls) && function(ss, Qs, fs) {
          const ws = (0, Ts.kc)(ss),
            Ds = (0, Ts.kc)(Qs),
            Ks = (0, Ts.ec)(ss),
            ls = (0, Ts.ec)(Qs);
          return !(ws !== Ds || !fs) || ws === Ds && Ks === ls
        }(Us, ss, Hs) ? fs : (0, ws.h)(), (0, Ds.i)(Qs, ls, as), Qs.setItem(Fs, ss),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ks.o).removeItem(vs)
        }(Qs), as
    }
  },
  41087: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Us
    });
    var Ts = fs(1303),
      ws = fs(1481),
      Ds = fs(20),
      Ks = fs(1452),
      ls = fs(1461),
      Fs = fs(1672),
      vs = fs(38565);

    function Us(ss) {
      let {
        iQ: Qs,
        VQ: fs
      } = ss;
      const Us = null !== Qs && void 0 !== Qs ? Qs : (0, ls.e)().gameNameWithVariation;
      (0, Ts.O)(Us) && ((0, vs.l)(), (0, Ks.bb)((() => {
        console.log("Received matchmaking order from game server to game", Qs), (0, Ds.l)("inGameReplay"), (0, Fs.navigatePreserveSearch)((0, ws.e)(Us, null !== fs && void 0 !== fs ? fs : void 0))
      }), "video_start"))
    }
  },
  41251: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds
    });
    var Ts = fs(28),
      ws = fs(2207);

    function Ds(ss) {
      var Qs, fs;
      const Ds = (0, ws.l)(null !== (Qs = null === (fs = ws.s.toggleFreeCam) || void 0 === fs ? void 0 : fs[0]) && void 0 !== Qs ? Qs : null);
      Ts.k.oU("showBottomMessage", {
        message: `Free Camera ${ss?"Enabled":"Disabled"}${Ds?` - Press ${Ds} to toggle`:""}`,
        timeoutLength: 2e3,
        type: "Warning"
      })
    }
  },
  41085: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Us,
      f: () => Fs,
      j: () => vs,
      n: () => Hs
    });
    var Ts = fs(2147),
      ws = fs(28),
      Ds = fs(1521),
      Ks = fs(1335);
    const ls = new Map;

    function Fs(ss, Qs) {
      ws.k.oU("newUiRequest", {
        id: ss,
        clientParameters: Qs
      }, !0)
    }

    function vs(ss) {
      ws.k.oU("removeUiRequest", ss, !0);
      const Qs = ls.get(ss);
      Qs && (Qs.tearDownNotification(), ls.delete(ss))
    }

    function Us() {
      ws.k.oU("clearUiRequests");
      for (const ss of ls.values()) ss.tearDownNotification();
      ls.clear()
    }

    function Hs(ss, Qs, fs, ws) {
      const Fs = "string" === typeof Qs ? {
          translationKey: Qs
        } : Qs,
        vs = Ds.NotificationProvider.showPromptPopup({
          title: Fs.translationKey,
          textOpts: {
            title: (0, Ks.i)(Fs.params, Ts.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: fs,
          unlockPointerKey: "uiRequestPopup"
        });
      ls.set(ss, vs), vs.getResult().then((Qs => {
        ls.delete(ss), "notificationTornDown" !== Qs && ws(Qs)
      }))
    }
  },
  41781: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Hs,
      e: () => as
    });
    var Ts = fs(192),
      ws = fs(41790);
    const Ds = 20;

    function Ks(ss) {
      return ss.map(Math.floor).join(" ")
    }

    function ls(ss) {
      return null === ss.amount || 1 === ss.amount ? ss.name : `${ss.amount} ${ss.name}`
    }
    var Fs = fs(41799),
      vs = fs(2169),
      Us = fs(1461);

    function Hs(ss, Qs) {
      if (!ss) return Fs.e;
      const fs = ss.playerFeet();
      if (!fs) return "The player isn't in the world yet, so no blocks can be seen.";
      const Ds = Ts.i.BH,
        Ks = (0, ws.d)(null !== Qs && void 0 !== Qs ? Qs : fs, Ds),
        ls = ss.chunkBlocks(Ks);
      return ls ? (0, ws.b)(Ks, Ds, ((Qs, fs, Ts) => {
        const ws = ls(Qs, fs, Ts);
        return 0 === ws ? null : ss.blockName(ws).split("|")[0]
      }), fs) : `The chunk from ${Ks.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${fs.map(Math.floor).join(" ")}.`
    }

    function as(ss) {
      var Qs, fs, Ts;
      if (!ss) return Fs.g;
      const ws = ss.playerFeet();
      if (!ws) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: Hs,
        heldSlot: as
      } = ss.inventory();
      return function(ss) {
        const Qs = [];
        null !== ss.game && Qs.push(`Game: ${ss.game}.`);
        const fs = null === ss.health ? "" : `, health ${Math.round(ss.health)}${null===ss.maxHealth?"":` of ${Math.round(ss.maxHealth)}`}`;
        Qs.push(`The player (the creator) stands at ${Ks(ss.position)}${fs}, ${ss.creative?"in":"not in"} creative mode.`);
        const Ts = ss.slots[ss.heldSlot];
        Qs.push(Ts ? `Holding (slot ${ss.heldSlot}): ${ls(Ts)}.` : `Holding nothing (slot ${ss.heldSlot} is empty).`);
        const ws = ss.slots.flatMap(((ss, Qs) => ss ? [`slot ${Qs}: ${ls(ss)}`] : []));
        Qs.push(ws.length > 0 ? `Inventory: ${ws.join(", ")}.` : "Inventory: empty.");
        const Fs = Qs => Math.hypot(Qs.position[0] - ss.position[0], Qs.position[1] - ss.position[1], Qs.position[2] - ss.position[2]),
          vs = [...ss.nearby].sort(((ss, Qs) => Fs(ss) - Fs(Qs)));
        if (0 === vs.length) Qs.push("No other players or mobs are near enough to see.");
        else {
          Qs.push("Near them, nearest first:");
          for (const ss of vs.slice(0, Ds)) {
            const fs = "player" === ss.kind ? `player "${ss.name||"?"}"` : ss.name && ss.name !== ss.kind ? `${ss.kind} "${ss.name}"` : ss.kind,
              Ts = Math.round(Fs(ss));
            Qs.push(`- ${fs} at ${Ks(ss.position)}, ${Ts} block${1===Ts?"":"s"} away`)
          }
          vs.length > Ds && Qs.push(`- and ${vs.length-Ds} more further away`)
        }
        return ss.droppedItems > 0 && Qs.push(`${ss.droppedItems} dropped item${1===ss.droppedItems?" is":"s are"} on the ground nearby.`), Qs.join("\n")
      }({
        game: null !== (Qs = (0, Us.e)().gameNameWithVariation) && void 0 !== Qs ? Qs : null,
        position: ws,
        health: null !== (fs = vs.b.get("_health")) && void 0 !== fs ? fs : null,
        maxHealth: null !== (Ts = vs.b.get("_totalMaxHealth")) && void 0 !== Ts ? Ts : null,
        creative: !0 === vs.b.get("creative"),
        heldSlot: as,
        slots: Hs,
        nearby: ss.nearby(),
        droppedItems: ss.droppedItems()
      })
    }
  },
  43237: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      attachPlayGameSources: () => PT,
      playGameSources: () => RT
    });
    var Ts = fs(2147),
      ws = fs(43104),
      Ds = fs(5913),
      Ks = fs(38266),
      ls = fs(43222),
      Fs = fs(41759),
      vs = fs(28),
      Us = fs(5932),
      Hs = fs(5926),
      as = fs(43005),
      Bs = fs(43038),
      Os = fs(43242),
      As = fs(43023);
    (0, As.k)(Us.oc.Chat, (ss => {
      if (ss.payloadKind !== Hs.pc.Msgpack) return;
      const Qs = function(ss) {
        if (null === ss || "object" !== typeof ss || !("content" in ss)) return null;
        const {
          chatMsgId: Qs,
          worldCodeLineId: fs,
          content: Ts,
          chatterEId: ws,
          chatterObjectsToReplay: Ds
        } = ss;
        return {
          serverChatMsgId: null !== Qs && void 0 !== Qs ? Qs : void 0,
          worldCodeLineId: null !== fs && void 0 !== fs ? fs : void 0,
          content: Ts,
          chatterEId: void 0 === ws || null === ws ? void 0 : String(ws),
          chatterObjectsToReplay: Ds
        }
      }((0, as.b)(ss.payload));
      null !== Qs && vs.k.oU("chat", Qs, !0)
    })), (0, As.k)(Us.oc.ChatRemoved, (ss => {
      if (ss.payloadKind === Hs.pc.Msgpack) {
        const {
          chatMsgId: Qs
        } = (0, as.b)(ss.payload);
        vs.k.oU("chatRemoved", Qs, !0)
      }
    }));
    const Ms = {
        chatReceived: (0, Fs.f)((function(ss) {
          var Qs, fs, Ts;
          return {
            id: ss,
            name: null !== (Qs = Os.f.getName(ss)) && void 0 !== Qs ? Qs : null,
            local: (0, Bs.e)() === ss,
            profileEffect: null !== (fs = null === (Ts = (0, Os.i)(ss)) || void 0 === Ts ? void 0 : Ts.profileEffect) && void 0 !== fs ? fs : null
          }
        })),
        chatRemoved: Fs.h
      },
      ys = {
        sendChatMessage(ss) {
          var Qs, fs;
          let {
            iK: Ts,
            channelName: ws
          } = ss;
          return null !== (Qs = null === (fs = (0, Ks.i)()) || void 0 === fs ? void 0 : fs.clientApi.sendChat(Ts, ws)) && void 0 !== Qs && Qs
        }
      };
    var es = fs(192),
      ns = fs(2169),
      Ns = fs(42973),
      cs = fs(41757);
    const Gs = [0, 0, 0],
      Cs = {
        codeBlockClickable(ss) {
          var Qs;
          const fs = (0, Ks.i)();
          if (null === fs || void 0 === fs || !fs.isSessionLive) return !1;
          const Ts = fs.api;
          if (0 !== (Ns.s.playerFlags(Ts.apiView, 0) & Ns.yd.Crouching)) return !1;
          const ws = Ts.queries.directorEntity(Ts.localId) >= Ns.sb.BYTES ? Ts.memoryData(Ts.scratch(), Ns.sb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === ws) return !1;
          for (let Ds = 0; Ds < 3; Ds++) Gs[Ds] = Ns.sb.feet(ws, 0, Ds);
          return Gs[1] += Ns.sb.eyeHeight(ws, 0), (0, cs.d)(Gs, ss, null !== (Qs = ns.b.get("blockReach")) && void 0 !== Qs ? Qs : es.i.ly)
        }
      },
      ks = {
        clickCodeBlock(ss) {
          var Qs;
          null === (Qs = (0, Ks.i)()) || void 0 === Qs || Qs.clickCodeBlock(ss)
        }
      };
    var hs = fs(42988),
      Zs = fs(43249),
      Ls = fs(1132),
      ds = fs(41114),
      ts = fs(5905),
      rs = fs(42997),
      us = fs(42981),
      Is = fs(43e3);

    function ps(ss) {
      if (null === ss) return null;
      const Qs = [];
      for (const fs of ss) {
        const ss = Object.keys(fs)[0];
        if ("ps" === ss) {
          const {
            str: ss,
            style: Ts,
            clickableUrl: ws
          } = fs.ps, Ds = Object.keys(ss)[0], Ks = ss[Ds];
          "string" !== Ds && "styledEntityName" !== Ds && "styledTranslatedText" !== Ds || Qs.push({
            str: Ks,
            style: Ts,
            clickableUrl: ws
          })
        } else Qs.push(fs[ss])
      }
      return Qs
    }
    const xs = {
      screenPos(ss) {
        var Qs, fs;
        return null !== (Qs = null === (fs = (0, Ks.i)()) || void 0 === fs ? void 0 : fs.renderFrame.projectWorldPosToScreenPos(ss)) && void 0 !== Qs ? Qs : {
          x: 0,
          y: 0
        }
      }
    };
    let qs = !1;

    function ms() {
      qs || (qs = !0, (0, As.k)(Us.oc.ProgressBarUpdate, (ss => {
        const Qs = (0, Is.h)(ss);
        (0, Is.d)(Qs) && vs.k.oU("progressBarUpdate", Qs, !0)
      })), (0, As.k)(rs.w, (ss => {
        const Qs = (0, Is.e)(rs.w, ss);
        Qs && vs.k.oU("middleScreenBarInitiate", {
          duration: Qs.WD,
          XD: Qs.XD,
          horizBarRemOffset: Qs.RD
        }, !0)
      })), (0, As.k)(Us.oc.RemoveMiddleScreenBar, (() => {
        vs.k.oU("middleScreenBarRemove")
      })), (0, As.k)(rs._, (ss => {
        const Qs = (0, Is.e)(rs._, ss);
        if (Qs) {
          var fs;
          const ss = Qs.Uw ? null === (fs = (0, Ks.i)()) || void 0 === fs ? void 0 : fs.renderFrame.projectDirectionToScreenPos(Qs.Uw) : void 0;
          vs.k.oU("sendHitmarker", {
            bD: Qs.bD,
            screenPos: ss
          }, !0)
        }
      })), (0, As.k)(rs.cb, (ss => {
        const Qs = (0, Is.e)(rs.cb, ss);
        if (Qs) {
          const {
            id: ss,
            position: fs,
            style: Ts,
            xQ: ws,
            mQ: Ds
          } = Qs;
          vs.k.oU("setDirectionArrow", {
            id: ss,
            position: fs,
            style: Ts,
            text: ps(ws),
            mQ: Ds
          }, !0)
        }
      })), (0, As.k)(rs.e, (ss => {
        const Qs = (0, Is.e)(rs.e, ss);
        Qs && vs.k.oU("clearDirectionArrow", {
          id: Qs.id
        }, !0)
      })), (0, As.k)(rs.p, (ss => {
        const Qs = (0, Is.e)(rs.p, ss);
        Qs && vs.k.oU("flyingMiddleMessage", {
          content: ps(Qs.Is),
          qs: Qs.qs,
          Vs: Qs.Vs
        }, !0)
      })), (0, As.k)(Us.oc.WorldVariation, (ss => {
        const Qs = (0, Is.h)(ss);
        if ("string" === typeof Qs) {
          const ss = Qs === Ls.f ? null : {
            message: `Currently loaded as variation: ${Qs}`,
            type: "Warning"
          };
          vs.k.oU("showPermanentBottomMessage", ss, !0)
        }
      })), (0, As.k)(rs.J, (ss => {
        const Qs = (0, Is.e)(rs.J, ss);
        Qs && function(ss, Qs) {
          const {
            type: fs,
            params: Ts
          } = (0, ds.d)(Qs), ws = {
            ...Ts
          };
          for (const Ds of ds.b) ws[Ds] && (ws[Ds] = ps(ws[Ds]));
          ts.b.queueQTE(ss, fs, ws).getResult().then((Qs => {
            var fs;
            "boolean" === typeof Qs && (null === (fs = (0, Ks.i)()) || void 0 === fs || fs.send(us.c.QteResponse, {
              qteId: ss,
              qteResponse: Qs
            }))
          }))
        }(Qs.id, Qs.zf)
      })), (0, As.k)(rs.U, (ss => {
        const Qs = (0, Is.e)(rs.U, ss);
        "number" === typeof Qs && ts.b.cancelQTE(Qs)
      })), (0, As.g)((() => {
        ts.b.reset()
      })), (0, As.h)((() => {
        ts.b.reset()
      })), (0, As.k)(Us.oc.EditItemCraftingRecipes, (ss => {
        const Qs = (0, Is.h)(ss);
        (0, Is.d)(Qs) && vs.k.oU("craftingRecipesEdited", {
          itemName: Qs.craftingRecipeItemName,
          recipesForItem: Qs.recipesForItem
        })
      })), (0, As.k)(rs.T, (ss => {
        const Qs = (0, Is.e)(rs.T, ss);
        Qs && vs.k.oU("craftingRecipesEdited", {
          itemName: Qs.YQ,
          recipesForItem: []
        })
      })))
    }
    var is = fs(20);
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

    function Es(ss) {
      return Ns.s.playerFlags(ss.api.apiView, 0)
    }
    const zs = {
        freeCamera: (0, Bs.c)((ss => () => {
          const Qs = ss.isSessionLive && 0 !== (Es(ss) & Ns.yd.FreeCamMoves),
            fs = ss.freeCameraAllowed() && null === is.d.get("scriptedCameraFacing");
          return Vs[(fs ? 2 : 0) + (Qs ? 1 : 0)]
        }), Vs[0], (ss => (0, Ds.t)(ss)))
      },
      Ys = {
        setFreeCameraMovesFly: ss => {
          var Qs;
          null === (Qs = (0, Ks.i)()) || void 0 === Qs || Qs.setFreeCameraMovesFly(ss)
        }
      },
      gs = {
        freeCameraPos: () => {
          const ss = (0, Ks.i)();
          return null !== ss && void 0 !== ss && ss.isSessionLive && ss.renderFrame.hasView && 0 !== (Es(ss) & Ns.yd.FreeCam) ? ss.renderFrame.cameraPosition : null
        }
      };
    var bs = fs(41251);
    let Ws = !1,
      Xs = !1;

    function Rs() {
      const ss = (0, Ks.i)();
      if (null === ss || void 0 === ss || !ss.isSessionLive) return void(Ws = !1);
      const Qs = 0 !== (Ns.s.playerFlags(ss.api.apiView, 0) & Ns.yd.FreeCam);
      Qs !== Ws && (Ws = Qs, (0, bs.b)(Qs))
    }
    var Ps = fs(351),
      os = fs(39001),
      Ss = fs(2184);
    var sQ = fs(40394),
      QQ = fs(43252),
      fQ = fs(43030);
    const TQ = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let wQ = "off";

    function DQ(ss) {
      var Qs;
      return null === ss ? null : {
        label: null !== (Qs = (0, QQ.b)(ss, "interactionPrompt")) && void 0 !== Qs ? Qs : null
      }
    }
    const KQ = new Map([
      [Ns.oc.Open, {
        label: Fs.c.open
      }],
      [Ns.oc.Close, {
        label: Fs.c.close
      }],
      [Ns.oc.Milk, {
        label: Fs.c.milk
      }],
      [Ns.oc.Shear, {
        label: Fs.c.shear
      }],
      [Ns.oc.Tame, {
        label: Fs.c.tame
      }],
      [Ns.oc.Feed, {
        label: Fs.c.feed
      }],
      [Ns.oc.Ride, {
        label: Fs.c.ride
      }]
    ]);
    class lQ {
      constructor() {
        this.target = TQ, this.hl = Ns.Tc, this.optionName = null, this.pickaxe = new Fs.b
      }
      read(ss) {
        var Qs;
        const fs = Ns.s.targetBlockId(ss.api.apiView, 0);
        fs !== this.hl && (this.hl = fs, this.optionName = fs === Ns.Tc ? null : `${ss.tables.getMetaInfo(fs).rootName}CrosshairText`);
        const Ts = null === this.optionName ? null : null !== (Qs = ss.tables.getClientOption(this.optionName)) && void 0 !== Qs ? Qs : null;
        this.pickaxe.update(function(ss, Qs) {
          var fs, Ts, ws;
          if (0 === (Ns.s.playerFlags(ss.api.apiView, 0) & Ns.yd.Breaking) || Qs === Ns.Tc || 0 === Qs) return null;
          const {
            tables: Ds
          } = ss;
          if (!0 === Ds.getClientOption("creative")) return null;
          const Ks = Ds.nameOfId(Qs),
            ls = null === (fs = ss.items.Vl()) || void 0 === fs ? void 0 : fs.name,
            Fs = null !== (Ts = Ds.getItemStat(Ks, "harvestLevel")) && void 0 !== Ts ? Ts : 0;
          return (0, Ps.Sc)({
            blockHarvestType: Ds.getDefaultItemStat(Ks, "harvestType"),
            blockHarvestLevel: Ds.getDefaultItemStat(Ks, "harvestLevel"),
            harvestLevel: Fs,
            heldToolType: void 0 === ls ? void 0 : Ds.getDefaultItemStat(ls, "harvests"),
            heldToolLevel: void 0 === ls ? void 0 : Ds.getDefaultItemStat(ls, "level")
          }) && null !== (ws = os.p[Fs]) && void 0 !== ws ? ws : null
        }(ss, fs)), ss.watchPromptPick(wQ);
        const ws = "touch" === wQ ? function(ss) {
          var Qs;
          const fs = ss.interactLabel;
          return fs === Ns.oc.Entity ? DQ(ss.promptEntity) : fs === Ns.oc.TameWith ? {
            label: (0, Fs.n)(ss.tables.nameOfId(ss.interactIcon))
          } : null !== (Qs = KQ.get(fs)) && void 0 !== Qs ? Qs : null
        }(ss) : DQ(ss.promptEntity);
        return this.target = (0, Ss.m)(this.target, {
          interactPrompt: ws,
          blockText: Ts,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let FQ = null;
    const vQ = {
      current: () => {
        var ss, Qs;
        return null !== (ss = null === (Qs = FQ) || void 0 === Qs ? void 0 : Qs.target) && void 0 !== ss ? ss : TQ
      },
      watch: ss => {
        const Qs = new lQ;
        FQ = Qs;
        const fs = (0, Bs.f)((fs => {
          let Ts = Qs.read(fs);
          ss(Ts);
          const ws = (0, Ds.v)((() => {
            const ws = Qs.read(fs);
            ws !== Ts && (Ts = ws, ss(ws))
          }));
          return () => {
            ws(), fs.watchPromptPick("off")
          }
        }));
        return () => {
          fs(), FQ === Qs && (FQ = null)
        }
      }
    };
    let UQ = Number.NEGATIVE_INFINITY;
    const HQ = {
        health: Fs.l,
        aura: Fs.d,
        hotbar: fQ.e.states.hotbar,
        heldItemAim: fQ.e.states.heldItemAim,
        crouching: (0, Bs.c)((ss => function(ss) {
          const Qs = () => 0 !== (Ns.s.playerFlags(ss.apiView, 0) & Ns.yd.Crouching);
          return {
            current: Qs,
            watch(ss) {
              let fs = Qs();
              return (0, Ds.t)((() => {
                const Ts = Qs();
                Ts !== fs && (fs = Ts, ss(Ts))
              }))
            }
          }
        }(ss.api).current), !1, (ss => (0, Ds.t)(ss))),
        flight: (0, Bs.c)((ss => () => function(ss) {
          const Qs = Ns.s.playerFlags(ss.apiView, 0);
          return (0, Fs.j)(0 !== (Qs & Ns.yd.CanFly), 0 !== (Qs & Ns.yd.Flying))
        }(ss.api)), (0, Fs.j)(!1, !1), (ss => (0, Ds.t)(ss))),
        gliderBoostFuel: (0, Bs.c)((ss => () => Ns.s.gliderBoostFuel(ss.api.apiView, 0)), 0, (ss => (0, Ds.t)(ss))),
        crosshairTarget: vQ
      },
      aQ = {
        hotbarSlotRequested: fQ.e.events.hotbarSlotRequested,
        hotbarScrolled: fQ.e.events.hotbarScrolled,
        numberKeyPressed: fQ.e.events.numberKeyPressed,
        shotDamageToShow: (0, Fs.m)((ss => !0 === (0, QQ.b)(ss, "showDamageAmounts")))
      },
      BQ = {
        selectHotbarSlot: fQ.e.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: ss => {
          wQ = ss
        }
      },
      OQ = {
        momentumFrac: function() {
          var ss, Qs, fs;
          const Ts = (0, Ks.i)(),
            ws = null === Ts || void 0 === Ts || null === (ss = Ts.items.Vl()) || void 0 === ss || null === (Qs = ss.attributes) || void 0 === Qs || null === (fs = Qs.customAttributes) || void 0 === fs ? void 0 : fs.enchantments;
          if (null === Ts) return UQ = Number.NEGATIVE_INFINITY, 0;
          const Ds = performance.now();
          return 0 !== (Ns.s.playerFlags(Ts.api.apiView, 0) & Ns.yd.Breaking) && (UQ = Ds), null === ws || void 0 === ws || !ws.Momentum || Ds - UQ >= sQ.e ? 0 : Math.max(0, Ns.s.momentumFrac(Ts.api.apiView, 0))
        }
      };
    var AQ = fs(42977);
    const MQ = {
      lobbyManage(ss) {
        var Qs;
        null === (Qs = (0, Ks.i)()) || void 0 === Qs || Qs.send(us.c.LobbyManage, ss)
      }
    };
    var yQ = fs(1319),
      eQ = fs(38584),
      nQ = fs(10178),
      NQ = fs(1794),
      cQ = fs(3480),
      GQ = fs(5937);
    let jQ = !1;

    function CQ(ss) {
      jQ = ss
    }

    function kQ() {
      "inGame" !== is.d.get("gameState") || (0, NQ.n)() || vs.k.oU("ctrlCrouchWithoutFullscreen")
    }
    let hQ = !1;
    const ZQ = {
        OpenEmoteWheel: () => {
          CQ(!0), hQ = !0, queueMicrotask((() => {
            hQ && (hQ = !1, vs.k.oU("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          vs.k.oU("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, eQ.c)() || vs.k.oU("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, eQ.c)() || vs.k.oU("XKeyPressed")
        },
        CtrlCrouch: kQ,
        "primary-fire": () => {
          vs.k.oU("mouseState", {
            nl: yQ.c.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          vs.k.oU("mouseState", {
            nl: yQ.c.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          vs.k.oU("mouseState", {
            nl: yQ.c.TouchDownLong,
            isDown: !0
          })
        }
      },
      LQ = {
        OpenEmoteWheel: () => {
          CQ(!1), hQ ? (hQ = !1, (0, nQ.d)() || vs.k.oU("requestEmoteWheelHoldOpen")) : vs.k.oU("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: kQ,
        "primary-fire": () => {
          vs.k.oU("mouseState", {
            nl: yQ.c.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          vs.k.oU("mouseState", {
            nl: yQ.c.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          vs.k.oU("mouseState", {
            nl: yQ.c.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let dQ = !1;

    function tQ() {
      dQ || (dQ = !0, (0, GQ.i)((ss => {
        if ((0, ws.b)()) return;
        const Qs = (0, GQ.f)(ss) ? "primary-fire" : ss.action;
        var fs;
        if (ss.down) {
          if (0 === (ss.flags & cQ.d.Synthetic)) {
            var Ts;
            null === (Ts = ZQ[Qs]) || void 0 === Ts || Ts.call(ZQ)
          }
        } else null === (fs = LQ[Qs]) || void 0 === fs || fs.call(LQ)
      })))
    }
    var JQ = fs(340),
      rQ = fs(101),
      uQ = fs(34),
      IQ = fs(43123),
      pQ = fs(1461),
      xQ = fs(3508);
    let qQ = !1;
    const mQ = {
      sendCodeCollab(ss) {
        var Qs;
        null === (Qs = (0, Ks.i)()) || void 0 === Qs || Qs.send(us.c.CodeCollab, (0, us.o)(ss), (0, xQ.h)(ss))
      }
    };
    var iQ = fs(41177),
      VQ = fs(10092);
    let EQ = null,
      zQ = !1,
      YQ = null;

    function gQ() {
      return "inGame" === is.d.get("gameState") && !(0, eQ.c)()
    }
    const bQ = {
        OpenInventory: ss => {
          (0, NQ.B)(ss, "inventory", (0, AQ.n)())
        },
        OpenShop: ss => {
          EQ && gQ() && (0, NQ.A)(ss, JQ.p.SHOP, !EQ.shopIsEmpty(ns.b.get("shopInfo")))
        },
        OpenLobbyLeaderboard: ss => {
          var Qs, fs;
          gQ() && (0, NQ.E)(ss, (0, iQ.c)({
            lobbyLeaderboardInfo: ns.b.get("lobbyLeaderboardInfo"),
            lobbyManage: ns.b.get("lobbyManage")
          }), null !== (Qs = null === (fs = EQ) || void 0 === fs ? void 0 : fs.getClientGameLeaderboardKey()) && void 0 !== Qs ? Qs : null)
        },
        OpenTasksAndLeaderboard: ss => {
          var Qs;
          const fs = null === (Qs = EQ) || void 0 === Qs ? void 0 : Qs.getClientGameMapKey();
          fs ? (0, NQ.I)(ss, !0, fs) : (0, NQ.B)(ss, "retentionFeatures", !(!ns.b.get("_tasks") && !ns.b.get("_availableLeaderboards")))
        },
        OpenInviteLink: ss => {
          (0, NQ.B)(ss, "inviteLink", rQ.featureFlags.canUseInviteLinks)
        },
        OpenCodeEditor: ss => {
          gQ() && function(ss) {
            const Qs = (0, Ks.i)(),
              fs = null !== Qs && void 0 !== Qs && Qs.isSessionLive ? Qs.api : null,
              Ts = fs ? fs.oN(fs.localId) : null;
            (0, NQ.I)(ss, null !== Ts && (0, xQ.d)((0, pQ.e)()), (() => {
              (0, xQ.k)(Ts)
            }))
          }(ss)
        },
        HideUi: () => {
          vs.k.oU("showUi", !1)
        }
      },
      WQ = {
        HideUi: () => {
          vs.k.oU("showUi", !0)
        }
      };

    function XQ() {
      zQ || (zQ = !0, fs.e(179).then((() => fs(65102))).then((ss => {
        EQ = ss
      }), (ss => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", ss)
      })), (0, IQ.u)((ss => {
        ss || !(0, IQ.f)() || (0, rQ.isMobile)() || !uQ.k.getItem("disableFullscreen") || (0, NQ.j)() || is.d.set({
          openEverythingMenuName: JQ.p.SETTINGS
        })
      })), (0, GQ.i)((ss => {
        let {
          action: Qs,
          down: fs,
          press: Ts
        } = ss;
        var Ds, Ks;
        (0, ws.b)() || (fs ? null === (Ds = bQ[Qs]) || void 0 === Ds || Ds.call(bQ, function(ss) {
          var Qs;
          if (0 === ss || (null === (Qs = YQ) || void 0 === Qs ? void 0 : Qs.press) !== ss) {
            const Qs = {
              press: ss,
              event: (0, VQ.e)("inputAction")
            };
            YQ = Qs, queueMicrotask((() => {
              YQ === Qs && (YQ = null)
            }))
          }
          return YQ.event
        }(Ts)) : null === (Ks = WQ[Qs]) || void 0 === Ks || Ks.call(WQ))
      })))
    }
    var RQ = fs(41102),
      PQ = fs(41087),
      oQ = fs(41085);
    const SQ = {
      completeTask(ss) {
        var Qs;
        null === (Qs = (0, Ks.i)()) || void 0 === Qs || Qs.send(us.c.CompleteTask, (0, us.p)(ss))
      },
      setServerCookie(ss) {
        var Qs;
        let {
          key: fs,
          value: Ts
        } = ss;
        null === (Qs = (0, Ks.i)()) || void 0 === Qs || Qs.send(us.c.GeneralCookieSet, (0, us.x)({
          bK: fs,
          WK: Ts
        }))
      },
      answerUiRequest(ss) {
        var Qs;
        let {
          id: fs,
          vF: Ts
        } = ss;
        null === (Qs = (0, Ks.i)()) || void 0 === Qs || Qs.send(us.c.UiRequestResp, (0, us.W)({
          GF: fs,
          jF: Ts,
          CF: 5
        }))
      },
      chooseRewardedAd(ss) {
        var Qs;
        let {
          id: fs,
          vF: Ts
        } = ss;
        null === (Qs = (0, Ks.i)()) || void 0 === Qs || Qs.send(us.c.UiRequestResponded, (0, us.T)({
          id: fs,
          vF: Ts
        }))
      },
      requestLeaderboard(ss) {
        var Qs;
        let {
          category: fs,
          timeframe: Ts,
          seeTop: ws
        } = ss;
        null === (Qs = (0, Ks.i)()) || void 0 === Qs || Qs.send(us.c.LeaderboardRequest, {
          category: fs,
          timeframe: Ts,
          seeTop: ws
        })
      }
    };
    let sf = !1;
    const Qf = es.i.wy / 2,
      ff = [Qf, -Qf, -Qf, -Qf, Qf, Qf, -Qf, Qf],
      Tf = [0, 0, 0];

    function wf(ss, Qs, fs) {
      for (let Ts = 0; Ts < ss.length; Ts += 2)
        if (ss[Ts] === Qs && ss[Ts + 1] === fs) return !0;
      return !1
    }
    const Df = {
      blocksStandingOn: function() {
        const ss = (0, Ks.i)();
        if (null === ss) return [];
        const {
          api: Qs,
          chunks: fs,
          tables: Ts
        } = ss;
        if (!Qs.readPosition(Qs.localId, Tf)) return [];
        const [ws, Ds, ls] = Tf, Fs = Math.ceil(Ds) - 1, vs = [], Us = [];
        for (let Ks = 0; Ks < ff.length; Ks += 2) {
          const ss = ws + ff[Ks],
            Qs = ls + ff[Ks + 1];
          if (Number.isInteger(ss) || Number.isInteger(Qs)) continue;
          const Ds = Math.floor(ss),
            Hs = Math.floor(Qs);
          if (wf(Us, Ds, Hs)) continue;
          const as = fs.hl(Ds, Fs, Hs);
          Ts.isSolidBlockId(as) && (Us.push(Ds, Hs), vs.push(Ts.nameOfId(as)))
        }
        return vs
      },
      dropAhead: function() {
        const ss = (0, Ks.i)();
        return null !== ss && 0 !== (Ns.s.playerFlags(ss.api.apiView, 0) & Ns.yd.DropAhead)
      }
    };
    var Kf = fs(38918),
      lf = fs(41151),
      Ff = fs(35840),
      vf = fs(1521),
      Uf = fs(43044);
    const Hf = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      af = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function Bf() {
      const ss = new Set;
      return {
        add: Qs => (ss.add(Qs), () => {
          ss.delete(Qs)
        }),
        fire() {
          for (const Qs of ss) Qs()
        }
      }
    }
    const Of = Object.freeze([]);

    function Af(ss, Qs) {
      let fs, {
        rereads: Ts,
        followLocalId: ws
      } = Qs;
      const Ks = () => (fs = (0, Ss.m)(fs, ss()), fs);
      return {
        current: Ks,
        watch(ss) {
          const Qs = (0, Os.e)((Qs => {
            Ts(Qs) && ss(Ks())
          }));
          if (!ws) return Qs;
          let fs = (0, Bs.e)();
          const ls = (0, Ds.v)((() => {
            const Qs = (0, Bs.e)();
            Qs !== fs && (fs = Qs, ss(Ks()))
          }));
          return () => {
            Qs(), ls()
          }
        }
      }
    }
    const Mf = {
        players: Af((function() {
          const ss = Os.f.ids(),
            Qs = {};
          for (const Ds of ss) {
            var fs, Ts, ws;
            Qs[Ds] = {
              name: null !== (fs = Os.f.getName(Ds)) && void 0 !== fs ? fs : null,
              ranks: null !== (Ts = Os.f.getSetting(Ds, "ranks")) && void 0 !== Ts ? Ts : Of,
              cosmetics: null !== (ws = (0, Os.i)(Ds)) && void 0 !== ws ? ws : null
            }
          }
          return {
            ids: ss,
            byId: Qs,
            localId: (0, Bs.e)()
          }
        }), {
          rereads: ss => "roster" !== ss.kind || ss.members || ss.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: Af((function() {
          const ss = {};
          for (const ws of Os.f.ids()) {
            var Qs, fs, Ts;
            ss[ws] = {
              colour: null !== (Qs = Os.f.getSetting(ws, "colorInLobbyLeaderboard")) && void 0 !== Qs ? Qs : null,
              values: null !== (fs = Os.f.getSetting(ws, "lobbyLeaderboardValues")) && void 0 !== fs ? fs : null,
              tags: null !== (Ts = Os.f.getSetting(ws, "lobbyLeaderboardTags")) && void 0 !== Ts ? Ts : null
            }
          }
          return ss
        }), {
          rereads: function(ss) {
            if ("roster" !== ss.kind) return "reset" === ss.kind;
            const {
              members: Qs,
              settings: fs
            } = ss;
            return Qs || fs.has("colorInLobbyLeaderboard") || fs.has("lobbyLeaderboardValues") || fs.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      yf = {
        cosmeticsUpdated: {
          watch: ss => (0, Os.e)((Qs => {
            if ("cosmetics" !== Qs.kind) return;
            const fs = (0, Bs.e)();
            ss(Qs.updates.map((ss => {
              let {
                uQ: Qs,
                IQ: Ts,
                pQ: ws
              } = ss;
              return {
                local: Qs === fs,
                IQ: Ts,
                pQ: ws
              }
            })))
          }))
        }
      };
    var ef = fs(4183),
      nf = fs(1921),
      Nf = fs(701),
      Gf = fs(43172);
    let jf = !1,
      Cf = null;
    const kf = {
      setShopOpen(ss) {
        var Qs;
        null === (Qs = (0, Ks.i)()) || void 0 === Qs || Qs.send(us.c.ShopMenuChanged, (0, us.N)(ss))
      },
      buyShopItem(ss) {
        var Qs;
        let {
          categoryKey: fs,
          itemKey: Ts,
          userInput: ws
        } = ss;
        null === (Qs = (0, Ks.i)()) || void 0 === Qs || Qs.send(us.c.ItemBought, {
          categoryKey: fs,
          itemKey: Ts,
          shopVersion: ns.b.get("_shopVersion"),
          userInput: ws
        })
      }
    };
    let hf = !1;
    var Zf = fs(5950);
    const Lf = cQ.A.LookFrozen | cQ.A.ClicksSuppressed;

    function df(ss, Qs) {
      var fs;
      null !== (fs = (0, Ks.i)()) && void 0 !== fs && fs.send(ss, Qs) || console.warn(`[bloxd-wasm-client] message ${ss} not sent: no live game or the core's command ring is full`)
    }(0, As.k)(rs.eb, (ss => {
      const Qs = (0, Is.e)(rs.eb, ss);
      void 0 !== Qs && vs.k.oU("setDiscordReportKey", Qs)
    }));
    const tf = {
      ignorePlayer(ss) {
        df(us.c.IgnoreUser, (0, us.y)({
          Zl: ss
        }))
      },
      reportPlayer(ss) {
        let {
          playerId: Qs,
          chatMsgId: fs,
          contextChatMsgIds: Ts,
          policy: ws,
          details: Ds
        } = ss;
        df(us.c.UserReport, (0, us.eb)({
          ZF: Qs,
          LF: fs,
          policy: ws,
          eK: Ds,
          dF: Ts
        }))
      },
      reportWorldCodeChat(ss) {
        let {
          chatMsgId: Qs,
          policy: fs,
          details: Ts
        } = ss;
        df(us.c.UserReport, (0, us.eb)({
          ZF: "",
          LF: Qs,
          policy: fs,
          eK: Ts,
          dF: []
        }))
      },
      requestDiscordReportKey(ss) {
        df(us.c.ReqDiscordReportKey, (0, us.I)(ss))
      },
      reportLobbyOrGame(ss) {
        let {
          target: Qs,
          policy: fs,
          details: Ts
        } = ss;
        "customGame" === Qs ? df(us.c.CustomGameReport, (0, us.t)({
          policy: fs,
          eK: Ts
        })) : df(us.c.LobbyReport, (0, us.A)({
          policy: fs,
          eK: Ts
        }))
      },
      updateMyCosmetic(ss) {
        df(us.c.UpdateMyCosmetic, (0, us.ab)(ss))
      },
      holdEmoteWheel(ss) {
        !ss || jQ ? (0, Zf.h)(Lf, ss ? Lf : 0) : vs.k.oU("requestEmoteWheelHoldRelease")
      }
    };
    var Jf = fs(43261),
      rf = fs(10664),
      uf = fs(41777);
    const If = [0, 0, 0],
      pf = [0, 0, 0],
      xf = [0, 0, 0],
      qf = {
        blockAtViewPoint(ss) {
          let {
            x: Qs,
            y: fs
          } = ss;
          const Ts = (0, Ks.i)();
          if (null === Ts || void 0 === Ts || !Ts.renderFrame.hasView) return null;
          const {
            renderFrame: ws,
            clientApi: Ds,
            api: ls
          } = Ts;
          let Fs = 0;
          return (0, uf.h)(((ss, Qs, fs) => (Fs = Ds.getBlockId(ss, Qs, fs), 0 !== Fs)), ws.cameraPosition, (0, uf.j)((ss => Ns.s.viewProj(ls.apiView, 0, ss)), Qs, fs, If), uf.e, pf, xf) ? {
            pos: [pf[0], pf[1], pf[2]],
            normal: [xf[0], xf[1], xf[2]],
            name: (0, rf.g)(Fs)
          } : null
        }
      },
      mf = {
        setBlockHighlight(ss) {
          var Qs;
          null === (Qs = (0, Ks.i)()) || void 0 === Qs || Qs.setBlockHighlight(ss)
        }
      };
    var Vf = fs(2156),
      Ef = fs(38507),
      zf = fs(43153),
      Yf = fs(43265),
      gf = fs(2199),
      bf = fs(245);
    const Wf = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      Xf = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * Wf.fallbackRem,
        asked: new Set
      },
      Rf = 2e3,
      Pf = 4;
    let of = [], Sf = !1, sT = !1, QT = !1;
    const fT = new Set,
      TT = [];
    let wT = 0,
      DT = null;

    function KT() {
      return Sf && (0, Ef.j)()
    }

    function lT() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ts.gameBridge.latest("inventory");
      if (QT && !sT) {
        for (const fs of ss.player) {
          var Qs;
          if (null !== fs) FT(null !== (Qs = fs.icon) && void 0 !== Qs ? Qs : fs.name, Wf)
        }
        for (const ss of [...Ns.K, ...of]) FT(ss, Xf);
        UT()
      }
    }

    function FT(ss, Qs) {
      Qs.asked.has(ss) || fT.has(ss) || ("model" === Ts.gameBridge.lookup("itemIcon", ss).kind ? (Qs.asked.add(ss), TT.push({
        name: ss,
        slot: Qs
      })) : fT.add(ss))
    }

    function vT(ss) {
      of = ss, lT()
    }

    function UT() {
      !QT || sT || null !== DT || 0 === TT.length || wT >= Pf || (DT = (0, bf.c)((() => {
        DT = null;
        const ss = TT.shift();
        void 0 !== ss && QT && (wT++, async function(ss, Qs) {
          var fs, ws;
          if (await (0, Ef.q)(), !QT) return void Qs.asked.delete(ss);
          if (!(0, Ef.j)()) return void(sT = !0);
          const Ds = window.devicePixelRatio,
            Ks = null !== (fs = null === (ws = document.querySelector(Qs.icon)) || void 0 === ws ? void 0 : ws.getBoundingClientRect().width) && void 0 !== fs ? fs : 0,
            ls = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            Fs = Math.round((Ks > 0 ? Ks : Qs.fallbackRem * ls) * Ds);
          try {
            await Ts.gameBridge.query("blockIcon", {
              name: ss,
              size: Fs,
              lineWidth: (0, gf.b)(Ds)
            }) || Qs.asked.delete(ss)
          } catch {
            Qs.asked.delete(ss)
          }
        }(ss.name, ss.slot).finally((() => {
          wT--, UT()
        })), UT())
      }), {
        timeoutMs: Rf
      }))
    }
    var HT = fs(5542),
      aT = fs(5508),
      BT = fs(43267),
      OT = fs(4740),
      AT = fs(4746);
    let MT = null,
      yT = null;

    function eT(ss) {
      const Qs = ss.startsWith(AT.k),
        [fs, Ts = fs, ws = fs] = (Qs ? ss.slice(AT.k.length) : ss).split(AT.g);
      return {
        top: fs,
        left: Ts,
        right: ws,
        half: Qs
      }
    }

    function nT(ss) {
      const Qs = null === MT ? void 0 : (0, OT.e)(ss),
        fs = void 0 === Qs ? 0 : MT.codes[Qs];
      return 0 === fs ? void 0 : MT.pool[fs - 1]
    }
    var NT = fs(4736),
      cT = fs(5501),
      GT = fs(5533),
      jT = fs(38090),
      CT = fs(38099);
    const kT = "item:";
    let hT = null,
      ZT = null,
      LT = null,
      dT = null,
      tT = !1,
      JT = !1;

    function rT() {
      return JT || (JT = !0, (0, GT.j)().then((ss => {
        ss && (0, Vf.c)()
      }))), LT ??= Promise.all([(0, NT.f)(), (yT ??= fs.e(1).then((() => fs(65120))).then((ss => {
        let {
          BLOCK_FACE_RUNS: Qs,
          BLOCK_FACES: fs,
          MAX_FACE_ITEM_ID: Ts
        } = ss;
        MT = {
          codes: (0, AT.B)(Qs, Ts + 1),
          pool: fs.split(AT.s).map(eT)
        }
      }), (ss => {
        throw yT = null, ss
      })), yT), (0, CT.e)(), fs.e(227).then((() => fs(35737)))]).then((ss => {
        let [, , Qs, fs] = ss;
        Qs.followBundledTextures(), hT = Qs, ZT = fs, (0, Vf.c)()
      }), (ss => {
        LT = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", ss)
      })), LT
    }

    function uT(ss) {
      var Qs, fs;
      return null !== (Qs = null === (fs = (0, jT.h)()) || void 0 === fs ? void 0 : fs.textureUrl(ss)) && void 0 !== Qs ? Qs : hT.itemSpriteUrl(ss)
    }

    function IT(ss) {
      var Qs, fs;
      return null !== (Qs = null === (fs = (0, jT.h)()) || void 0 === fs ? void 0 : fs.textureUrl(ss)) && void 0 !== Qs ? Qs : hT.blockTextureUrl(ss)
    }

    function pT(ss) {
      var Qs;
      return null !== (Qs = (0, NT.e)(ss)) && void 0 !== Qs ? Qs : ss
    }

    function xT(ss, Qs) {
      var fs, Ts, ws;
      return null !== (fs = null !== (Ts = null !== (ws = IT(ss)) && void 0 !== ws ? ws : null === Qs || void 0 === Qs ? void 0 : Qs.rotated[ss]) && void 0 !== Ts ? Ts : null === Qs || void 0 === Qs ? void 0 : Qs.animated[ss]) && void 0 !== fs ? fs : hT.notFoundUrl()
    }

    function qT(ss) {
      return void 0 !== (0, OT.e)(ss) ? ss : /^[1-9][0-9]*$/.test(ss) ? (0, OT.h)(Number(ss)) : void 0
    }

    function mT(ss) {
      var Qs;
      if (ss.startsWith(kT)) {
        var fs;
        const Qs = (0, NT.e)(ss.slice(5));
        return null !== (fs = void 0 === Qs ? null : uT(Qs)) && void 0 !== fs ? fs : hT.notFoundUrl()
      }
      return null !== (Qs = hT.particleUrl(ss)) && void 0 !== Qs ? Qs : hT.notFoundUrl()
    }

    function iT(ss, Qs) {
      return "StairsBlock" === ss ? ss : Qs ? "SlabBlock" : "CubeBlock"
    }
    const VT = {
        async blockIcon(ss) {
          var Qs;
          let {
            name: Ts,
            size: ws,
            lineWidth: Ds
          } = ss;
          await rT();
          const Ks = null !== (Qs = qT(Ts)) && void 0 !== Qs ? Qs : Ts,
            ls = (0, GT.e)(Ks, ws, Ds);
          if (null !== ls) return ls;
          const Fs = nT(Ks),
            vs = (0, OT.e)(Ks),
            Us = void 0 === vs || null === ZT ? void 0 : ZT.itemTypeNameOf(vs);
          if (null === hT || void 0 === Fs) return "";
          const Hs = [Fs.top, Fs.left, Fs.right].some((ss => null === IT(ss))),
            as = Hs ? await (dT ??= fs.e(239).then((() => fs(35896))).then((ss => (tT && (tT = !1, (0, Vf.c)()), {
              rotated: ss.rotatedBlockTextures,
              animated: ss.animatedBlockTextures
            })), (ss => (dT = null, tT = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", ss), null))), dT) : null;
          if (Hs && null === as) return "";
          const Bs = {
              top: xT(Fs.top, as),
              left: xT(Fs.left, as),
              right: xT(Fs.right, as),
              itemType: iT(Us, Fs.half)
            },
            Os = (0, jT.g)(),
            As = 0 === Os ? Ks : `${Ks}#${Os}`;
          return (await (0, cT.b)()).drawBlockIconUrl(As, ws, Ds, (() => Bs))
        }
      },
      ET = {
        itemIcon: function(ss) {
          var Qs, fs, ws, Ds;
          if (null === hT) return rT(), Ts.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ss);
          if ((0, aT.k)(ss)) return {
            kind: "icon",
            url: null !== (fs = null !== (ws = null === (Ds = (0, jT.h)()) || void 0 === Ds ? void 0 : Ds.textureUrl(ss)) && void 0 !== ws ? ws : hT.ingameIconUrl(ss)) && void 0 !== fs ? fs : hT.notFoundUrl()
          };
          if (ss.startsWith(aT.d)) return {
            kind: "icon",
            url: mT(ss.slice(aT.d.length))
          };
          if (0 === (0, OT.k)()) return (0, BT.c)(), Ts.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ss);
          const Ks = null !== (Qs = qT(ss)) && void 0 !== Qs ? Qs : ss,
            ls = (0, OT.e)(Ks),
            Fs = void 0 === ls ? void 0 : ZT.itemTypeNameOf(ls);
          if (void 0 !== nT(Ks)) return {
            kind: "drawnBlock"
          };
          const vs = function(ss) {
            var Qs;
            return null !== (Qs = uT(pT(ss))) && void 0 !== Qs ? Qs : hT.notFoundUrl()
          }(Ks);
          if ((0, GT.i)(Ks) && ! function(ss) {
              const Qs = (0, jT.h)();
              return null !== Qs && (null !== Qs.textureUrl(pT(ss)) || (0, GT.b)(ss).some((ss => null !== Qs.modelUrl(ss))))
            }(Ks)) return {
            kind: "model",
            url: vs,
            drawn: (0, GT.g)(Ks)
          };
          if ("Gun" === Fs) return {
            kind: "gun",
            url: vs
          };
          if (void 0 !== ls && "GrayscaleArmour" === ZT.itemTypeOf(ls) || Object.hasOwn(HT.d, Ks)) {
            var Us;
            const Qs = null !== (Us = (0, HT.g)(ss)) && void 0 !== Us ? Us : (0, HT.g)(Ks);
            if (Qs) return {
              kind: "item",
              url: vs,
              tint: Qs
            }
          }
          return {
            kind: "item",
            url: vs
          }
        },
        hasIcon: function(ss) {
          return void 0 !== qT(ss) || (0, aT.k)(ss) || ss.startsWith(aT.d)
        },
        isItemName: function(ss) {
          return void 0 !== qT(ss)
        }
      };

    function zT() {
      (0, Ts.installPageSources)({
        commands: {
          ...Ts.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: zf.f,
          prewarmCreativeIcons: vT
        },
        queries: VT,
        lookups: {
          ...Ts.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...ET,
          vG: zf.c,
          drawCallStats: Yf.k,
          iconsDrawAhead: KT
        }
      }), (0, Vf.c)(), rT(), (0, rQ.isWebKit)() || (0, Ef.q)(), Sf || (Sf = !0, vs.k.subscribe("gameJoined", (() => {
        var ss;
        QT = !1, null === (ss = DT) || void 0 === ss || ss(), DT = null;
        for (const {
            name: Qs,
            slot: fs
          }
          of TT.splice(0)) fs.asked.delete(Qs)
      })), vs.k.subscribe("gamePlayable", (() => {
        QT = !0, lT()
      })), Ts.gameBridge.subscribe("inventory", lT), Ts.gameBridge.subscribe("itemIconsVersion", (() => {
        fT.clear(), lT()
      })))
    }
    var YT = fs(632),
      gT = fs(41781);

    function bT(ss) {
      if (null === ss || void 0 === ss || !ss.isCoreRunning) return null;
      const {
        api: Qs,
        chunks: fs,
        items: Ts,
        tables: ws
      } = ss;
      return {
        playerFeet() {
          const ss = Qs.oN(Qs.localId);
          return null !== ss && void 0 !== ss && ss.every(Number.isFinite) ? ss : null
        },
        chunkBlocks: ss => fs.isLoaded(ss[0], ss[1], ss[2]) ? (ss, Qs, Ts) => fs.hl(ss, Qs, Ts) : null,
        blockName: ss => ws.nameOfId(ss),
        inventory: () => ({
          slots: Ts.playerItems().map((ss => ss ? {
            name: ss.name,
            amount: ss.amount
          } : null)),
          heldSlot: Ts.selectedSlot
        }),
        nearby() {
          const fs = [];
          for (let ws = 0; ws < Qs.idStr.length; ws++) {
            var Ts;
            const Ds = Qs.idStr[ws],
              Ks = Qs.serverIds[ws],
              ls = Qs.kinds[ws];
            if (null === Ds || Qs.isLocal(Ks) || ls >>> Ns.c !== Ns.p.Lifeform) continue;
            const Fs = Qs.oN(Ks),
              vs = YT.j[ls & Ns.f];
            Fs && void 0 !== vs && fs.push({
              kind: "Player" === vs ? "player" : vs,
              name: null !== (Ts = ss.clientApi.getEntityName(Ds)) && void 0 !== Ts ? Ts : null,
              position: Fs
            })
          }
          return fs
        },
        droppedItems() {
          let ss = 0;
          for (let fs = 0; fs < Qs.idStr.length; fs++) null !== Qs.idStr[fs] && Qs.kinds[fs] >>> Ns.c === Ns.p.Item && ss++;
          return ss
        }
      }
    }
    const WT = {
        worldCodeAiChunk: ss => Promise.resolve((0, gT.c)(bT((0, Ks.i)()), ss)),
        worldCodeAiGameState: () => Promise.resolve((0, gT.e)(bT((0, Ks.i)())))
      },
      XT = function(ss) {
        const Qs = Bf(),
          Ts = Bf(),
          ws = new Set,
          Ds = new Set,
          Ks = () => {
            var Qs, fs;
            return null !== (Qs = null === (fs = ss.runtime()) || void 0 === fs ? void 0 : fs.currentViewer) && void 0 !== Qs ? Qs : null
          };
        let ls = null,
          Fs = null;
        const Us = (ss, Qs) => ({
            current: ss,
            watch(fs) {
              let Ts = ss();
              return Qs.add((() => {
                const Qs = ss();
                Qs !== Ts && (Ts = Qs, fs(Qs))
              }))
            }
          }),
          as = ss => ({
            watch: Qs => (ss.add(Qs), () => {
              ss.delete(Qs)
            })
          }),
          Bs = ss => {
            const Qs = Ks(),
              fs = null === Qs || void 0 === Qs ? void 0 : Qs.view;
            Qs && fs && Qs.seek(Math.max(0, Math.min(fs.totalTicks - 1, fs.kH + ss * Hs.Kd)))
          },
          Os = {
            replay: Us((() => {
              var ss;
              const Qs = Ks(),
                fs = null !== (ss = null === Qs || void 0 === Qs ? void 0 : Qs.view) && void 0 !== ss ? ss : null;
              return null === Qs || null === fs || fs.state === Hs.ud.None ? (ls = null, null) : (ls = (0, Ss.m)(ls, {
                id: Qs.id,
                kH: fs.kH,
                totalTicks: fs.totalTicks,
                qM: Hs.Kd,
                playing: fs.state === Hs.ud.Playing,
                speed: fs.speed,
                cameraMode: fs.cameraMode,
                freecam: "freecam" === fs.cameraMode
              }), ls)
            }), Qs),
            replayEdits: Us((() => {
              var ss;
              const Qs = Ks(),
                fs = null !== (ss = null === Qs || void 0 === Qs ? void 0 : Qs.view) && void 0 !== ss ? ss : null;
              return null === Qs || null === fs || fs.state === Hs.ud.None ? (Fs = null, null) : (Fs = (0, Ss.m)(Fs, {
                cameraKeyframes: [...Qs.keyframes],
                playbackMark: fs.mark,
                fileName: Qs.fileName,
                unsavedChanges: Qs.unsavedChanges,
                suggestSaveAs: Qs.suggestSaveAs
              }), Fs)
            }), Qs),
            replayRecorder: Us((() => {
              var Qs, fs;
              return null !== (Qs = null === (fs = ss.runtime()) || void 0 === fs ? void 0 : fs.recorder.current) && void 0 !== Qs ? Qs : Uf.e.states.replayRecorder.current()
            }), Ts),
            replayVideoExporting: {
              current: lf.b,
              watch: ss => (0, vs.m)("replayViewer|videoExportChanged", (() => {
                ss((0, lf.b)())
              }))
            }
          },
          As = {
            replayUiActionRequested: as(Ds),
            replayViewerRequested: as(ws)
          },
          Ms = ss => {
            for (const Qs of ws) Qs(ss)
          },
          ys = () => {
            var Ts;
            !0 === (null === (Ts = Ks()) || void 0 === Ts ? void 0 : Ts.isOpen) && Promise.all([fs.e(114), fs.e(80)]).then((() => fs(65108))).then((fs => {
              let {
                startWasmReplayVideoExport: Ts
              } = fs;
              return Ts({
                viewer: Ks,
                canvas: () => {
                  var Qs, fs;
                  return null !== (Qs = null === (fs = ss.canvas) || void 0 === fs ? void 0 : fs.call(ss)) && void 0 !== Qs ? Qs : null
                },
                watchViewer: Qs.add,
                requestViewer: Ms
              })
            }), (ss => {
              console.error("Couldn't load the video export", ss), vf.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((ss => {
              console.error("The video export failed", ss)
            }))
          },
          es = {
            replayAction(ss) {
              if ((0, lf.b)()) return;
              const Qs = Ks();
              switch (ss) {
                case "replaySkipBack":
                  Bs(-1);
                  break;
                case "replaySkipForward":
                  Bs(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== Qs && void 0 !== Qs && Qs.view && Qs.setSpeed((0, Kf.k)(Qs.view.speed, "replaySpeedUp" === ss ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === Qs || void 0 === Qs || Qs.addKeyframe()
              }
            },
            setReplayPlaying(ss) {
              var Qs, fs;
              (0, lf.b)() || (ss ? null === (Qs = Ks()) || void 0 === Qs || Qs.play() : null === (fs = Ks()) || void 0 === fs || fs.pause())
            },
            seekReplay(ss) {
              var Qs;
              let {
                kH: fs,
                ignorePlaybackMark: Ts
              } = ss;
              null === (Qs = Ks()) || void 0 === Qs || Qs.seek(fs, null !== Ts && void 0 !== Ts && Ts)
            },
            setReplayCameraMode(ss) {
              var Qs;
              null === (Qs = Ks()) || void 0 === Qs || Qs.setCameraMode(ss)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(ss) {
              var Qs;
              null === (Qs = Ks()) || void 0 === Qs || Qs.setKeyframe(ss)
            },
            moveReplayCameraKeyframe(ss) {
              var Qs;
              let {
                from: fs,
                to: Ts
              } = ss;
              null === (Qs = Ks()) || void 0 === Qs || Qs.moveKeyframe(fs, Ts)
            },
            deleteReplayCameraKeyframes(ss) {
              var Qs;
              let {
                start: fs,
                end: Ts
              } = ss;
              null === (Qs = Ks()) || void 0 === Qs || Qs.deleteKeyframes(fs, Ts)
            },
            setReplayPlaybackMark(ss) {
              var Qs;
              null === (Qs = Ks()) || void 0 === Qs || Qs.setMark(ss)
            },
            cropReplay(ss) {
              var Qs, fs;
              let {
                start: Ts,
                end: ws
              } = ss;
              return !(0, lf.b)() && (null !== (Qs = null === (fs = Ks()) || void 0 === fs ? void 0 : fs.crop(Ts, ws)) && void 0 !== Qs && Qs)
            },
            holdReplayForShaderPackFailure(ss) {
              const Qs = Ks();
              Qs && (Qs.holdForShaderPackFailure(), function(ss) {
                fs.e(133).then((() => fs(41284))).then((Qs => {
                  let {
                    shaderPackPage: fs
                  } = Qs;
                  fs.block(ss)
                })).catch((ss => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", ss)
                }))
              }(ss))
            },
            exportReplayVideo() {
              ys()
            },
            toggleRecording() {
              var Qs;
              null === (Qs = ss.runtime()) || void 0 === Qs || Qs.recorder.toggleRecording()
            },
            saveClip() {
              var Qs;
              null === (Qs = ss.runtime()) || void 0 === Qs || Qs.recorder.saveClip()
            },
            setRecorderPrefs(Qs) {
              var fs;
              let {
                clipping: Ts,
                clipSeconds: ws
              } = Qs;
              null === (fs = ss.runtime()) || void 0 === fs || fs.recorder.setPrefs(Ts, ws)
            },
            setReplayViewerOpen(Qs) {
              var fs;
              (0, eQ.f)(Qs) && (null === (fs = ss.runtime()) || void 0 === fs || fs.recorder.viewerShown(Qs))
            },
            recordFlyingMiddleText(Qs) {
              var fs;
              let {
                content: Ts,
                qs: ws,
                angle: Ds,
                Vs: Ks
              } = Qs;
              null === (fs = ss.runtime()) || void 0 === fs || fs.recorder.recordFlyingText(JSON.stringify(Ts), ws, Ds, Ks)
            },
            dragReplayCamera(Qs) {
              var fs;
              let {
                dx: Ts,
                dy: ws
              } = Qs;
              null === (fs = ss.freecam()) || void 0 === fs || fs.drag(Ts, ws)
            },
            moveReplayFreecam(Qs) {
              var fs;
              null === (fs = ss.freecam()) || void 0 === fs || fs.move(Qs)
            },
            holdReplayFreecamVertical(Qs) {
              var fs;
              let {
                action: Ts,
                Vl: ws
              } = Qs;
              null === (fs = ss.freecam()) || void 0 === fs || fs.holdVertical(Ts, ws)
            }
          },
          ns = ss => {
            var Qs;
            const fs = Ks(),
              Ts = null !== (Qs = null === fs || void 0 === fs ? void 0 : fs.view) && void 0 !== Qs ? Qs : null;
            Hf.has(ss) ? (ss => {
              for (const Qs of Ds) Qs(ss)
            })(ss) : af.has(ss) ? es.replayAction(ss) : "replayPlayPause" === ss ? fs && Ts && Ts.state !== Hs.ud.None && es.setReplayPlaying(Ts.state !== Hs.ud.Playing) : "replayChangeCameraMode" === ss ? null === fs || void 0 === fs || fs.cycleCameraMode() : "replayExit" === ss ? !0 === (null === fs || void 0 === fs ? void 0 : fs.inPlayback) && (0, pQ.i)((0, Ff.e)()) : "replayExportVideo" === ss && ys()
          };
        let Ns = !1;
        return {
          states: Os,
          events: As,
          commands: es,
          lookups: {
            replayCamera() {
              var Qs, fs, Ts;
              return !0 !== (null === (Qs = Ks()) || void 0 === Qs ? void 0 : Qs.isOpen) ? null : null !== (fs = null === (Ts = ss.cameraView) || void 0 === Ts ? void 0 : Ts.call(ss)) && void 0 !== fs ? fs : null
            },
            leaveGameReloadsPage() {
              var ss;
              return !0 === (null === (ss = Ks()) || void 0 === ss ? void 0 : ss.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var ss;
              const fs = !0 === (null === (ss = Ks()) || void 0 === ss ? void 0 : ss.inPlayback);
              fs !== Ns && (Ns = fs, vs.k.oU("connectedGameChanged")), Qs.fire()
            },
            recorderChanged: Ts.fire,
            keyDown: ss => {
              var Qs;
              switch (ss) {
                case "recordGame":
                  return void es.toggleRecording();
                case "recordClip":
                  return void((0, eQ.c)() || es.saveClip())
              }(0, lf.b)() || ("replayViewerOpen" !== ss ? ss.startsWith("replay") && ((0, eQ.c)() || !0 === (null === (Qs = Ks()) || void 0 === Qs ? void 0 : Qs.inPlayback)) && ns(ss) : Ms("toggle"))
            }
          }
        }
      }({
        runtime: ws.k,
        cameraView: () => {
          var ss;
          const Qs = null === (ss = (0, Ks.i)()) || void 0 === ss ? void 0 : ss.renderFrame;
          if (!Qs) return null;
          const [fs, Ts, ws] = Qs.cameraPosition, [Ds, ls, Fs] = Qs.cameraDirection;
          return {
            position: [fs, Ts, ws],
            direction: [Ds, ls, Fs]
          }
        },
        canvas: () => {
          var ss, Qs, fs;
          return null !== (ss = null === (Qs = (fs = (0, Ds.G)()).canvas) || void 0 === Qs ? void 0 : Qs.call(fs)) && void 0 !== ss ? ss : null
        },
        freecam: ws.j
      }),
      RT = {
        states: {
          ...HQ,
          ...AQ.j,
          ...XT.states,
          ...Mf,
          ...zs
        },
        events: {
          ...aQ,
          ...Ms,
          ...AQ.f,
          ...Zs.e,
          ...Jf.g,
          ...XT.events,
          ...yf,
          ...hs.i
        },
        commands: {
          ...ks,
          ...BQ,
          ...ys,
          ...AQ.d,
          ...SQ,
          ...tf,
          ...hs.e,
          ...mQ,
          ...XT.commands,
          ...kf,
          ...Ys,
          ...mf,
          ...MQ
        },
        queries: {
          ...AQ.h,
          ...WT
        },
        lookups: {
          ...OQ,
          ...xs,
          ...Jf.h,
          ...XT.lookups,
          ...Cs,
          ...Df,
          ...qf,
          ...gs
        }
      };

    function PT() {
      (0, ls.g)(As.o), (0, ws.o)(XT.feed), (0, Zs.i)(), sf || (sf = !0, (0, As.k)(rs.h, (ss => {
        const Qs = (0, Is.e)(rs.h, ss);
        "string" === typeof Qs && Promise.resolve().then((() => fs(5178))).then((ss => {
          let {
            onCosmeticPackGranted: fs
          } = ss;
          fs(Qs)
        }))
      })), (0, As.k)(rs.$, (ss => {
        const Qs = (0, Is.e)(rs.$, ss);
        "number" === typeof Qs && vs.k.oU("serverUpdating", Date.now() + Qs, !0)
      })), (0, As.k)(rs.H, (ss => {
        const Qs = (0, Is.e)(rs.H, ss);
        if ((0, Is.d)(Qs)) {
          const {
            iQ: ss,
            VQ: fs
          } = Qs;
          (0, PQ.e)({
            iQ: "string" === typeof ss ? ss : null,
            VQ: "string" === typeof fs ? fs : null
          })
        }
      })), (0, As.k)(Us.oc.NewUiRequest, (ss => {
        const Qs = (0, Is.h)(ss);
        (0, Is.d)(Qs) && "number" === typeof Qs.id && (0, Is.d)(Qs.clientParameters) && (0, oQ.f)(Qs.id, Qs.clientParameters)
      })), (0, As.k)(rs.V, (ss => {
        const Qs = (0, Is.e)(rs.V, ss);
        "number" === typeof Qs && (0, oQ.j)(Qs)
      })), (0, As.h)(oQ.b), (0, As.k)(Us.oc.UiRequestPopup, (ss => {
        const Qs = (0, Is.h)(ss);
        if ((0, Is.d)(Qs) && "number" === typeof Qs.id && ("string" === typeof Qs.text || (0, Is.d)(Qs.text) && "string" === typeof Qs.text.translationKey)) {
          const ss = Qs.id;
          (0, oQ.n)(ss, Qs.text, !0 === Qs.destructive, (Qs => {
            SQ.answerUiRequest({
              id: ss,
              vF: Qs
            })
          }))
        }
      })), (0, As.k)(Us.oc.TopRightHelper, (ss => {
        const Qs = (0, Is.h)(ss);
        void 0 !== Qs && vs.k.oU("TopRightHelper", Qs, !0)
      })), (0, As.k)(Us.oc.TaskProgress, (ss => {
        const Qs = (0, Is.h)(ss);
        (0, Is.d)(Qs) && "string" === typeof Qs.taskId && "number" === typeof Qs.progress && (0, RQ.d)({
          taskId: Qs.taskId,
          progress: Qs.progress
        })
      }))), hf || (hf = !0, (0, As.k)(rs.s, (ss => {
        const Qs = (0, Is.e)(rs.s, ss);
        (0, Is.d)(Qs) && vs.k.oU("showShopFromServer", {
          toggle: Qs.fK,
          TK: Qs.TK
        }, !0)
      })), (0, As.k)(Us.oc.OverShopInfo, (ss => {
        const Qs = (0, Is.h)(ss);
        (0, Is.d)(Qs) && vs.k.oU("overShopInfo", Qs.info, !0)
      })), (0, As.k)(Us.oc.ShowShopTutorial, (() => {
        vs.k.oU("showShopTutorial", null, !0)
      }))), jf || (jf = !0, (0, As.g)((() => {
        var ss;
        (0, ef.resetLeaveEvents)(), null === (ss = Cf) || void 0 === ss || ss(), Cf = (0, As.d)() ? (0, Nf.onVisitSessionGameServerConnected)(As.d) : null, (0, As.d)() || vs.k.fn()
      })), (0, As.k)(Us.oc.SetCookie, (ss => {
        const Qs = (0, Is.h)(ss),
          fs = (0, pQ.e)().gameNameWithVariation;
        (0, Is.d)(Qs) && "string" === typeof Qs.key && null !== fs && (0, nf.setCookie)(fs, Qs.key, Qs.value)
      })), (0, As.k)(Us.oc.LeaveValues, (ss => {
        const Qs = (0, Is.h)(ss);
        if ((0, Is.d)(Qs) && "string" === typeof Qs.leaveEventType) {
          const {
            leaveEventType: ss,
            category: fs,
            subCategory: Ts,
            value: ws
          } = Qs;
          (0, ef.updateLeaveValue)({
            leaveEventType: ss,
            category: fs,
            subCategory: Ts,
            value: ws
          })
        }
      })), (0, As.k)(Us.oc.CustomAnalyticsEvent, (ss => {
        const Qs = (0, Is.h)(ss);
        if ((0, Is.d)(Qs) && "string" === typeof Qs.cat1) {
          const {
            cat1: ss,
            cat2: fs,
            cat3: Ts,
            value: ws
          } = Qs;
          (0, ef.logCustomAnalyticsEvent)({
            cat1: ss,
            cat2: fs,
            cat3: Ts,
            value: ws
          })
        }
      })), (0, As.k)(Us.oc.ProgressionEvent, (ss => {
        const Qs = (0, Is.h)(ss);
        if ((0, Is.d)(Qs)) {
          const {
            type: ss,
            location1: fs,
            location2: Ts,
            location3: ws,
            score: Ds
          } = Qs;
          (0, ef.logProgressionEvent)({
            type: ss,
            location1: fs,
            location2: Ts,
            location3: ws,
            score: Ds
          })
        }
      })), (0, As.k)(Us.oc.ResourceEvent, (ss => {
        const Qs = (0, Is.h)(ss);
        if ((0, Is.d)(Qs)) {
          const {
            type: ss,
            resourceType: fs,
            amount: Ts,
            category: ws,
            itemName: Ds
          } = Qs;
          (0, ef.logResourceEvent)({
            type: ss,
            resourceType: fs,
            amount: Ts,
            category: ws,
            itemName: Ds
          })
        }
      })), (0, As.k)(Us.oc.LeaderboardResponse, (ss => {
        const Qs = (0, Is.h)(ss);
        if ((0, Is.d)(Qs)) {
          const {
            category: ss,
            timeframe: fs,
            data: Ts
          } = Qs;
          vs.k.oU("leaderboardResponse", {
            category: ss,
            timeframe: fs,
            data: Ts
          })
        }
      })), (0, As.k)(rs.A, (ss => {
        const Qs = (0, Is.e)(rs.A, ss);
        "string" === typeof Qs && (0, Gf.e)(ss.conn, Qs)
      })), (0, As.k)(rs.D, (ss => {
        const Qs = (0, Is.e)(rs.D, ss);
        "string" === typeof Qs && console.error(`[logErrorToConsole]: ${Qs}`)
      }))), ms(), (0, Jf.b)(), qQ || (qQ = !0, (0, As.k)(rs.g, (ss => {
        const Qs = (0, Is.e)(rs.g, ss);
        void 0 !== Qs && (0, xQ.l)(Qs)
      }))), XQ(), tQ(), Xs || (Xs = !0, (0, Ds.t)(Rs)), Ts.gameBridge.attach(RT), zT()
    }
  },
  38099: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      e: () => ls
    });
    var Ts = fs(38108);
    let ws = null,
      Ds = null;

    function Ks() {
      return ws ??= fs.e(75).then((() => fs(43409))).catch((ss => {
        throw ws = null, ss
      })), ws
    }

    function ls() {
      return Ds ??= Promise.all([Ks(), (0, Ts.g)()]).then((ss => {
        let [Qs] = ss;
        return Qs
      }), (ss => {
        throw Ds = null, ss
      })), Ds
    }
  },
  38127: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ws
    });
    const Ts = {
      wait: function(ss) {
        return new Promise((Qs => {
          setTimeout(Qs, ss)
        }))
      },
      stallMs: 2e4
    };
    class ws {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ts;
        this.url = ss, this.options = Qs, this.timing = fs, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ss
      }
      ready() {
        if (null === this.fetched) {
          const ss = new AbortController;
          this.fetchAbort = ss, this.fetched = this.fetchWithRetries(ss.signal).then((Qs => (this.fetchAbort === ss && (this.fetchAbort = null), Qs)))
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
        for (let Qs = 0;; Qs++) {
          const fs = new URL(this.url);
          if (Qs > 0 && fs.searchParams.set("cache-bust", `${Date.now()}-${Qs}`), await this.fetchWhole(fs, ss)) return this.scriptUrl = fs, !0;
          if (Qs >= 3 || ss.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Qs), ss.aborted) return !1
        }
      }
      async fetchWhole(ss, Qs) {
        const fs = new AbortController;
        let Ts;
        const ws = () => {
            clearTimeout(Ts), Ts = setTimeout((() => {
              fs.abort()
            }), this.timing.stallMs)
          },
          Ds = () => {
            fs.abort()
          };
        Qs.addEventListener("abort", Ds, {
          once: !0
        }), ws();
        try {
          var Ks;
          const Qs = await fetch(ss, {
            signal: fs.signal
          });
          if (!Qs.ok) return !1;
          const Ts = null === (Ks = Qs.body) || void 0 === Ks ? void 0 : Ks.getReader();
          if (!Ts) return !1;
          for (;;) {
            const {
              done: ss
            } = await Ts.read();
            if (ss) return !0;
            ws()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Ts), Qs.removeEventListener("abort", Ds)
        }
      }
    }
  },
  39026: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts
    });
    const Ts = {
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
  41114: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts,
      d: () => ws
    });
    const Ts = ["description", "label"];

    function ws(ss) {
      const Qs = ss.type;
      return {
        type: Qs,
        params: ss[Qs]
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);