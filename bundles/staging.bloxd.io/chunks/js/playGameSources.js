export const id = 60;
export const ids = [60];
export const modules = {
  44221: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Gt,
      i: () => At,
      j: () => Rt
    });
    const Lt = 6e3;

    function Rt(tt, pt) {
      return [Math.floor(tt[0] / pt) * pt, Math.floor(tt[1] / pt) * pt, Math.floor(tt[2] / pt) * pt]
    }

    function At(tt) {
      const pt = (null !== tt && void 0 !== tt ? tt : "").match(/-?\d+(?:\.\d+)?/g);
      return pt && pt.length >= 3 ? [Number(pt[0]), Number(pt[1]), Number(pt[2])] : null
    }

    function bt(tt, pt) {
      return tt === pt ? String(tt) : `${tt}-${pt}`
    }

    function Ut(tt, pt, ht, Lt) {
      const Rt = [];
      let At = new Map;
      for (let bt = tt[2]; bt < tt[2] + pt; bt++) {
        const Ut = new Map;
        let Gt = tt[0];
        for (; Gt < tt[0] + pt;) {
          const Rt = Lt(Gt, ht, bt);
          let et = Gt;
          for (; et + 1 < tt[0] + pt && Lt(et + 1, ht, bt) === Rt;) et++;
          if (null !== Rt) {
            const tt = `${Gt} ${et} ${Rt}`,
              pt = At.get(tt);
            pt ? (pt.z1 = bt, At.delete(tt), Ut.set(tt, pt)) : Ut.set(tt, {
              x0: Gt,
              x1: et,
              z0: bt,
              z1: bt,
              name: Rt
            })
          }
          Gt = et + 1
        }
        Rt.push(...At.values()), At = Ut
      }
      return Rt.push(...At.values()), Rt.sort(((tt, pt) => tt.z0 - pt.z0 || tt.x0 - pt.x0)).map((tt => `x${bt(tt.x0,tt.x1)} z${bt(tt.z0,tt.z1)} ${tt.name}`))
    }

    function Gt(tt, pt, ht, Rt) {
      let At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Lt;
      const Gt = [tt[0] + pt - 1, tt[1] + pt - 1, tt[2] + pt - 1],
        et = null !== Rt && Rt.every(((pt, ht) => Math.floor(pt) >= tt[ht] && Math.floor(pt) <= Gt[ht])),
        kt = [`The chunk from ${tt.join(" ")} to ${Gt.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== Rt && kt.push(`The player's feet are at ${Rt.map(Math.floor).join(" ")}, ${et?"in this chunk":"outside this chunk"}.`);
      const mt = [];
      for (let Lt = tt[1]; Lt <= Gt[1]; Lt++) {
        const Rt = Ut(tt, pt, Lt, ht).join("; "),
          At = mt[mt.length - 1];
        (null === At || void 0 === At ? void 0 : At.boxes) === Rt ? At.to = Lt : mt.push({
          from: Lt,
          to: Lt,
          boxes: Rt
        })
      }
      const Tt = mt.filter((tt => "" !== tt.boxes));
      0 === Tt.length && kt.push("It is all air.");
      let Ot = kt.join("\n").length;
      for (const Lt of Tt) {
        const tt = `y${bt(Lt.from,Lt.to)}: ${Lt.boxes}`;
        if (Ot += tt.length + 1, Ot > At) {
          kt.push(`Cut short: the layers from y${Lt.from} up aren't shown, as there are too many blocks.`);
          break
        }
        kt.push(tt)
      }
      return kt.join("\n")
    }
  },
  11419: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt
    });
    var Lt = ht(22);

    function Rt() {
      return !Lt.b.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  41072: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt,
      d: () => At,
      h: () => Rt
    });
    const Lt = [.25, .5, 1, 2, 4, 8, 16];

    function Rt(tt, pt) {
      const ht = Lt;
      let Rt = ht.indexOf(tt);
      return -1 === Rt && (Rt = ht.findIndex((pt => pt >= tt)), -1 === Rt && (Rt = ht.length - 1)), "up" === pt ? ht[Math.min(Rt + 1, ht.length - 1)] : ht[Math.max(Rt - 1, 0)]
    }

    function At(tt) {
      return tt <= Lt[0]
    }

    function bt(tt) {
      return tt >= Lt[Lt.length - 1]
    }
  },
  43409: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      c: () => bt
    });
    var Lt = ht(26);
    let Rt = !1;

    function At() {
      return Rt
    }

    function bt(tt) {
      Rt !== tt && (Rt = tt, Lt.m.bm("replayViewer|videoExportChanged"))
    }
  },
  40530: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      e: () => bt,
      h: () => Ut
    });
    let Lt = !1;
    const Rt = [];

    function At() {
      return Lt
    }

    function bt(tt) {
      if (Lt === tt) return !1;
      Lt = tt;
      for (const pt of Rt) pt();
      return !0
    }

    function Ut(tt) {
      Rt.push(tt)
    }
  },
  43366: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At
    });
    var Lt = ht(26),
      Rt = ht(2419);

    function At(tt) {
      let {
        taskId: pt,
        progress: ht
      } = tt;
      const Lt = Rt.d.get("_tasks");
      null !== Lt && void 0 !== Lt && Lt[pt] && Rt.d.apply({
        _tasks: {
          ...Lt,
          [pt]: {
            ...Lt[pt],
            progress: ht
          }
        }
      })
    }
    Lt.m.subscribe("clientTaskProgress", (tt => {
      At(tt)
    }))
  },
  11334: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ut,
      f: () => At,
      j: () => bt,
      n: () => Gt
    });
    var Lt = ht(2419);

    function Rt() {
      var tt, pt;
      return null !== (tt = null === (pt = Lt.d.get("_spectatorHud")) || void 0 === pt ? void 0 : pt.watchingId) && void 0 !== tt ? tt : null
    }

    function At() {
      return null !== Rt()
    }

    function bt(tt) {
      return function() {
        At() || tt(...arguments)
      }
    }

    function Ut(tt, pt) {
      if (null === tt || void 0 === tt) return !1;
      const ht = Rt();
      return null === ht ? pt(tt) : `${tt}` === `${ht}`
    }

    function Gt(tt) {
      let pt = Rt();
      return Lt.d.subscribe("_spectatorHud", (() => {
        const ht = Rt();
        ht !== pt && (pt = ht, tt(ht))
      }))
    }
  },
  44189: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => ft,
      f: () => it,
      i: () => mt,
      m: () => Ot,
      o: () => rt,
      p: () => kt,
      q: () => Gt,
      r: () => Tt,
      t: () => qt
    });
    var Lt = ht(3953),
      Rt = ht(2419);

    function At(tt) {
      return (0, Lt.g)(Rt.d.get("_spectatorHud"), tt, Rt.d.get(tt))
    }
    var bt = ht(26),
      Ut = ht(2429);
    const Gt = (0, Ut.i)((function() {
        var tt, pt, ht, Lt;
        return {
          health: null !== (tt = At("_health")) && void 0 !== tt ? tt : null,
          maxHealth: null !== (pt = At("_totalMaxHealth")) && void 0 !== pt ? pt : null,
          shield: null !== (ht = At("_shield")) && void 0 !== ht ? ht : null,
          maxShield: null !== (Lt = At("maxShield")) && void 0 !== Lt ? Lt : null
        }
      }), [], (0, Ut.g)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      et = [{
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

    function kt(tt, pt) {
      return et[(tt ? 2 : 0) + (pt ? 1 : 0)]
    }
    const mt = (0, Ut.i)((function() {
      var tt;
      return null !== (tt = At("_aura")) && void 0 !== tt ? tt : null
    }), [], (0, Ut.g)("_aura", "_spectatorHud"));

    function Tt(tt) {
      return {
        watch: pt => (0, bt.o)("shotPlayer", (ht => {
          let {
            playerId: Lt,
            damage: Rt,
            wasCrit: At,
            LO: bt
          } = ht;
          tt(Lt) && pt({
            damage: Rt,
            wasCrit: At,
            LO: bt
          })
        }))
      }
    }

    function Ot(tt) {
      return (0, Ut.b)("chat", (pt => {
        let {
          serverChatMsgId: ht,
          worldCodeLineId: Lt,
          content: Rt,
          chatterEId: At,
          chatterObjectsToReplay: bt
        } = pt;
        return {
          serverChatMsgId: null !== ht && void 0 !== ht ? ht : null,
          worldCodeLineId: null !== Lt && void 0 !== Lt ? Lt : null,
          content: Rt,
          author: At ? tt(At) : null,
          hiddenFromReplay: !0 === bt
        }
      }))
    }
    const rt = (0, Ut.b)("chatRemoved");
    class ft {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const ht = this.shown;
        return tt !== this.needed && (this.needed = tt, this.neededSince = pt, null === tt && (this.shown = null)), this.shown !== this.needed && pt - this.neededSince > 200 && (this.shown = this.needed), this.shown !== ht
      }
    }

    function Kt(tt) {
      return [{
        translationKey: `touchKeys:${tt}`
      }]
    }
    const it = {
      open: Kt("open"),
      close: Kt("close"),
      milk: Kt("milk"),
      shear: Kt("shear"),
      tame: Kt("tame"),
      feed: Kt("feed"),
      ride: Kt("ride")
    };

    function qt(tt) {
      return [{
        translationKey: "touchKeys:tameWith"
      }, " ", {
        icon: tt
      }]
    }
  },
  39932: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut,
      d: () => bt
    });
    var Lt = ht(5683);
    let Rt = null,
      At = null;

    function bt() {
      return At ??= ht.e(276).then((() => ht(39743))).then((tt => {
        let {
          ITEM_SPRITES: pt,
          ITEM_SPRITES_WITHOUT_FILE: ht,
          ITEM_FILES_WITHOUT_SPRITE: At
        } = tt;
        Rt = function(tt, pt, ht) {
          const Rt = new Set,
            At = (0, Lt.p)(pt);
          let bt = 0;
          for (const [Lt, Ut] of tt.entries()) Lt === At[bt] ? bt++ : Rt.add(Ut);
          if ("" !== ht)
            for (const Ut of ht.split(Lt.m)) Rt.add(Ut);
          return Rt
        }(pt.split(Lt.m), ht, At)
      }), (tt => {
        throw At = null, tt
      })), At
    }

    function Ut(tt) {
      var pt, ht;
      return null !== (pt = null === (ht = Rt) || void 0 === ht ? void 0 : ht.has(tt)) && void 0 !== pt && pt
    }
  },
  44207: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt,
      d: () => At,
      f: () => Rt
    });
    const Lt = 128;

    function Rt(tt, pt, ht, Lt) {
      const Rt = 2 * pt - 1,
        At = 1 - 2 * ht,
        bt = tt(0) - Rt * tt(3),
        Ut = tt(4) - Rt * tt(7),
        Gt = tt(8) - Rt * tt(11),
        et = tt(1) - At * tt(3),
        kt = tt(5) - At * tt(7),
        mt = tt(9) - At * tt(11);
      Lt[0] = Ut * mt - Gt * kt, Lt[1] = Gt * et - bt * mt, Lt[2] = bt * kt - Ut * et;
      const Tt = Lt[0] * tt(3) + Lt[1] * tt(7) + Lt[2] * tt(11) < 0 ? -1 : 1,
        Ot = Math.hypot(Lt[0], Lt[1], Lt[2]) * Tt;
      return Lt[0] /= Ot, Lt[1] /= Ot, Lt[2] /= Ot, Lt
    }

    function At(tt, pt, ht, Lt, Rt, At) {
      const bt = [Math.floor(pt[0]), Math.floor(pt[1]), Math.floor(pt[2])],
        Ut = [0, 0, 0],
        Gt = [1 / 0, 1 / 0, 1 / 0],
        et = [1 / 0, 1 / 0, 1 / 0];
      for (let Tt = 0; Tt < 3; Tt++) Ut[Tt] = Math.sign(ht[Tt]), 0 !== Ut[Tt] && (et[Tt] = Math.abs(1 / ht[Tt]), Gt[Tt] = (bt[Tt] + (Ut[Tt] > 0 ? 1 : 0) - pt[Tt]) / ht[Tt]);
      let kt = 0,
        mt = Math.abs(ht[0]) > Math.abs(ht[1]) ? 0 : 1;
      for (Math.abs(ht[2]) > Math.abs(ht[mt]) && (mt = 2); kt <= Lt;) {
        if (tt(bt[0], bt[1], bt[2])) return Rt[0] = bt[0], Rt[1] = bt[1], Rt[2] = bt[2], At[0] = 0, At[1] = 0, At[2] = 0, At[mt] = -Ut[mt], !0;
        mt = Gt[0] < Gt[1] ? 0 : 1, Gt[2] < Gt[mt] && (mt = 2), kt = Gt[mt], bt[mt] += Ut[mt], Gt[mt] += et[mt]
      }
      return !1
    }
  },
  37243: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => rt,
      g: () => Ot,
      h: () => kt,
      k: () => mt,
      o: () => Gt,
      s: () => et,
      v: () => Ut
    });
    var Lt = ht(2792),
      Rt = ht(26);
    const At = {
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

    function bt() {
      return (0, Lt.m)("frame")
    }

    function Ut(tt, pt) {
      if (!bt()) return pt();
      const ht = performance.now();
      try {
        return pt()
      } finally {
        const pt = performance.now() - ht;
        At[tt] += pt, At.maxMs = Math.max(At.maxMs, pt)
      }
    }

    function Gt(tt) {
      bt() && (tt ? At.modelPageDraws++ : At.pageDraws++)
    }

    function et() {
      bt() && At.workerDraws++
    }

    function kt() {
      bt() && At.workerAskedMs < 0 && (At.workerAskedMs = performance.now())
    }

    function mt() {
      bt() && At.workerStartedMs < 0 && (At.workerStartedMs = performance.now())
    }
    let Tt = null;

    function Ot() {
      return Tt
    }

    function rt() {
      return {
        ...At
      }
    }
    Rt.m.subscribe("gameJoined", (() => {
      bt() && (At.maxMs = 0, Tt = {
        atJoin: rt(),
        joinedMs: performance.now()
      })
    }))
  },
  40380: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => lt,
      d: () => Xt,
      e: () => Yt,
      f: () => It,
      i: () => Bt
    });
    var Lt = ht(914),
      Rt = ht(97);
    const At = new(ht(39773).d)(new URL(ht.p + ht.u(3), ht.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var bt = ht(1166),
      Ut = ht(2703),
      Gt = ht(37243);
    const et = 1e4,
      kt = 3e4;
    let mt = null,
      Tt = null,
      Ot = null,
      rt = !1,
      ft = 0;
    const Kt = new Map;
    let it = null;
    const qt = new Map,
      ot = new Map;

    function It(tt) {
      const pt = new Promise(((pt, ht) => {
        const Lt = new Image;
        Lt.crossOrigin = "anonymous", Lt.fetchPriority = "high", Lt.onload = () => {
          pt(Lt)
        }, Lt.onerror = () => {
          ht(new Error(`A block icon's texture did not load: ${tt.slice(0,100)}`))
        }, Lt.src = tt
      }));
      return (0, Ut.i)(pt)
    }

    function Qt(tt) {
      var pt, ht;
      rt || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${tt}`), rt = !0, null === (pt = mt) || void 0 === pt || pt.terminate(), mt = null, Tt = null, qt.clear(), ot.clear();
      for (const Lt of Kt.values()) Lt(null);
      Kt.clear(), null === (ht = it) || void 0 === ht || ht()
    }

    function Yt() {
      return null !== Tt
    }

    function Bt() {
      return (0, Gt.h)(), Ot ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === Lt.c.ios_icon_worker_v1 && (0, Rt.isWebKit)()) return;
        try {
          mt = await async function() {
            return await At.ready(), At.start()
          }()
        } catch (Ut) {
          return void Qt(`did not start (${String(Ut)})`)
        }
        let tt = () => {};
        const pt = new Promise((pt => {
          tt = pt
        }));
        mt.onmessage = pt => {
          let {
            data: ht
          } = pt;
          if ("started" === ht.type) Tt = mt, (0, Gt.k)(), tt();
          else if ("failed" === ht.type) Qt(`failed a draw (${ht.message})`);
          else {
            var Lt;
            const tt = Kt.get(ht.id);
            tt && ((0, Gt.s)(), tt(ht.url), Kt.delete(ht.id)), null === (Lt = it) || void 0 === Lt || Lt()
          }
        }, mt.onerror = pt => {
          pt.preventDefault(), Qt(`stopped (${pt.message||"its script did not load or run"})`), tt()
        };
        const ht = `did not start in ${kt/1e3} s`;
        await (0, bt.l)(pt, kt, ht).catch((() => {
          Qt(ht)
        }))
      }(), Ot
    }

    function Dt() {
      if (null !== it || 0 === Kt.size) return;
      const tt = new Promise((tt => {
          it = tt
        })),
        pt = `did not answer in ${et/1e3} s`;
      (0, bt.l)(tt, et, pt).then((() => {
        it = null, Dt()
      }), (() => {
        it = null, Qt(pt)
      }))
    }

    function Mt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      tt.postMessage(pt, ht)
    }

    function Ct(tt, pt, ht, Lt) {
      let Rt = pt.get(ht);
      return void 0 === Rt && (Rt = Lt().then((async pt => {
        let {
          image: ht,
          request: Lt
        } = pt;
        try {
          const pt = await createImageBitmap(ht);
          Mt(tt, Lt(pt), [pt])
        } catch (Rt) {
          Qt(`could not take an image (${String(Rt)})`)
        }
      })), Rt.catch((() => {
        pt.get(ht) === Rt && pt.delete(ht)
      })), pt.set(ht, Rt)), Rt
    }
    async function jt(tt, pt) {
      Bt();
      const ht = Tt;
      if (null === ht) return null;
      if (await tt(ht), Tt !== ht) return null;
      const Lt = ++ft;
      return new Promise((tt => {
        Kt.set(Lt, tt), Mt(ht, pt(Lt)), Dt()
      }))
    }

    function lt(tt, pt, ht) {
      return jt((pt => Promise.all([tt.top, tt.left, tt.right].map((tt => function(tt, pt) {
        return Ct(tt, qt, pt, (async () => ({
          image: await It(pt),
          request: tt => ({
            type: "texture",
            url: pt,
            bitmap: tt
          })
        })))
      }(pt, tt))))), (Lt => ({
        type: "draw",
        id: Lt,
        ...tt,
        size: pt,
        outlineWidth: ht
      })))
    }

    function Xt(tt, pt, ht, Lt) {
      return jt((ht => function(tt, pt, ht) {
        return Ct(tt, ot, pt, (async () => {
          const {
            texture: tt,
            ...Lt
          } = await ht();
          return {
            image: await It(tt),
            request: tt => ({
              type: "model",
              name: pt,
              bitmap: tt,
              geometry: Lt
            })
          }
        }))
      }(ht, tt, pt)), (pt => ({
        type: "drawModel",
        id: pt,
        name: tt,
        size: ht,
        outlineWidth: Lt
      })))
    }
  },
  44183: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt
    });
    var Lt = ht(2345);

    function Rt(tt, pt, ht) {
      return (0, Lt.g)(tt, pt) < ht
    }
  },
  42600: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Lt,
      c: () => Rt
    });
    const Lt = 100;
    class Rt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = tt
      }
      read(tt, pt, ht) {
        const Lt = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          Rt = Math.max(0, this.shown - Math.max(0, tt - Lt) / 1500);
        if (pt) {
          tt - this.lastBreakingAt > 200 && (this.breakingSince = tt), this.lastBreakingAt = tt;
          const pt = Math.min(1, Math.max(0, ht));
          this.shown = tt - this.breakingSince < this.settleMs ? Math.min(Rt, pt) : pt
        } else this.shown = Rt;
        return this.lastReadAt = tt, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  11327: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt
    });
    var Lt = ht(1466);

    function Rt(tt, pt) {
      var ht, Rt;
      try {
        const ht = (0, Lt.d)();
        if ("function" === typeof ht) {
          const Lt = new ht(tt, pt);
          if (Lt.type === tt) return Lt
        }
      } catch {}
      const At = document.createEvent("Event");
      return At.initEvent(tt, null !== (ht = null === pt || void 0 === pt ? void 0 : pt.bubbles) && void 0 !== ht && ht, null !== (Rt = null === pt || void 0 === pt ? void 0 : pt.cancelable) && void 0 !== Rt && Rt), At
    }
  },
  40510: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Tt,
      f: () => kt,
      j: () => Ot,
      m: () => mt
    });
    var Lt = ht(432),
      Rt = ht(1033),
      At = ht(1040),
      bt = ht(39);
    const Ut = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Gt = "playSessionGameNameWithVariation",
      et = "wasMatchmakePlayer";

    function kt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h;
      (0, At.l)(tt, Ut)
    }

    function mt() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h).setItem(et, !0)
    }

    function Tt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h;
      return (0, At.e)(tt, Ut)
    }

    function Ot(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bt.h;
      const ht = (0, At.e)(pt, Ut),
        kt = function(tt) {
          const pt = tt.getItem(Gt);
          return "string" !== typeof pt ? null : pt
        }(pt),
        mt = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h).getItem(et)
        }(pt);
      let Tt;
      return Tt = null !== ht && null !== kt && (0, At.h)(pt, Ut) && function(tt, pt, ht) {
          const Rt = (0, Lt.gc)(tt),
            At = (0, Lt.gc)(pt),
            bt = (0, Lt._b)(tt),
            Ut = (0, Lt._b)(pt);
          return !(Rt !== At || !ht) || Rt === At && bt === Ut
        }(kt, tt, mt) ? ht : (0, Rt.c)(), (0, At.p)(pt, Ut, Tt), pt.setItem(Gt, tt),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h).removeItem(et)
        }(pt), Tt
    }
  },
  43356: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => kt
    });
    var Lt = ht(417),
      Rt = ht(118),
      At = ht(22),
      bt = ht(1605),
      Ut = ht(1613),
      Gt = ht(1847),
      et = ht(40510);

    function kt(tt) {
      let {
        ct: pt,
        zt: ht
      } = tt;
      const kt = null !== pt && void 0 !== pt ? pt : (0, Ut.d)().gameNameWithVariation;
      (0, Lt.G)(kt) && ((0, et.m)(), (0, bt.U)((() => {
        console.log("Received matchmaking order from game server to game", pt), (0, At.k)("inGameReplay"), (0, Gt.navigatePreserveSearch)((0, Rt.e)(kt, null !== ht && void 0 !== ht ? ht : void 0))
      }), "video_start"))
    }
  },
  43550: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At
    });
    var Lt = ht(26),
      Rt = ht(2363);

    function At(tt) {
      var pt, ht;
      const At = (0, Rt.n)(null !== (pt = null === (ht = Rt.v.toggleFreeCam) || void 0 === ht ? void 0 : ht[0]) && void 0 !== pt ? pt : null);
      Lt.m.bm("showBottomMessage", {
        message: `Free Camera ${tt?"Enabled":"Disabled"}${At?` - Press ${At} to toggle`:""}`,
        timeoutLength: 2e3,
        type: "Warning"
      })
    }
  },
  43353: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => kt,
      d: () => Gt,
      e: () => et,
      f: () => mt
    });
    var Lt = ht(2391),
      Rt = ht(26),
      At = ht(1631),
      bt = ht(1472);
    const Ut = new Map;

    function Gt(tt, pt) {
      Rt.m.bm("newUiRequest", {
        id: tt,
        clientParameters: pt
      }, !0)
    }

    function et(tt) {
      Rt.m.bm("removeUiRequest", tt, !0);
      const pt = Ut.get(tt);
      pt && (pt.tearDownNotification(), Ut.delete(tt))
    }

    function kt() {
      Rt.m.bm("clearUiRequests");
      for (const tt of Ut.values()) tt.tearDownNotification();
      Ut.clear()
    }

    function mt(tt, pt, ht, Rt) {
      const Gt = "string" === typeof pt ? {
          translationKey: pt
        } : pt,
        et = At.NotificationProvider.showPromptPopup({
          title: Gt.translationKey,
          textOpts: {
            title: (0, bt.h)(Gt.params, Lt.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: ht,
          unlockPointerKey: "uiRequestPopup"
        });
      Ut.set(tt, et), et.getResult().then((pt => {
        Ut.delete(tt), "notificationTornDown" !== pt && Rt(pt)
      }))
    }
  },
  44212: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => mt,
      d: () => Tt
    });
    var Lt = ht(864),
      Rt = ht(44221);
    const At = 20;

    function bt(tt) {
      return tt.map(Math.floor).join(" ")
    }

    function Ut(tt) {
      return null === tt.amount || 1 === tt.amount ? tt.name : `${tt.amount} ${tt.name}`
    }
    var Gt = ht(44228),
      et = ht(2419),
      kt = ht(1613);

    function mt(tt, pt) {
      if (!tt) return Gt.d;
      const ht = tt.playerFeet();
      if (!ht) return "The player isn't in the world yet, so no blocks can be seen.";
      const At = Lt.e.Bm,
        bt = (0, Rt.j)(null !== pt && void 0 !== pt ? pt : ht, At),
        Ut = tt.chunkBlocks(bt);
      return Ut ? (0, Rt.e)(bt, At, ((pt, ht, Lt) => {
        const Rt = Ut(pt, ht, Lt);
        return 0 === Rt ? null : tt.blockName(Rt).split("|")[0]
      }), ht) : `The chunk from ${bt.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${ht.map(Math.floor).join(" ")}.`
    }

    function Tt(tt) {
      var pt, ht, Lt;
      if (!tt) return Gt.f;
      const Rt = tt.playerFeet();
      if (!Rt) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: mt,
        heldSlot: Tt
      } = tt.inventory();
      return function(tt) {
        const pt = [];
        null !== tt.game && pt.push(`Game: ${tt.game}.`);
        const ht = null === tt.health ? "" : `, health ${Math.round(tt.health)}${null===tt.maxHealth?"":` of ${Math.round(tt.maxHealth)}`}`;
        pt.push(`The player (the creator) stands at ${bt(tt.position)}${ht}, ${tt.creative?"in":"not in"} creative mode.`);
        const Lt = tt.slots[tt.heldSlot];
        pt.push(Lt ? `Holding (slot ${tt.heldSlot}): ${Ut(Lt)}.` : `Holding nothing (slot ${tt.heldSlot} is empty).`);
        const Rt = tt.slots.flatMap(((tt, pt) => tt ? [`slot ${pt}: ${Ut(tt)}`] : []));
        pt.push(Rt.length > 0 ? `Inventory: ${Rt.join(", ")}.` : "Inventory: empty.");
        const Gt = pt => Math.hypot(pt.position[0] - tt.position[0], pt.position[1] - tt.position[1], pt.position[2] - tt.position[2]),
          et = [...tt.nearby].sort(((tt, pt) => Gt(tt) - Gt(pt)));
        if (0 === et.length) pt.push("No other players or mobs are near enough to see.");
        else {
          pt.push("Near them, nearest first:");
          for (const tt of et.slice(0, At)) {
            const ht = "player" === tt.kind ? `player "${tt.name||"?"}"` : tt.name && tt.name !== tt.kind ? `${tt.kind} "${tt.name}"` : tt.kind,
              Lt = Math.round(Gt(tt));
            pt.push(`- ${ht} at ${bt(tt.position)}, ${Lt} block${1===Lt?"":"s"} away`)
          }
          et.length > At && pt.push(`- and ${et.length-At} more further away`)
        }
        return tt.droppedItems > 0 && pt.push(`${tt.droppedItems} dropped item${1===tt.droppedItems?" is":"s are"} on the ground nearby.`), pt.join("\n")
      }({
        game: null !== (pt = (0, kt.d)().gameNameWithVariation) && void 0 !== pt ? pt : null,
        position: Rt,
        health: null !== (ht = et.d.get("_health")) && void 0 !== ht ? ht : null,
        maxHealth: null !== (Lt = et.d.get("_totalMaxHealth")) && void 0 !== Lt ? Lt : null,
        creative: !0 === et.d.get("creative"),
        heldSlot: Tt,
        slots: mt,
        nearby: tt.nearby(),
        droppedItems: tt.droppedItems()
      })
    }
  },
  45658: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      attachPlayGameSources: () => EL,
      playGameSources: () => aL
    });
    var Lt = ht(2391),
      Rt = ht(44344),
      At = ht(7131),
      bt = ht(40094),
      Ut = ht(45651),
      Gt = ht(44189),
      et = ht(26),
      kt = ht(7145),
      mt = ht(7139),
      Tt = ht(45455),
      Ot = ht(45470),
      rt = ht(45667),
      ft = ht(45463);
    (0, ft.m)(kt.wc.Chat, (tt => {
      if (tt.payloadKind !== mt.nc.Msgpack) return;
      const pt = function(tt) {
        if (null === tt || "object" !== typeof tt || !("content" in tt)) return null;
        const {
          chatMsgId: pt,
          worldCodeLineId: ht,
          content: Lt,
          chatterEId: Rt,
          chatterObjectsToReplay: At
        } = tt;
        return {
          serverChatMsgId: null !== pt && void 0 !== pt ? pt : void 0,
          worldCodeLineId: null !== ht && void 0 !== ht ? ht : void 0,
          content: Lt,
          chatterEId: void 0 === Rt || null === Rt ? void 0 : String(Rt),
          chatterObjectsToReplay: At
        }
      }((0, Tt.c)(tt.payload));
      null !== pt && et.m.bm("chat", pt, !0)
    })), (0, ft.m)(kt.wc.ChatRemoved, (tt => {
      if (tt.payloadKind === mt.nc.Msgpack) {
        const {
          chatMsgId: pt
        } = (0, Tt.c)(tt.payload);
        et.m.bm("chatRemoved", pt, !0)
      }
    }));
    const Kt = {
        chatReceived: (0, Gt.m)((function(tt) {
          var pt, ht, Lt;
          return {
            id: tt,
            name: null !== (pt = rt.c.getName(tt)) && void 0 !== pt ? pt : null,
            local: (0, Ot.f)() === tt,
            profileEffect: null !== (ht = null === (Lt = (0, rt.g)(tt)) || void 0 === Lt ? void 0 : Lt.profileEffect) && void 0 !== ht ? ht : null
          }
        })),
        chatRemoved: Gt.o
      },
      it = {
        sendChatMessage(tt) {
          var pt, ht;
          let {
            Jk: Lt,
            channelName: Rt
          } = tt;
          return null !== (pt = null === (ht = (0, bt.k)()) || void 0 === ht ? void 0 : ht.clientApi.sendChat(Lt, Rt)) && void 0 !== pt && pt
        }
      };
    var qt = ht(864),
      ot = ht(2419),
      It = ht(45426),
      Qt = ht(44183);
    const Yt = [0, 0, 0],
      Bt = {
        codeBlockClickable(tt) {
          var pt;
          const ht = (0, bt.k)();
          if (null === ht || void 0 === ht || !ht.isSessionLive) return !1;
          const Lt = ht.api;
          if (0 !== (It.y.playerFlags(Lt.apiView, 0) & It.Td.Crouching)) return !1;
          const Rt = Lt.queries.directorEntity(Lt.localId) >= It.Fb.BYTES ? Lt.memoryData(Lt.scratch(), It.Fb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === Rt) return !1;
          for (let At = 0; At < 3; At++) Yt[At] = It.Fb.feet(Rt, 0, At);
          return Yt[1] += It.Fb.eyeHeight(Rt, 0), (0, Qt.d)(Yt, tt, null !== (pt = ot.d.get("blockReach")) && void 0 !== pt ? pt : qt.e.Ci)
        }
      },
      Dt = {
        clickCodeBlock(tt) {
          var pt;
          null === (pt = (0, bt.k)()) || void 0 === pt || pt.clickCodeBlock(tt)
        }
      };
    var Mt = ht(45440),
      Ct = ht(45670),
      jt = ht(741),
      lt = ht(43370),
      Xt = ht(7129),
      st = ht(45445),
      dt = ht(45432),
      Wt = ht(45451);

    function ut(tt) {
      if (null === tt) return null;
      const pt = [];
      for (const ht of tt) {
        const tt = Object.keys(ht)[0];
        if ("St" === tt) {
          const {
            str: tt,
            style: Lt,
            clickableUrl: Rt
          } = ht.St, At = Object.keys(tt)[0], bt = tt[At];
          "string" !== At && "styledEntityName" !== At && "styledTranslatedText" !== At || pt.push({
            str: bt,
            style: Lt,
            clickableUrl: Rt
          })
        } else pt.push(ht[tt])
      }
      return pt
    }
    const Pt = {
      screenPos(tt) {
        var pt, ht;
        return null !== (pt = null === (ht = (0, bt.k)()) || void 0 === ht ? void 0 : ht.renderFrame.projectWorldPosToScreenPos(tt)) && void 0 !== pt ? pt : {
          x: 0,
          y: 0
        }
      }
    };
    let gt = !1;

    function Ft() {
      gt || (gt = !0, (0, ft.m)(kt.wc.ProgressBarUpdate, (tt => {
        const pt = (0, Wt.j)(tt);
        (0, Wt.e)(pt) && et.m.bm("progressBarUpdate", pt, !0)
      })), (0, ft.m)(st.v, (tt => {
        const pt = (0, Wt.h)(st.v, tt);
        pt && et.m.bm("middleScreenBarInitiate", {
          duration: pt.eL,
          kL: pt.kL,
          horizBarRemOffset: pt.mL
        }, !0)
      })), (0, ft.m)(kt.wc.RemoveMiddleScreenBar, (() => {
        et.m.bm("middleScreenBarRemove")
      })), (0, ft.m)(st._, (tt => {
        const pt = (0, Wt.h)(st._, tt);
        if (pt) {
          var ht;
          const tt = pt.Dt ? null === (ht = (0, bt.k)()) || void 0 === ht ? void 0 : ht.renderFrame.projectDirectionToScreenPos(pt.Dt) : void 0;
          et.m.bm("sendHitmarker", {
            Bt: pt.Bt,
            screenPos: tt
          }, !0)
        }
      })), (0, ft.m)(st.db, (tt => {
        const pt = (0, Wt.h)(st.db, tt);
        if (pt) {
          const {
            id: tt,
            position: ht,
            style: Lt,
            Et: Rt,
            pp: At
          } = pt;
          et.m.bm("setDirectionArrow", {
            id: tt,
            position: ht,
            style: Lt,
            text: ut(Rt),
            pp: At
          }, !0)
        }
      })), (0, ft.m)(st.g, (tt => {
        const pt = (0, Wt.h)(st.g, tt);
        pt && et.m.bm("clearDirectionArrow", {
          id: pt.id
        }, !0)
      })), (0, ft.m)(st.o, (tt => {
        const pt = (0, Wt.h)(st.o, tt);
        pt && et.m.bm("flyingMiddleMessage", {
          content: ut(pt.lA),
          XA: pt.XA,
          sA: pt.sA
        }, !0)
      })), (0, ft.m)(kt.wc.WorldVariation, (tt => {
        const pt = (0, Wt.j)(tt);
        if ("string" === typeof pt) {
          const tt = pt === jt.d ? null : {
            message: `Currently loaded as variation: ${pt}`,
            type: "Warning"
          };
          et.m.bm("showPermanentBottomMessage", tt, !0)
        }
      })), (0, ft.m)(st.H, (tt => {
        const pt = (0, Wt.h)(st.H, tt);
        pt && function(tt, pt) {
          const {
            type: ht,
            params: Lt
          } = (0, lt.e)(pt), Rt = {
            ...Lt
          };
          for (const At of lt.c) Rt[At] && (Rt[At] = ut(Rt[At]));
          Xt.d.queueQTE(tt, ht, Rt).getResult().then((pt => {
            var ht;
            "boolean" === typeof pt && (null === (ht = (0, bt.k)()) || void 0 === ht || ht.send(dt.c.QteResponse, {
              qteId: tt,
              qteResponse: pt
            }))
          }))
        }(pt.id, pt.DR)
      })), (0, ft.m)(st.P, (tt => {
        const pt = (0, Wt.h)(st.P, tt);
        "number" === typeof pt && Xt.d.cancelQTE(pt)
      })), (0, ft.f)((() => {
        Xt.d.reset()
      })), (0, ft.i)((() => {
        Xt.d.reset()
      })), (0, ft.m)(kt.wc.EditItemCraftingRecipes, (tt => {
        const pt = (0, Wt.j)(tt);
        (0, Wt.e)(pt) && et.m.bm("craftingRecipesEdited", {
          itemName: pt.craftingRecipeItemName,
          recipesForItem: pt.recipesForItem
        })
      })), (0, ft.m)(st.N, (tt => {
        const pt = (0, Wt.h)(st.N, tt);
        pt && et.m.bm("craftingRecipesEdited", {
          itemName: pt.yA,
          recipesForItem: []
        })
      })))
    }
    var nt = ht(22);
    const vt = [{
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

    function Zt(tt) {
      return It.y.playerFlags(tt.api.apiView, 0)
    }
    const yt = {
        freeCamera: (0, Ot.d)((tt => () => {
          const pt = tt.isSessionLive && 0 !== (Zt(tt) & It.Td.FreeCamMoves),
            ht = tt.freeCameraAllowed() && null === nt.b.get("scriptedCameraFacing");
          return vt[(ht ? 2 : 0) + (pt ? 1 : 0)]
        }), vt[0], (tt => (0, At.v)(tt)))
      },
      Nt = {
        setFreeCameraMovesFly: tt => {
          var pt;
          null === (pt = (0, bt.k)()) || void 0 === pt || pt.setFreeCameraMovesFly(tt)
        }
      },
      wt = {
        freeCameraPos: () => {
          const tt = (0, bt.k)();
          return null !== tt && void 0 !== tt && tt.isSessionLive && tt.renderFrame.hasView && 0 !== (Zt(tt) & It.Td.FreeCam) ? tt.renderFrame.cameraPosition : null
        }
      };
    var xt = ht(43550);
    let Ht = !1,
      Vt = !1;

    function ct() {
      const tt = (0, bt.k)();
      if (null === tt || void 0 === tt || !tt.isSessionLive) return void(Ht = !1);
      const pt = 0 !== (It.y.playerFlags(tt.api.apiView, 0) & It.Td.FreeCam);
      pt !== Ht && (Ht = pt, (0, xt.b)(pt))
    }
    var zt = ht(432),
      Et = ht(41157),
      St = ht(2429);
    var Jt = ht(42600),
      tp = ht(45679),
      pp = ht(45465);
    const hp = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let Lp = "off";

    function Rp(tt) {
      var pt;
      return null === tt ? null : {
        label: null !== (pt = (0, tp.e)(tt, "interactionPrompt")) && void 0 !== pt ? pt : null
      }
    }
    const Ap = new Map([
      [It.Fc.Open, {
        label: Gt.f.open
      }],
      [It.Fc.Close, {
        label: Gt.f.close
      }],
      [It.Fc.Milk, {
        label: Gt.f.milk
      }],
      [It.Fc.Shear, {
        label: Gt.f.shear
      }],
      [It.Fc.Tame, {
        label: Gt.f.tame
      }],
      [It.Fc.Feed, {
        label: Gt.f.feed
      }],
      [It.Fc.Ride, {
        label: Gt.f.ride
      }]
    ]);
    class bp {
      constructor() {
        this.target = hp, this.Vk = It.kd, this.optionName = null, this.pickaxe = new Gt.b
      }
      read(tt) {
        var pt;
        const ht = It.y.targetBlockId(tt.api.apiView, 0);
        ht !== this.Vk && (this.Vk = ht, this.optionName = ht === It.kd ? null : `${tt.tables.getMetaInfo(ht).rootName}CrosshairText`);
        const Lt = null === this.optionName ? null : null !== (pt = tt.tables.getClientOption(this.optionName)) && void 0 !== pt ? pt : null;
        this.pickaxe.update(function(tt, pt) {
          var ht, Lt, Rt;
          if (0 === (It.y.playerFlags(tt.api.apiView, 0) & It.Td.Breaking) || pt === It.kd || 0 === pt) return null;
          const {
            tables: At
          } = tt;
          if (!0 === At.getClientOption("creative")) return null;
          const bt = At.nameOfId(pt),
            Ut = null === (ht = tt.items.held()) || void 0 === ht ? void 0 : ht.name,
            Gt = null !== (Lt = At.getItemStat(bt, "harvestLevel")) && void 0 !== Lt ? Lt : 0;
          return (0, zt.Qc)({
            blockHarvestType: At.getDefaultItemStat(bt, "harvestType"),
            blockHarvestLevel: At.getDefaultItemStat(bt, "harvestLevel"),
            harvestLevel: Gt,
            heldToolType: void 0 === Ut ? void 0 : At.getDefaultItemStat(Ut, "harvests"),
            heldToolLevel: void 0 === Ut ? void 0 : At.getDefaultItemStat(Ut, "level")
          }) && null !== (Rt = Et.o[Gt]) && void 0 !== Rt ? Rt : null
        }(tt, ht)), tt.watchPromptPick(Lp);
        const Rt = "touch" === Lp ? function(tt) {
          var pt;
          const ht = tt.interactLabel;
          return ht === It.Fc.Entity ? Rp(tt.promptEntity) : ht === It.Fc.TameWith ? {
            label: (0, Gt.t)(tt.tables.nameOfId(tt.interactIcon))
          } : null !== (pt = Ap.get(ht)) && void 0 !== pt ? pt : null
        }(tt) : Rp(tt.promptEntity);
        return this.target = (0, St.l)(this.target, {
          interactPrompt: Rt,
          blockText: Lt,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let Up = null;
    const Gp = {
        current: () => {
          var tt, pt;
          return null !== (tt = null === (pt = Up) || void 0 === pt ? void 0 : pt.target) && void 0 !== tt ? tt : hp
        },
        watch: tt => {
          const pt = new bp;
          Up = pt;
          const ht = (0, Ot.j)((ht => {
            let Lt = pt.read(ht);
            tt(Lt);
            const Rt = (0, At.y)((() => {
              const Rt = pt.read(ht);
              Rt !== Lt && (Lt = Rt, tt(Rt))
            }));
            return () => {
              Rt(), ht.watchPromptPick("off")
            }
          }));
          return () => {
            ht(), Up === pt && (Up = null)
          }
        }
      },
      ep = new Jt.c(Jt.b);
    const kp = {
        health: Gt.q,
        aura: Gt.i,
        hotbar: pp.b.states.hotbar,
        heldItemAim: pp.b.states.heldItemAim,
        crouching: (0, Ot.d)((tt => function(tt) {
          const pt = () => 0 !== (It.y.playerFlags(tt.apiView, 0) & It.Td.Crouching);
          return {
            current: pt,
            watch(tt) {
              let ht = pt();
              return (0, At.v)((() => {
                const Lt = pt();
                Lt !== ht && (ht = Lt, tt(Lt))
              }))
            }
          }
        }(tt.api).current), !1, (tt => (0, At.v)(tt))),
        flight: (0, Ot.d)((tt => () => function(tt) {
          const pt = It.y.playerFlags(tt.apiView, 0);
          return (0, Gt.p)(0 !== (pt & It.Td.CanFly), 0 !== (pt & It.Td.Flying))
        }(tt.api)), (0, Gt.p)(!1, !1), (tt => (0, At.v)(tt))),
        gliderBoostFuel: (0, Ot.d)((tt => () => It.y.gliderBoostFuel(tt.api.apiView, 0)), 0, (tt => (0, At.v)(tt))),
        crosshairTarget: Gp
      },
      mp = {
        hotbarSlotRequested: pp.b.events.hotbarSlotRequested,
        hotbarScrolled: pp.b.events.hotbarScrolled,
        numberKeyPressed: pp.b.events.numberKeyPressed,
        shotDamageToShow: (0, Gt.r)((tt => !0 === (0, tp.e)(tt, "showDamageAmounts")))
      },
      Tp = {
        selectHotbarSlot: pp.b.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: tt => {
          Lp = tt
        }
      },
      Op = {
        momentumFrac: function() {
          var tt, pt, ht;
          const Lt = (0, bt.k)(),
            Rt = null === Lt || void 0 === Lt || null === (tt = Lt.items.held()) || void 0 === tt || null === (pt = tt.attributes) || void 0 === pt || null === (ht = pt.customAttributes) || void 0 === ht ? void 0 : ht.enchantments;
          if (null === Lt || null === Rt || void 0 === Rt || !Rt.Momentum) return ep.reset(), 0;
          const At = Lt.api.apiView,
            Ut = 0 !== (It.y.playerFlags(At, 0) & It.Td.Breaking);
          return ep.read(performance.now(), Ut, It.y.momentumFrac(At, 0))
        }
      };
    var rp = ht(45428);
    const fp = {
      lobbyManage(tt) {
        var pt;
        null === (pt = (0, bt.k)()) || void 0 === pt || pt.send(dt.c.LobbyManage, tt)
      }
    };
    var Kp = ht(752),
      ip = ht(40530),
      qp = ht(11419),
      op = ht(1982),
      Ip = ht(3914),
      Qp = ht(7150);
    let Yp = !1;

    function Bp(tt) {
      Yp = tt
    }

    function Dp() {
      "inGame" !== nt.b.get("gameState") || (0, op.s)() || et.m.bm("ctrlCrouchWithoutFullscreen")
    }
    let Mp = !1;
    const Cp = {
        OpenEmoteWheel: () => {
          Bp(!0), Mp = !0, queueMicrotask((() => {
            Mp && (Mp = !1, et.m.bm("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          et.m.bm("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, ip.b)() || et.m.bm("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, ip.b)() || et.m.bm("XKeyPressed")
        },
        CtrlCrouch: Dp,
        "primary-fire": () => {
          et.m.bm("mouseState", {
            fb: Kp.b.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          et.m.bm("mouseState", {
            fb: Kp.b.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          et.m.bm("mouseState", {
            fb: Kp.b.TouchDownLong,
            isDown: !0
          })
        }
      },
      jp = {
        OpenEmoteWheel: () => {
          Bp(!1), Mp ? (Mp = !1, (0, qp.b)() || et.m.bm("requestEmoteWheelHoldOpen")) : et.m.bm("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: Dp,
        "primary-fire": () => {
          et.m.bm("mouseState", {
            fb: Kp.b.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          et.m.bm("mouseState", {
            fb: Kp.b.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          et.m.bm("mouseState", {
            fb: Kp.b.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let lp = !1;

    function Xp() {
      lp || (lp = !0, (0, Qp.f)((tt => {
        if ((0, Rt.e)()) return;
        const pt = (0, Qp.d)(tt) ? "primary-fire" : tt.action;
        var ht;
        if (tt.down) {
          if (0 === (tt.flags & Ip.c.Synthetic)) {
            var Lt;
            null === (Lt = Cp[pt]) || void 0 === Lt || Lt.call(Cp)
          }
        } else null === (ht = jp[pt]) || void 0 === ht || ht.call(jp)
      })))
    }
    var sp = ht(424),
      dp = ht(97),
      Wp = ht(3990),
      Pp = ht(39),
      gp = ht(45553),
      Fp = ht(1613),
      np = ht(3933);
    let vp = !1;
    const Zp = {
      sendCodeCollab(tt) {
        var pt;
        null === (pt = (0, bt.k)()) || void 0 === pt || pt.send(dt.c.CodeCollab, (0, dt.l)(tt), (0, np.g)(tt))
      }
    };
    var yp = ht(43441),
      Np = ht(11327);
    let wp = null,
      xp = !1,
      Hp = null;

    function Vp() {
      return "inGame" === nt.b.get("gameState") && !(0, ip.b)()
    }
    const cp = {
        OpenInventory: tt => {
          (0, op.K)(tt, "inventory", (0, rp.j)())
        },
        OpenShop: tt => {
          wp && Vp() && (0, op.I)(tt, sp.q.SHOP, !wp.shopIsEmpty(ot.d.get("shopInfo")))
        },
        OpenLobbyLeaderboard: tt => {
          var pt, ht;
          Vp() && (0, op.O)(tt, (0, yp.c)({
            lobbyLeaderboardInfo: ot.d.get("lobbyLeaderboardInfo"),
            lobbyManage: ot.d.get("lobbyManage")
          }), null !== (pt = null === (ht = wp) || void 0 === ht ? void 0 : ht.getClientGameLeaderboardKey()) && void 0 !== pt ? pt : null)
        },
        OpenTasksAndLeaderboard: tt => {
          var pt;
          const ht = null === (pt = wp) || void 0 === pt ? void 0 : pt.getClientGameMapKey();
          ht ? (0, op.Q)(tt, !0, ht) : (0, op.K)(tt, "retentionFeatures", !(!ot.d.get("_tasks") && !ot.d.get("_availableLeaderboards")))
        },
        OpenInviteLink: Wp.g,
        OpenCodeEditor: tt => {
          Vp() && function(tt) {
            const pt = (0, bt.k)(),
              ht = null !== pt && void 0 !== pt && pt.isSessionLive ? pt.api : null,
              Lt = ht ? ht.EY(ht.localId) : null;
            (0, op.Q)(tt, null !== Lt && (0, np.e)((0, Fp.d)()), (() => {
              (0, np.i)(Lt, "key")
            }))
          }(tt)
        },
        HideUi: () => {
          et.m.bm("showUi", !1)
        }
      },
      zp = {
        HideUi: () => {
          et.m.bm("showUi", !0)
        }
      };

    function ap() {
      xp || (xp = !0, ht.e(189).then((() => ht(68380))).then((tt => {
        wp = tt
      }), (tt => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", tt)
      })), (0, gp.B)((tt => {
        tt || !(0, gp.h)() || (0, dp.isMobile)() || !Pp.g.getItem("disableFullscreen") || (0, op.q)() || nt.b.set({
          openEverythingMenuName: sp.q.SETTINGS
        })
      })), (0, Qp.f)((tt => {
        let {
          action: pt,
          down: ht,
          press: Lt
        } = tt;
        var At, bt;
        (0, Rt.e)() || (ht ? null === (At = cp[pt]) || void 0 === At || At.call(cp, function(tt) {
          var pt;
          if (0 === tt || (null === (pt = Hp) || void 0 === pt ? void 0 : pt.press) !== tt) {
            const pt = {
              press: tt,
              event: (0, Np.d)("inputAction")
            };
            Hp = pt, queueMicrotask((() => {
              Hp === pt && (Hp = null)
            }))
          }
          return Hp.event
        }(Lt)) : null === (bt = zp[pt]) || void 0 === bt || bt.call(zp))
      })))
    }
    var Ep = ht(43366),
      Sp = ht(43356),
      Jp = ht(43353);
    const th = {
      completeTask(tt) {
        var pt;
        null === (pt = (0, bt.k)()) || void 0 === pt || pt.send(dt.c.CompleteTask, (0, dt.m)(tt))
      },
      setServerCookie(tt) {
        var pt;
        let {
          key: ht,
          value: Lt
        } = tt;
        null === (pt = (0, bt.k)()) || void 0 === pt || pt.send(dt.c.GeneralCookieSet, (0, dt.w)({
          qk: ht,
          Ik: Lt
        }))
      },
      achievementRequest(tt) {
        var pt;
        null === (pt = (0, bt.k)()) || void 0 === pt || pt.send(dt.c.AchievementRequest, (0, dt.f)(JSON.stringify(tt)))
      },
      answerUiRequest(tt) {
        var pt;
        let {
          id: ht,
          Ae: Lt
        } = tt;
        null === (pt = (0, bt.k)()) || void 0 === pt || pt.send(dt.c.UiRequestResp, (0, dt.V)({
          Ck: ht,
          jk: Lt,
          lk: 5
        }))
      },
      chooseRewardedAd(tt) {
        var pt;
        let {
          id: ht,
          Ae: Lt
        } = tt;
        null === (pt = (0, bt.k)()) || void 0 === pt || pt.send(dt.c.UiRequestResponded, (0, dt.U)({
          id: ht,
          Ae: Lt
        }))
      },
      requestLeaderboard(tt) {
        var pt;
        let {
          category: ht,
          timeframe: Lt,
          seeTop: Rt
        } = tt;
        null === (pt = (0, bt.k)()) || void 0 === pt || pt.send(dt.c.LeaderboardRequest, {
          category: ht,
          timeframe: Lt,
          seeTop: Rt
        })
      }
    };
    let ph = !1;
    const hh = qt.e.Bi / 2,
      Lh = [hh, -hh, -hh, -hh, hh, hh, -hh, hh],
      Rh = [0, 0, 0];

    function Ah(tt, pt, ht) {
      for (let Lt = 0; Lt < tt.length; Lt += 2)
        if (tt[Lt] === pt && tt[Lt + 1] === ht) return !0;
      return !1
    }
    const bh = {
      blocksStandingOn: function() {
        const tt = (0, bt.k)();
        if (null === tt) return [];
        const {
          api: pt,
          chunks: ht,
          tables: Lt
        } = tt;
        if (!pt.readPosition(pt.localId, Rh)) return [];
        const [Rt, At, Ut] = Rh, Gt = Math.ceil(At) - 1, et = [], kt = [];
        for (let bt = 0; bt < Lh.length; bt += 2) {
          const tt = Rt + Lh[bt],
            pt = Ut + Lh[bt + 1];
          if (Number.isInteger(tt) || Number.isInteger(pt)) continue;
          const At = Math.floor(tt),
            mt = Math.floor(pt);
          if (Ah(kt, At, mt)) continue;
          const Tt = ht.Vk(At, Gt, mt);
          Lt.isSolidBlockId(Tt) && (kt.push(At, mt), et.push(Lt.nameOfId(Tt)))
        }
        return et
      },
      dropAhead: function() {
        const tt = (0, bt.k)();
        return null !== tt && 0 !== (It.y.playerFlags(tt.api.apiView, 0) & It.Td.DropAhead)
      }
    };
    var Uh = ht(41072),
      Gh = ht(43409),
      eh = ht(37603),
      kh = ht(1631),
      mh = ht(45473);
    const Th = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      Oh = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function rh() {
      const tt = new Set;
      return {
        add: pt => (tt.add(pt), () => {
          tt.delete(pt)
        }),
        fire() {
          for (const pt of tt) pt()
        }
      }
    }
    const fh = Object.freeze([]);

    function Kh(tt, pt) {
      let ht, {
        rereads: Lt,
        followLocalId: Rt
      } = pt;
      const bt = () => (ht = (0, St.l)(ht, tt()), ht);
      return {
        current: bt,
        watch(tt) {
          const pt = (0, rt.b)((pt => {
            Lt(pt) && tt(bt())
          }));
          if (!Rt) return pt;
          let ht = (0, Ot.f)();
          const Ut = (0, At.y)((() => {
            const pt = (0, Ot.f)();
            pt !== ht && (ht = pt, tt(bt()))
          }));
          return () => {
            pt(), Ut()
          }
        }
      }
    }
    const ih = {
        players: Kh((function() {
          const tt = rt.c.ids(),
            pt = {};
          for (const At of tt) {
            var ht, Lt, Rt;
            pt[At] = {
              name: null !== (ht = rt.c.getName(At)) && void 0 !== ht ? ht : null,
              ranks: null !== (Lt = rt.c.getSetting(At, "ranks")) && void 0 !== Lt ? Lt : fh,
              cosmetics: null !== (Rt = (0, rt.g)(At)) && void 0 !== Rt ? Rt : null
            }
          }
          return {
            ids: tt,
            byId: pt,
            localId: (0, Ot.f)()
          }
        }), {
          rereads: tt => "roster" !== tt.kind || tt.members || tt.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: Kh((function() {
          const tt = {};
          for (const Rt of rt.c.ids()) {
            var pt, ht, Lt;
            tt[Rt] = {
              colour: null !== (pt = rt.c.getSetting(Rt, "colorInLobbyLeaderboard")) && void 0 !== pt ? pt : null,
              values: null !== (ht = rt.c.getSetting(Rt, "lobbyLeaderboardValues")) && void 0 !== ht ? ht : null,
              tags: null !== (Lt = rt.c.getSetting(Rt, "lobbyLeaderboardTags")) && void 0 !== Lt ? Lt : null
            }
          }
          return tt
        }), {
          rereads: function(tt) {
            if ("roster" !== tt.kind) return "reset" === tt.kind;
            const {
              members: pt,
              settings: ht
            } = tt;
            return pt || ht.has("colorInLobbyLeaderboard") || ht.has("lobbyLeaderboardValues") || ht.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      qh = {
        cosmeticsUpdated: {
          watch: tt => (0, rt.b)((pt => {
            if ("cosmetics" !== pt.kind) return;
            const ht = (0, Ot.f)();
            tt(pt.updates.map((tt => {
              let {
                xL: pt,
                HL: Lt,
                VL: Rt
              } = tt;
              return {
                local: pt === ht,
                HL: Lt,
                VL: Rt
              }
            })))
          }))
        }
      };
    var oh = ht(5349),
      Ih = ht(2169),
      Qh = ht(1036),
      Yh = ht(45606);
    let Bh = !1,
      Dh = null;
    var Mh = ht(37469);
    const Ch = {
      setShopOpen(tt) {
        var pt;
        null === (pt = (0, bt.k)()) || void 0 === pt || pt.send(dt.c.ShopMenuChanged, (0, dt.O)(tt))
      },
      buyShopItem(tt) {
        var pt;
        let {
          categoryKey: ht,
          itemKey: Lt,
          userInput: Rt
        } = tt;
        null === (pt = (0, bt.k)()) || void 0 === pt || pt.send(dt.c.ItemBought, {
          categoryKey: ht,
          itemKey: Lt,
          shopVersion: ot.d.get("_shopVersion"),
          userInput: Rt
        })
      },
      saveBedwarsQuickBuy(tt) {
        var pt;
        let {
          pins: ht
        } = tt;
        null === (pt = (0, bt.k)()) || void 0 === pt || pt.clientApi.sendMessageToServer(Mh.e, {
          bedwarsQuickBuyPins: ht
        })
      }
    };
    let jh = !1;
    var lh = ht(7160);
    const Xh = Ip.w.LookFrozen | Ip.w.ClicksSuppressed;

    function sh(tt, pt) {
      var ht;
      null !== (ht = (0, bt.k)()) && void 0 !== ht && ht.send(tt, pt) || console.warn(`[bloxd-wasm-client] message ${tt} not sent: no live game or the core's command ring is full`)
    }(0, ft.m)(st.hb, (tt => {
      const pt = (0, Wt.h)(st.hb, tt);
      void 0 !== pt && et.m.bm("setDiscordReportKey", pt)
    }));
    const dh = {
      ignorePlayer(tt) {
        sh(dt.c.IgnoreUser, (0, dt.x)({
          ek: tt
        }))
      },
      reportPlayer(tt) {
        let {
          playerId: pt,
          chatMsgId: ht,
          contextChatMsgIds: Lt,
          policy: Rt,
          details: At
        } = tt;
        sh(dt.c.UserReport, (0, dt.ab)({
          vk: pt,
          Zk: ht,
          policy: Rt,
          pk: At,
          yk: Lt
        }))
      },
      reportWorldCodeChat(tt) {
        let {
          chatMsgId: pt,
          policy: ht,
          details: Lt
        } = tt;
        sh(dt.c.UserReport, (0, dt.ab)({
          vk: "",
          Zk: pt,
          policy: ht,
          pk: Lt,
          yk: []
        }))
      },
      requestDiscordReportKey(tt) {
        sh(dt.c.ReqDiscordReportKey, (0, dt.J)(tt))
      },
      reportLobbyOrGame(tt) {
        let {
          target: pt,
          policy: ht,
          details: Lt
        } = tt;
        "customGame" === pt ? sh(dt.c.CustomGameReport, (0, dt.p)({
          policy: ht,
          pk: Lt
        })) : sh(dt.c.LobbyReport, (0, dt.y)({
          policy: ht,
          pk: Lt
        }))
      },
      updateMyCosmetic(tt) {
        sh(dt.c.UpdateMyCosmetic, (0, dt.$)(tt))
      },
      holdEmoteWheel(tt) {
        !tt || Yp ? (0, lh.h)(Xh, tt ? Xh : 0) : et.m.bm("requestEmoteWheelHoldRelease")
      }
    };
    var Wh = ht(45686),
      uh = ht(11932),
      Ph = ht(44207);
    const gh = [0, 0, 0],
      Fh = [0, 0, 0],
      nh = [0, 0, 0],
      vh = {
        blockAtViewPoint(tt) {
          let {
            x: pt,
            y: ht
          } = tt;
          const Lt = (0, bt.k)();
          if (null === Lt || void 0 === Lt || !Lt.renderFrame.hasView) return null;
          const {
            renderFrame: Rt,
            clientApi: At,
            api: Ut
          } = Lt;
          let Gt = 0;
          return (0, Ph.d)(((tt, pt, ht) => (Gt = At.getBlockId(tt, pt, ht), 0 !== Gt)), Rt.cameraPosition, (0, Ph.f)((tt => It.y.viewProj(Ut.apiView, 0, tt)), pt, ht, gh), Ph.c, Fh, nh) ? {
            pos: [Fh[0], Fh[1], Fh[2]],
            normal: [nh[0], nh[1], nh[2]],
            name: (0, uh.d)(Gt)
          } : null
        }
      },
      Zh = {
        setBlockHighlight(tt) {
          var pt;
          null === (pt = (0, bt.k)()) || void 0 === pt || pt.setBlockHighlight(tt)
        }
      };
    var yh = ht(2403),
      Nh = ht(40380),
      wh = ht(45593),
      xh = ht(45692),
      Hh = ht(2516),
      Vh = ht(886);
    const ch = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      zh = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * ch.fallbackRem,
        asked: new Set
      },
      ah = 2e3,
      Eh = 4;
    let Sh = [],
      Jh = !1,
      tL = !1,
      pL = !1;
    const hL = new Set,
      LL = [];
    let RL = 0,
      AL = null;

    function bL() {
      return Jh && (0, Nh.e)()
    }

    function UL() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lt.gameBridge.latest("inventory");
      if (pL && !tL) {
        for (const ht of tt.player) {
          var pt;
          if (null !== ht) GL(null !== (pt = ht.icon) && void 0 !== pt ? pt : ht.name, ch)
        }
        for (const tt of [...It.S, ...Sh]) GL(tt, zh);
        kL()
      }
    }

    function GL(tt, pt) {
      pt.asked.has(tt) || hL.has(tt) || ("model" === Lt.gameBridge.lookup("itemIcon", tt).kind ? (pt.asked.add(tt), LL.push({
        name: tt,
        slot: pt
      })) : hL.add(tt))
    }

    function eL(tt) {
      Sh = tt, UL()
    }

    function kL() {
      !pL || tL || null !== AL || 0 === LL.length || RL >= Eh || (AL = (0, Vh.e)((() => {
        AL = null;
        const tt = LL.shift();
        void 0 !== tt && pL && (RL++, async function(tt, pt) {
          var ht, Rt;
          if (await (0, Nh.i)(), !pL) return void pt.asked.delete(tt);
          if (!(0, Nh.e)()) return void(tL = !0);
          const At = window.devicePixelRatio,
            bt = null !== (ht = null === (Rt = document.querySelector(pt.icon)) || void 0 === Rt ? void 0 : Rt.getBoundingClientRect().width) && void 0 !== ht ? ht : 0,
            Ut = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            Gt = Math.round((bt > 0 ? bt : pt.fallbackRem * Ut) * At);
          try {
            await Lt.gameBridge.query("blockIcon", {
              name: tt,
              size: Gt,
              lineWidth: (0, Hh.e)(At)
            }) || pt.asked.delete(tt)
          } catch {
            pt.asked.delete(tt)
          }
        }(tt.name, tt.slot).finally((() => {
          RL--, kL()
        })), kL())
      }), {
        timeoutMs: ah
      }))
    }
    var mL = ht(6395),
      TL = ht(6362),
      OL = ht(45701),
      rL = ht(5678),
      fL = ht(5683);
    let KL = null,
      iL = null;

    function qL(tt) {
      const pt = tt.startsWith(fL.f),
        [ht, Lt = ht, Rt = ht] = (pt ? tt.slice(fL.f.length) : tt).split(fL.d);
      return {
        top: ht,
        left: Lt,
        right: Rt,
        half: pt
      }
    }

    function oL(tt) {
      const pt = null === KL ? void 0 : (0, rL.c)(tt),
        ht = void 0 === pt ? 0 : KL.codes[pt];
      return 0 === ht ? void 0 : KL.pool[ht - 1]
    }
    var IL = ht(5675),
      QL = ht(6355),
      YL = ht(6391),
      BL = ht(39905),
      DL = ht(39926);
    const ML = "item:";
    let CL = null,
      jL = null,
      lL = null,
      XL = null,
      sL = !1,
      dL = !1;

    function WL() {
      return dL || (dL = !0, (0, YL.l)().then((tt => {
        tt && (0, yh.b)()
      }))), lL ??= Promise.all([(0, IL.f)(), (iL ??= ht.e(1).then((() => ht(68395))).then((tt => {
        let {
          BLOCK_FACE_RUNS: pt,
          BLOCK_FACES: ht,
          MAX_FACE_ITEM_ID: Lt
        } = tt;
        KL = {
          codes: (0, fL.q)(pt, Lt + 1),
          pool: ht.split(fL.m).map(qL)
        }
      }), (tt => {
        throw iL = null, tt
      })), iL), (0, DL.g)(), ht.e(251).then((() => ht(37457)))]).then((tt => {
        let [, , pt, ht] = tt;
        pt.followBundledTextures(), CL = pt, jL = ht, (0, yh.b)()
      }), (tt => {
        lL = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", tt)
      })), lL
    }

    function uL(tt) {
      var pt, ht;
      return null !== (pt = null === (ht = (0, BL.j)()) || void 0 === ht ? void 0 : ht.textureUrl(tt)) && void 0 !== pt ? pt : CL.itemSpriteUrl(tt)
    }

    function PL(tt) {
      var pt, ht;
      return null !== (pt = null === (ht = (0, BL.j)()) || void 0 === ht ? void 0 : ht.textureUrl(tt)) && void 0 !== pt ? pt : CL.blockTextureUrl(tt)
    }

    function gL(tt) {
      var pt;
      return null !== (pt = (0, IL.b)(tt)) && void 0 !== pt ? pt : tt
    }

    function FL(tt, pt) {
      var ht, Lt, Rt;
      return null !== (ht = null !== (Lt = null !== (Rt = PL(tt)) && void 0 !== Rt ? Rt : null === pt || void 0 === pt ? void 0 : pt.rotated[tt]) && void 0 !== Lt ? Lt : null === pt || void 0 === pt ? void 0 : pt.animated[tt]) && void 0 !== ht ? ht : CL.notFoundUrl()
    }

    function nL(tt) {
      return void 0 !== (0, rL.c)(tt) ? tt : /^[1-9][0-9]*$/.test(tt) ? (0, rL.d)(Number(tt)) : void 0
    }

    function vL(tt) {
      var pt;
      if (tt.startsWith(ML)) {
        var ht;
        const pt = (0, IL.b)(tt.slice(5));
        return null !== (ht = void 0 === pt ? null : uL(pt)) && void 0 !== ht ? ht : CL.notFoundUrl()
      }
      return null !== (pt = CL.particleUrl(tt)) && void 0 !== pt ? pt : CL.notFoundUrl()
    }

    function ZL(tt, pt) {
      return "StairsBlock" === tt ? tt : pt ? "SlabBlock" : "CubeBlock"
    }
    const yL = {
        async blockIcon(tt) {
          var pt;
          let {
            name: Lt,
            size: Rt,
            lineWidth: At
          } = tt;
          await WL();
          const bt = null !== (pt = nL(Lt)) && void 0 !== pt ? pt : Lt,
            Ut = (0, YL.f)(bt, Rt, At);
          if (null !== Ut) return Ut;
          const Gt = oL(bt),
            et = (0, rL.c)(bt),
            kt = void 0 === et || null === jL ? void 0 : jL.itemTypeNameOf(et);
          if (null === CL || void 0 === Gt) return "";
          const mt = [Gt.top, Gt.left, Gt.right].some((tt => null === PL(tt))),
            Tt = mt ? await (XL ??= ht.e(268).then((() => ht(37657))).then((tt => (sL && (sL = !1, (0, yh.b)()), {
              rotated: tt.rotatedBlockTextures,
              animated: tt.animatedBlockTextures
            })), (tt => (XL = null, sL = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", tt), null))), XL) : null;
          if (mt && null === Tt) return "";
          const Ot = {
              top: FL(Gt.top, Tt),
              left: FL(Gt.left, Tt),
              right: FL(Gt.right, Tt),
              itemType: ZL(kt, Gt.half)
            },
            rt = (0, BL.g)(),
            ft = 0 === rt ? bt : `${bt}#${rt}`;
          return (await (0, QL.e)()).drawBlockIconUrl(ft, Rt, At, (() => Ot))
        }
      },
      NL = {
        itemIcon: function(tt) {
          var pt, ht, Rt, At;
          if (null === CL) return WL(), Lt.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(tt);
          if ((0, TL.j)(tt)) return {
            kind: "icon",
            url: null !== (ht = null !== (Rt = null === (At = (0, BL.j)()) || void 0 === At ? void 0 : At.textureUrl(tt)) && void 0 !== Rt ? Rt : CL.ingameIconUrl(tt)) && void 0 !== ht ? ht : CL.notFoundUrl()
          };
          if (tt.startsWith(TL.c)) return {
            kind: "icon",
            url: vL(tt.slice(TL.c.length))
          };
          if (0 === (0, rL.h)()) return (0, OL.b)(), Lt.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(tt);
          const bt = null !== (pt = nL(tt)) && void 0 !== pt ? pt : tt,
            Ut = (0, rL.c)(bt),
            Gt = void 0 === Ut ? void 0 : jL.itemTypeNameOf(Ut);
          if (void 0 !== oL(bt)) return {
            kind: "drawnBlock"
          };
          const et = function(tt) {
            var pt;
            return null !== (pt = uL(gL(tt))) && void 0 !== pt ? pt : CL.notFoundUrl()
          }(bt);
          if ((0, YL.k)(bt) && ! function(tt) {
              const pt = (0, BL.j)();
              return null !== pt && (null !== pt.textureUrl(gL(tt)) || (0, YL.c)(tt).some((tt => null !== pt.modelUrl(tt))))
            }(bt)) return {
            kind: "model",
            url: et,
            drawn: (0, YL.i)(bt)
          };
          if ("Gun" === Gt) return {
            kind: "gun",
            url: et
          };
          if (void 0 !== Ut && "GrayscaleArmour" === jL.itemTypeOf(Ut) || Object.hasOwn(mL.e, bt)) {
            var kt;
            const pt = null !== (kt = (0, mL.h)(tt)) && void 0 !== kt ? kt : (0, mL.h)(bt);
            if (pt) return {
              kind: "item",
              url: et,
              tint: pt
            }
          }
          return {
            kind: "item",
            url: et
          }
        },
        hasIcon: function(tt) {
          return void 0 !== nL(tt) || (0, TL.j)(tt) || tt.startsWith(TL.c)
        },
        isItemName: function(tt) {
          return void 0 !== nL(tt)
        }
      };

    function wL() {
      (0, Lt.installPageSources)({
        commands: {
          ...Lt.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: wh.k,
          prewarmCreativeIcons: eL
        },
        queries: yL,
        lookups: {
          ...Lt.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...NL,
          jB: wh.c,
          drawCallStats: xh.h,
          iconsDrawAhead: bL
        }
      }), (0, yh.b)(), WL(), (0, dp.isWebKit)() || (0, Nh.i)(), Jh || (Jh = !0, et.m.subscribe("gameJoined", (() => {
        var tt;
        pL = !1, null === (tt = AL) || void 0 === tt || tt(), AL = null;
        for (const {
            name: pt,
            slot: ht
          }
          of LL.splice(0)) ht.asked.delete(pt)
      })), et.m.subscribe("gamePlayable", (() => {
        pL = !0, UL()
      })), Lt.gameBridge.subscribe("inventory", UL), Lt.gameBridge.subscribe("itemIconsVersion", (() => {
        hL.clear(), UL()
      })))
    }
    var xL = ht(709),
      HL = ht(44212);

    function VL(tt) {
      if (null === tt || void 0 === tt || !tt.isCoreRunning) return null;
      const {
        api: pt,
        chunks: ht,
        items: Lt,
        tables: Rt
      } = tt;
      return {
        playerFeet() {
          const tt = pt.EY(pt.localId);
          return null !== tt && void 0 !== tt && tt.every(Number.isFinite) ? tt : null
        },
        chunkBlocks: tt => ht.isLoaded(tt[0], tt[1], tt[2]) ? (tt, pt, Lt) => ht.Vk(tt, pt, Lt) : null,
        blockName: tt => Rt.nameOfId(tt),
        inventory: () => ({
          slots: Lt.playerItems().map((tt => tt ? {
            name: tt.name,
            amount: tt.amount
          } : null)),
          heldSlot: Lt.selectedSlot
        }),
        nearby() {
          const ht = [];
          for (let Rt = 0; Rt < pt.idStr.length; Rt++) {
            var Lt;
            const At = pt.idStr[Rt],
              bt = pt.serverIds[Rt],
              Ut = pt.kinds[Rt];
            if (null === At || pt.isLocal(bt) || Ut >>> It.e !== It.v.Lifeform) continue;
            const Gt = pt.EY(bt),
              et = xL.h[Ut & It.h];
            Gt && void 0 !== et && ht.push({
              kind: "Player" === et ? "player" : et,
              name: null !== (Lt = tt.clientApi.getEntityName(At)) && void 0 !== Lt ? Lt : null,
              position: Gt
            })
          }
          return ht
        },
        droppedItems() {
          let tt = 0;
          for (let ht = 0; ht < pt.idStr.length; ht++) null !== pt.idStr[ht] && pt.kinds[ht] >>> It.e === It.v.Item && tt++;
          return tt
        }
      }
    }
    const cL = {
        worldCodeAiChunk: tt => Promise.resolve((0, HL.c)(VL((0, bt.k)()), tt)),
        worldCodeAiGameState: () => Promise.resolve((0, HL.d)(VL((0, bt.k)())))
      },
      zL = function(tt) {
        const pt = rh(),
          Lt = rh(),
          Rt = new Set,
          At = new Set,
          bt = () => {
            var pt, ht;
            return null !== (pt = null === (ht = tt.runtime()) || void 0 === ht ? void 0 : ht.currentViewer) && void 0 !== pt ? pt : null
          };
        let Ut = null,
          Gt = null;
        const kt = (tt, pt) => ({
            current: tt,
            watch(ht) {
              let Lt = tt();
              return pt.add((() => {
                const pt = tt();
                pt !== Lt && (Lt = pt, ht(pt))
              }))
            }
          }),
          Tt = tt => ({
            watch: pt => (tt.add(pt), () => {
              tt.delete(pt)
            })
          }),
          Ot = tt => {
            const pt = bt(),
              ht = null === pt || void 0 === pt ? void 0 : pt.view;
            pt && ht && pt.seek(Math.max(0, Math.min(ht.totalTicks - 1, ht.Pm + tt * mt.xd)))
          },
          rt = {
            replay: kt((() => {
              var tt;
              const pt = bt(),
                ht = null !== (tt = null === pt || void 0 === pt ? void 0 : pt.view) && void 0 !== tt ? tt : null;
              return null === pt || null === ht || ht.state === mt.nd.None ? (Ut = null, null) : (Ut = (0, St.l)(Ut, {
                id: pt.id,
                Pm: ht.Pm,
                totalTicks: ht.totalTicks,
                Ri: mt.xd,
                playing: ht.state === mt.nd.Playing,
                speed: ht.speed,
                cameraMode: ht.cameraMode,
                freecam: "freecam" === ht.cameraMode
              }), Ut)
            }), pt),
            replayEdits: kt((() => {
              var tt;
              const pt = bt(),
                ht = null !== (tt = null === pt || void 0 === pt ? void 0 : pt.view) && void 0 !== tt ? tt : null;
              return null === pt || null === ht || ht.state === mt.nd.None ? (Gt = null, null) : (Gt = (0, St.l)(Gt, {
                cameraKeyframes: [...pt.keyframes],
                playbackMark: ht.mark,
                fileName: pt.fileName,
                unsavedChanges: pt.unsavedChanges,
                suggestSaveAs: pt.suggestSaveAs
              }), Gt)
            }), pt),
            replayRecorder: kt((() => {
              var pt, ht;
              return null !== (pt = null === (ht = tt.runtime()) || void 0 === ht ? void 0 : ht.recorder.current) && void 0 !== pt ? pt : mh.c.states.replayRecorder.current()
            }), Lt),
            replayVideoExporting: {
              current: Gh.b,
              watch: tt => (0, et.o)("replayViewer|videoExportChanged", (() => {
                tt((0, Gh.b)())
              }))
            }
          },
          ft = {
            replayUiActionRequested: Tt(At),
            replayViewerRequested: Tt(Rt)
          },
          Kt = tt => {
            for (const pt of Rt) pt(tt)
          },
          it = () => {
            var Lt;
            !0 === (null === (Lt = bt()) || void 0 === Lt ? void 0 : Lt.isOpen) && Promise.all([ht.e(127), ht.e(88)]).then((() => ht(68388))).then((ht => {
              let {
                startWasmReplayVideoExport: Lt
              } = ht;
              return Lt({
                viewer: bt,
                canvas: () => {
                  var pt, ht;
                  return null !== (pt = null === (ht = tt.canvas) || void 0 === ht ? void 0 : ht.call(tt)) && void 0 !== pt ? pt : null
                },
                watchViewer: pt.add,
                requestViewer: Kt
              })
            }), (tt => {
              console.error("Couldn't load the video export", tt), kh.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((tt => {
              console.error("The video export failed", tt)
            }))
          },
          qt = {
            replayAction(tt) {
              if ((0, Gh.b)()) return;
              const pt = bt();
              switch (tt) {
                case "replaySkipBack":
                  Ot(-1);
                  break;
                case "replaySkipForward":
                  Ot(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== pt && void 0 !== pt && pt.view && pt.setSpeed((0, Uh.h)(pt.view.speed, "replaySpeedUp" === tt ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === pt || void 0 === pt || pt.addKeyframe()
              }
            },
            setReplayPlaying(tt) {
              var pt, ht;
              (0, Gh.b)() || (tt ? null === (pt = bt()) || void 0 === pt || pt.play() : null === (ht = bt()) || void 0 === ht || ht.pause())
            },
            seekReplay(tt) {
              var pt;
              let {
                Pm: ht,
                ignorePlaybackMark: Lt
              } = tt;
              null === (pt = bt()) || void 0 === pt || pt.seek(ht, null !== Lt && void 0 !== Lt && Lt)
            },
            setReplayCameraMode(tt) {
              var pt;
              null === (pt = bt()) || void 0 === pt || pt.setCameraMode(tt)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(tt) {
              var pt;
              null === (pt = bt()) || void 0 === pt || pt.setKeyframe(tt)
            },
            moveReplayCameraKeyframe(tt) {
              var pt;
              let {
                from: ht,
                to: Lt
              } = tt;
              null === (pt = bt()) || void 0 === pt || pt.moveKeyframe(ht, Lt)
            },
            deleteReplayCameraKeyframes(tt) {
              var pt;
              let {
                start: ht,
                end: Lt
              } = tt;
              null === (pt = bt()) || void 0 === pt || pt.deleteKeyframes(ht, Lt)
            },
            setReplayPlaybackMark(tt) {
              var pt;
              null === (pt = bt()) || void 0 === pt || pt.setMark(tt)
            },
            cropReplay(tt) {
              var pt, ht;
              let {
                start: Lt,
                end: Rt
              } = tt;
              return !(0, Gh.b)() && (null !== (pt = null === (ht = bt()) || void 0 === ht ? void 0 : ht.crop(Lt, Rt)) && void 0 !== pt && pt)
            },
            holdReplayForShaderPackFailure(tt) {
              const pt = bt();
              pt && (pt.holdForShaderPackFailure(), function(tt) {
                Promise.resolve().then((() => ht(5186))).then((pt => {
                  let {
                    shaderPackPage: ht
                  } = pt;
                  ht.block(tt)
                })).catch((tt => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", tt)
                }))
              }(tt))
            },
            exportReplayVideo() {
              it()
            },
            toggleRecording() {
              var pt;
              null === (pt = tt.runtime()) || void 0 === pt || pt.recorder.toggleRecording()
            },
            saveClip() {
              var pt;
              null === (pt = tt.runtime()) || void 0 === pt || pt.recorder.saveClip()
            },
            setRecorderPrefs(pt) {
              var ht;
              let {
                clipping: Lt,
                clipSeconds: Rt
              } = pt;
              null === (ht = tt.runtime()) || void 0 === ht || ht.recorder.setPrefs(Lt, Rt)
            },
            setReplayViewerOpen(pt) {
              var ht;
              (0, ip.e)(pt) && (null === (ht = tt.runtime()) || void 0 === ht || ht.recorder.viewerShown(pt))
            },
            recordFlyingMiddleText(pt) {
              var ht;
              let {
                content: Lt,
                XA: Rt,
                angle: At,
                sA: bt
              } = pt;
              null === (ht = tt.runtime()) || void 0 === ht || ht.recorder.recordFlyingText(JSON.stringify(Lt), Rt, At, bt)
            },
            dragReplayCamera(pt) {
              var ht;
              let {
                dx: Lt,
                dy: Rt
              } = pt;
              null === (ht = tt.freecam()) || void 0 === ht || ht.drag(Lt, Rt)
            },
            moveReplayFreecam(pt) {
              var ht;
              null === (ht = tt.freecam()) || void 0 === ht || ht.move(pt)
            },
            holdReplayFreecamVertical(pt) {
              var ht;
              let {
                action: Lt,
                held: Rt
              } = pt;
              null === (ht = tt.freecam()) || void 0 === ht || ht.holdVertical(Lt, Rt)
            }
          },
          ot = tt => {
            var pt;
            const ht = bt(),
              Lt = null !== (pt = null === ht || void 0 === ht ? void 0 : ht.view) && void 0 !== pt ? pt : null;
            Th.has(tt) ? (tt => {
              for (const pt of At) pt(tt)
            })(tt) : Oh.has(tt) ? qt.replayAction(tt) : "replayPlayPause" === tt ? ht && Lt && Lt.state !== mt.nd.None && qt.setReplayPlaying(Lt.state !== mt.nd.Playing) : "replayChangeCameraMode" === tt ? null === ht || void 0 === ht || ht.cycleCameraMode() : "replayExit" === tt ? !0 === (null === ht || void 0 === ht ? void 0 : ht.inPlayback) && (0, Fp.l)((0, eh.f)()) : "replayExportVideo" === tt && it()
          };
        let It = !1;
        return {
          states: rt,
          events: ft,
          commands: qt,
          lookups: {
            replayCamera() {
              var pt, ht, Lt;
              return !0 !== (null === (pt = bt()) || void 0 === pt ? void 0 : pt.isOpen) ? null : null !== (ht = null === (Lt = tt.cameraView) || void 0 === Lt ? void 0 : Lt.call(tt)) && void 0 !== ht ? ht : null
            },
            leaveGameReloadsPage() {
              var tt;
              return !0 === (null === (tt = bt()) || void 0 === tt ? void 0 : tt.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var tt;
              const ht = !0 === (null === (tt = bt()) || void 0 === tt ? void 0 : tt.inPlayback);
              ht !== It && (It = ht, et.m.bm("connectedGameChanged")), pt.fire()
            },
            recorderChanged: Lt.fire,
            keyDown: tt => {
              var pt;
              switch (tt) {
                case "recordGame":
                  return void qt.toggleRecording();
                case "recordClip":
                  return void((0, ip.b)() || qt.saveClip())
              }(0, Gh.b)() || ("replayViewerOpen" !== tt ? tt.startsWith("replay") && ((0, ip.b)() || !0 === (null === (pt = bt()) || void 0 === pt ? void 0 : pt.inPlayback)) && ot(tt) : Kt("toggle"))
            }
          }
        }
      }({
        runtime: Rt.m,
        cameraView: () => {
          var tt;
          const pt = null === (tt = (0, bt.k)()) || void 0 === tt ? void 0 : tt.renderFrame;
          if (!pt) return null;
          const [ht, Lt, Rt] = pt.cameraPosition, [At, Ut, Gt] = pt.cameraDirection;
          return {
            position: [ht, Lt, Rt],
            direction: [At, Ut, Gt]
          }
        },
        canvas: () => {
          var tt, pt, ht;
          return null !== (tt = null === (pt = (ht = (0, At.K)()).canvas) || void 0 === pt ? void 0 : pt.call(ht)) && void 0 !== tt ? tt : null
        },
        freecam: Rt.k
      }),
      aL = {
        states: {
          ...kp,
          ...rp.i,
          ...zL.states,
          ...ih,
          ...yt
        },
        events: {
          ...mp,
          ...Kt,
          ...rp.d,
          ...Ct.d,
          ...Wh.g,
          ...zL.events,
          ...qh,
          ...Mt.j
        },
        commands: {
          ...Dt,
          ...Tp,
          ...it,
          ...rp.c,
          ...th,
          ...dh,
          ...Mt.h,
          ...Zp,
          ...zL.commands,
          ...Ch,
          ...Nt,
          ...Zh,
          ...fp
        },
        queries: {
          ...rp.e,
          ...cL
        },
        lookups: {
          ...Op,
          ...Pt,
          ...Wh.k,
          ...zL.lookups,
          ...Bt,
          ...bh,
          ...vh,
          ...wt
        }
      };

    function EL() {
      (0, Ut.f)(ft.q), (0, Rt.n)(zL.feed), (0, Ct.f)(), ph || (ph = !0, (0, ft.m)(st.k, (tt => {
        const pt = (0, Wt.h)(st.k, tt);
        "string" === typeof pt && Promise.resolve().then((() => ht(4813))).then((tt => {
          let {
            onCosmeticPackGranted: ht
          } = tt;
          ht(pt)
        }))
      })), (0, ft.m)(st.ab, (tt => {
        const pt = (0, Wt.h)(st.ab, tt);
        "number" === typeof pt && et.m.bm("serverUpdating", Date.now() + pt, !0)
      })), (0, ft.m)(st.G, (tt => {
        const pt = (0, Wt.h)(st.G, tt);
        if ((0, Wt.e)(pt)) {
          const {
            ct: tt,
            zt: ht
          } = pt;
          (0, Sp.b)({
            ct: "string" === typeof tt ? tt : null,
            zt: "string" === typeof ht ? ht : null
          })
        }
      })), (0, ft.m)(kt.wc.NewUiRequest, (tt => {
        const pt = (0, Wt.j)(tt);
        (0, Wt.e)(pt) && "number" === typeof pt.id && (0, Wt.e)(pt.clientParameters) && (0, Jp.d)(pt.id, pt.clientParameters)
      })), (0, ft.m)(st.T, (tt => {
        const pt = (0, Wt.h)(st.T, tt);
        "number" === typeof pt && (0, Jp.e)(pt)
      })), (0, ft.i)(Jp.b), (0, ft.m)(kt.wc.UiRequestPopup, (tt => {
        const pt = (0, Wt.j)(tt);
        if ((0, Wt.e)(pt) && "number" === typeof pt.id && ("string" === typeof pt.text || (0, Wt.e)(pt.text) && "string" === typeof pt.text.translationKey)) {
          const tt = pt.id;
          (0, Jp.f)(tt, pt.text, !0 === pt.destructive, (pt => {
            th.answerUiRequest({
              id: tt,
              Ae: pt
            })
          }))
        }
      })), (0, ft.m)(kt.wc.TopRightHelper, (tt => {
        const pt = (0, Wt.j)(tt);
        void 0 !== pt && et.m.bm("TopRightHelper", pt, !0)
      })), (0, ft.m)(kt.wc.TaskProgress, (tt => {
        const pt = (0, Wt.j)(tt);
        (0, Wt.e)(pt) && "string" === typeof pt.taskId && "number" === typeof pt.progress && (0, Ep.c)({
          taskId: pt.taskId,
          progress: pt.progress
        })
      }))), jh || (jh = !0, (0, ft.m)(st.p, (tt => {
        const pt = (0, Wt.h)(st.p, tt);
        (0, Wt.e)(pt) && et.m.bm("showShopFromServer", {
          toggle: pt.Zh,
          yh: pt.yh
        }, !0)
      })), (0, ft.m)(kt.wc.OverShopInfo, (tt => {
        const pt = (0, Wt.j)(tt);
        (0, Wt.e)(pt) && et.m.bm("overShopInfo", pt.info, !0)
      })), (0, ft.m)(kt.wc.ShowShopTutorial, (() => {
        et.m.bm("showShopTutorial", null, !0)
      }))), Bh || (Bh = !0, (0, ft.f)((() => {
        var tt;
        (0, oh.resetLeaveEvents)(), null === (tt = Dh) || void 0 === tt || tt(), Dh = (0, ft.d)() ? (0, Qh.onVisitSessionGameServerConnected)(ft.d) : null, (0, ft.d)() || et.m.pI()
      })), (0, ft.m)(kt.wc.SetCookie, (tt => {
        const pt = (0, Wt.j)(tt),
          ht = (0, Fp.d)().gameNameWithVariation;
        (0, Wt.e)(pt) && "string" === typeof pt.key && null !== ht && (0, Ih.setCookie)(ht, pt.key, pt.value)
      })), (0, ft.m)(kt.wc.LeaveValues, (tt => {
        const pt = (0, Wt.j)(tt);
        if ((0, Wt.e)(pt) && "string" === typeof pt.leaveEventType) {
          const {
            leaveEventType: tt,
            category: ht,
            subCategory: Lt,
            value: Rt
          } = pt;
          (0, oh.updateLeaveValue)({
            leaveEventType: tt,
            category: ht,
            subCategory: Lt,
            value: Rt
          })
        }
      })), (0, ft.m)(kt.wc.CustomAnalyticsEvent, (tt => {
        const pt = (0, Wt.j)(tt);
        if ((0, Wt.e)(pt) && "string" === typeof pt.cat1) {
          const {
            cat1: tt,
            cat2: ht,
            cat3: Lt,
            value: Rt
          } = pt;
          (0, oh.logCustomAnalyticsEvent)({
            cat1: tt,
            cat2: ht,
            cat3: Lt,
            value: Rt
          })
        }
      })), (0, ft.m)(kt.wc.ProgressionEvent, (tt => {
        const pt = (0, Wt.j)(tt);
        if ((0, Wt.e)(pt)) {
          const {
            type: tt,
            location1: ht,
            location2: Lt,
            location3: Rt,
            score: At
          } = pt;
          (0, oh.logProgressionEvent)({
            type: tt,
            location1: ht,
            location2: Lt,
            location3: Rt,
            score: At
          })
        }
      })), (0, ft.m)(kt.wc.ResourceEvent, (tt => {
        const pt = (0, Wt.j)(tt);
        if ((0, Wt.e)(pt)) {
          const {
            type: tt,
            resourceType: ht,
            amount: Lt,
            category: Rt,
            itemName: At
          } = pt;
          (0, oh.logResourceEvent)({
            type: tt,
            resourceType: ht,
            amount: Lt,
            category: Rt,
            itemName: At
          })
        }
      })), (0, ft.m)(kt.wc.LeaderboardResponse, (tt => {
        const pt = (0, Wt.j)(tt);
        if ((0, Wt.e)(pt)) {
          const {
            category: tt,
            timeframe: ht,
            seeTop: Lt,
            data: Rt
          } = pt;
          et.m.bm("leaderboardResponse", {
            category: tt,
            timeframe: ht,
            seeTop: Lt,
            data: Rt
          })
        }
      })), (0, ft.m)(st.y, (tt => {
        const pt = (0, Wt.h)(st.y, tt);
        "string" === typeof pt && (0, Yh.d)(tt.conn, pt)
      })), (0, ft.m)(st.z, (tt => {
        const pt = (0, Wt.h)(st.z, tt);
        "string" === typeof pt && console.error(`[logErrorToConsole]: ${pt}`)
      }))), Ft(), (0, Wh.b)(), vp || (vp = !0, (0, ft.m)(st.i, (tt => {
        const pt = (0, Wt.h)(st.i, tt);
        void 0 !== pt && (0, np.l)(pt)
      }))), ap(), Xp(), Vt || (Vt = !0, (0, At.v)(ct)), Lt.gameBridge.attach(aL), wL()
    }
  },
  39926: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt,
      g: () => Ut
    });
    var Lt = ht(39932);
    let Rt = null,
      At = null;

    function bt() {
      return Rt ??= ht.e(83).then((() => ht(46e3))).catch((tt => {
        throw Rt = null, tt
      })), Rt
    }

    function Ut() {
      return At ??= Promise.all([bt(), (0, Lt.d)()]).then((tt => {
        let [pt] = tt;
        return pt
      }), (tt => {
        throw At = null, tt
      })), At
    }
  },
  39773: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt
    });
    const Lt = {
      wait: function(tt) {
        return new Promise((pt => {
          setTimeout(pt, tt)
        }))
      },
      stallMs: 2e4
    };
    class Rt {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lt;
        this.url = tt, this.options = pt, this.timing = ht, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = tt
      }
      ready() {
        if (null === this.fetched) {
          const tt = new AbortController;
          this.fetchAbort = tt, this.fetched = this.fetchWithRetries(tt.signal).then((pt => (this.fetchAbort === tt && (this.fetchAbort = null), pt)))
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
      async fetchWithRetries(tt) {
        for (let pt = 0;; pt++) {
          const ht = new URL(this.url);
          if (pt > 0 && ht.searchParams.set("cache-bust", `${Date.now()}-${pt}`), await this.fetchWhole(ht, tt)) return this.scriptUrl = ht, !0;
          if (pt >= 3 || tt.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** pt), tt.aborted) return !1
        }
      }
      async fetchWhole(tt, pt) {
        const ht = new AbortController;
        let Lt;
        const Rt = () => {
            clearTimeout(Lt), Lt = setTimeout((() => {
              ht.abort()
            }), this.timing.stallMs)
          },
          At = () => {
            ht.abort()
          };
        pt.addEventListener("abort", At, {
          once: !0
        }), Rt();
        try {
          var bt;
          const pt = await fetch(tt, {
            signal: ht.signal
          });
          if (!pt.ok) return !1;
          const Lt = null === (bt = pt.body) || void 0 === bt ? void 0 : bt.getReader();
          if (!Lt) return !1;
          for (;;) {
            const {
              done: tt
            } = await Lt.read();
            if (tt) return !0;
            Rt()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Lt), pt.removeEventListener("abort", At)
        }
      }
    }
  },
  41186: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt
    });
    const Lt = {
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
  37469: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt,
      g: () => Rt
    });
    const Lt = "bedwarsQuickBuy",
      Rt = ["damage", "protection", "generator"]
  },
  43370: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt,
      e: () => Rt
    });
    const Lt = ["description", "label"];

    function Rt(tt) {
      const pt = tt.type;
      return {
        type: pt,
        params: tt[pt]
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);