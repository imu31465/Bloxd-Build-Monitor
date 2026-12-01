export const id = 56;
export const ids = [56];
export const modules = {
  42131: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => tx,
      d: () => hx,
      f: () => Kx
    });
    const rx = 6e3;

    function Kx(xx, Hx) {
      return [Math.floor(xx[0] / Hx) * Hx, Math.floor(xx[1] / Hx) * Hx, Math.floor(xx[2] / Hx) * Hx]
    }

    function hx(xx) {
      const Hx = (null !== xx && void 0 !== xx ? xx : "").match(/-?\d+(?:\.\d+)?/g);
      return Hx && Hx.length >= 3 ? [Number(Hx[0]), Number(Hx[1]), Number(Hx[2])] : null
    }

    function cx(xx, Hx) {
      return xx === Hx ? String(xx) : `${xx}-${Hx}`
    }

    function Jx(xx, Hx, Ox, rx) {
      const Kx = [];
      let hx = new Map;
      for (let cx = xx[2]; cx < xx[2] + Hx; cx++) {
        const Jx = new Map;
        let tx = xx[0];
        for (; tx < xx[0] + Hx;) {
          const Kx = rx(tx, Ox, cx);
          let Sx = tx;
          for (; Sx + 1 < xx[0] + Hx && rx(Sx + 1, Ox, cx) === Kx;) Sx++;
          if (null !== Kx) {
            const xx = `${tx} ${Sx} ${Kx}`,
              Hx = hx.get(xx);
            Hx ? (Hx.z1 = cx, hx.delete(xx), Jx.set(xx, Hx)) : Jx.set(xx, {
              x0: tx,
              x1: Sx,
              z0: cx,
              z1: cx,
              name: Kx
            })
          }
          tx = Sx + 1
        }
        Kx.push(...hx.values()), hx = Jx
      }
      return Kx.push(...hx.values()), Kx.sort(((xx, Hx) => xx.z0 - Hx.z0 || xx.x0 - Hx.x0)).map((xx => `x${cx(xx.x0,xx.x1)} z${cx(xx.z0,xx.z1)} ${xx.name}`))
    }

    function tx(xx, Hx, Ox, Kx) {
      let hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rx;
      const tx = [xx[0] + Hx - 1, xx[1] + Hx - 1, xx[2] + Hx - 1],
        Sx = null !== Kx && Kx.every(((Hx, Ox) => Math.floor(Hx) >= xx[Ox] && Math.floor(Hx) <= tx[Ox])),
        Dx = [`The chunk from ${xx.join(" ")} to ${tx.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== Kx && Dx.push(`The player's feet are at ${Kx.map(Math.floor).join(" ")}, ${Sx?"in this chunk":"outside this chunk"}.`);
      const ox = [];
      for (let rx = xx[1]; rx <= tx[1]; rx++) {
        const Kx = Jx(xx, Hx, rx, Ox).join("; "),
          hx = ox[ox.length - 1];
        (null === hx || void 0 === hx ? void 0 : hx.boxes) === Kx ? hx.to = rx : ox.push({
          from: rx,
          to: rx,
          boxes: Kx
        })
      }
      const ix = ox.filter((xx => "" !== xx.boxes));
      0 === ix.length && Dx.push("It is all air.");
      let Xx = Dx.join("\n").length;
      for (const rx of ix) {
        const xx = `y${cx(rx.from,rx.to)}: ${rx.boxes}`;
        if (Xx += xx.length + 1, Xx > hx) {
          Dx.push(`Cut short: the layers from y${rx.from} up aren't shown, as there are too many blocks.`);
          break
        }
        Dx.push(xx)
      }
      return Dx.join("\n")
    }
  },
  10274: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx
    });
    var rx = Ox(17);

    function Kx() {
      return !rx.b.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  39280: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx,
      d: () => hx,
      e: () => Kx
    });
    const rx = [.25, .5, 1, 2, 4, 8, 16];

    function Kx(xx, Hx) {
      const Ox = rx;
      let Kx = Ox.indexOf(xx);
      return -1 === Kx && (Kx = Ox.findIndex((Hx => Hx >= xx)), -1 === Kx && (Kx = Ox.length - 1)), "up" === Hx ? Ox[Math.min(Kx + 1, Ox.length - 1)] : Ox[Math.max(Kx - 1, 0)]
    }

    function hx(xx) {
      return xx <= rx[0]
    }

    function cx(xx) {
      return xx >= rx[rx.length - 1]
    }
  },
  41449: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx,
      c: () => cx
    });
    var rx = Ox(21);
    let Kx = !1;

    function hx() {
      return Kx
    }

    function cx(xx) {
      Kx !== xx && (Kx = xx, rx.j.ao("replayViewer|videoExportChanged"))
    }
  },
  38934: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Kx,
      h: () => hx
    });
    let rx = !1;

    function Kx() {
      return rx
    }

    function hx(xx) {
      return rx !== xx && (rx = xx, !0)
    }
  },
  41397: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx
    });
    var rx = Ox(21),
      Kx = Ox(2336);

    function hx(xx) {
      let {
        taskId: Hx,
        progress: Ox
      } = xx;
      const rx = Kx.b.get("_tasks");
      null !== rx && void 0 !== rx && rx[Hx] && Kx.b.apply({
        _tasks: {
          ...rx,
          [Hx]: {
            ...rx[Hx],
            progress: Ox
          }
        }
      })
    }
    rx.j.subscribe("clientTaskProgress", (xx => {
      hx(xx)
    }))
  },
  42106: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Xx,
      h: () => jx,
      i: () => Sx,
      k: () => ox,
      n: () => ix,
      p: () => tx,
      r: () => cx,
      t: () => Dx,
      v: () => Nx
    });
    var rx = Ox(2336),
      Kx = Ox(21),
      hx = Ox(2346);
    const cx = (0, hx.p)((function() {
        var xx, Hx, Ox, Kx;
        return {
          health: null !== (xx = rx.b.get("_health")) && void 0 !== xx ? xx : null,
          maxHealth: null !== (Hx = rx.b.get("_totalMaxHealth")) && void 0 !== Hx ? Hx : null,
          shield: null !== (Ox = rx.b.get("_shield")) && void 0 !== Ox ? Ox : null,
          maxShield: null !== (Kx = rx.b.get("maxShield")) && void 0 !== Kx ? Kx : null
        }
      }), [], (0, hx.n)("_health", "_totalMaxHealth", "_shield", "maxShield")),
      Jx = [{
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

    function tx(xx, Hx) {
      return Jx[(xx ? 2 : 0) + (Hx ? 1 : 0)]
    }
    const Sx = (0, hx.p)((function() {
      var xx;
      return null !== (xx = rx.b.get("_aura")) && void 0 !== xx ? xx : null
    }), [], (0, hx.n)("_aura"));

    function Dx(xx) {
      return {
        watch: Hx => (0, Kx.m)("shotPlayer", (Ox => {
          let {
            playerId: rx,
            damage: Kx,
            wasCrit: hx,
            distance: cx
          } = Ox;
          xx(rx) && Hx({
            damage: Kx,
            wasCrit: hx,
            distance: cx
          })
        }))
      }
    }

    function ox(xx) {
      return (0, hx.d)("chat", (Hx => {
        let {
          serverChatMsgId: Ox,
          worldCodeLineId: rx,
          content: Kx,
          chatterEId: hx,
          chatterObjectsToReplay: cx
        } = Hx;
        return {
          serverChatMsgId: null !== Ox && void 0 !== Ox ? Ox : null,
          worldCodeLineId: null !== rx && void 0 !== rx ? rx : null,
          content: Kx,
          author: hx ? xx(hx) : null,
          hiddenFromReplay: !0 === cx
        }
      }))
    }
    const ix = (0, hx.d)("chatRemoved");
    class Xx {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Ox = this.shown;
        return xx !== this.needed && (this.needed = xx, this.neededSince = Hx, null === xx && (this.shown = null)), this.shown !== this.needed && Hx - this.neededSince > 200 && (this.shown = this.needed), this.shown !== Ox
      }
    }

    function Ix(xx) {
      return [{
        translationKey: `touchKeys:${xx}`
      }]
    }
    const jx = {
      open: Ix("open"),
      close: Ix("close"),
      milk: Ix("milk"),
      shear: Ix("shear"),
      tame: Ix("tame"),
      feed: Ix("feed"),
      ride: Ix("ride")
    };

    function Nx(xx) {
      return [{
        translationKey: "touchKeys:tameWith"
      }, " ", {
        icon: xx
      }]
    }
  },
  38420: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Jx,
      e: () => cx
    });
    var rx = Ox(4792);
    let Kx = null,
      hx = null;

    function cx() {
      return hx ??= Ox.e(248).then((() => Ox(38275))).then((xx => {
        let {
          ITEM_SPRITES: Hx,
          ITEM_SPRITES_WITHOUT_FILE: Ox,
          ITEM_FILES_WITHOUT_SPRITE: hx
        } = xx;
        Kx = function(xx, Hx, Ox) {
          const Kx = new Set,
            hx = (0, rx.z)(Hx);
          let cx = 0;
          for (const [rx, Jx] of xx.entries()) rx === hx[cx] ? cx++ : Kx.add(Jx);
          if ("" !== Ox)
            for (const Jx of Ox.split(rx.s)) Kx.add(Jx);
          return Kx
        }(Hx.split(rx.s), Ox, hx)
      }), (xx => {
        throw hx = null, xx
      })), hx
    }

    function Jx(xx) {
      var Hx, Ox;
      return null !== (Hx = null === (Ox = Kx) || void 0 === Ox ? void 0 : Ox.has(xx)) && void 0 !== Hx && Hx
    }
  },
  42121: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx,
      g: () => hx,
      k: () => Kx
    });
    const rx = 128;

    function Kx(xx, Hx, Ox, rx) {
      const Kx = 2 * Hx - 1,
        hx = 1 - 2 * Ox,
        cx = xx(0) - Kx * xx(3),
        Jx = xx(4) - Kx * xx(7),
        tx = xx(8) - Kx * xx(11),
        Sx = xx(1) - hx * xx(3),
        Dx = xx(5) - hx * xx(7),
        ox = xx(9) - hx * xx(11);
      rx[0] = Jx * ox - tx * Dx, rx[1] = tx * Sx - cx * ox, rx[2] = cx * Dx - Jx * Sx;
      const ix = rx[0] * xx(3) + rx[1] * xx(7) + rx[2] * xx(11) < 0 ? -1 : 1,
        Xx = Math.hypot(rx[0], rx[1], rx[2]) * ix;
      return rx[0] /= Xx, rx[1] /= Xx, rx[2] /= Xx, rx
    }

    function hx(xx, Hx, Ox, rx, Kx, hx) {
      const cx = [Math.floor(Hx[0]), Math.floor(Hx[1]), Math.floor(Hx[2])],
        Jx = [0, 0, 0],
        tx = [1 / 0, 1 / 0, 1 / 0],
        Sx = [1 / 0, 1 / 0, 1 / 0];
      for (let ix = 0; ix < 3; ix++) Jx[ix] = Math.sign(Ox[ix]), 0 !== Jx[ix] && (Sx[ix] = Math.abs(1 / Ox[ix]), tx[ix] = (cx[ix] + (Jx[ix] > 0 ? 1 : 0) - Hx[ix]) / Ox[ix]);
      let Dx = 0,
        ox = Math.abs(Ox[0]) > Math.abs(Ox[1]) ? 0 : 1;
      for (Math.abs(Ox[2]) > Math.abs(Ox[ox]) && (ox = 2); Dx <= rx;) {
        if (xx(cx[0], cx[1], cx[2])) return Kx[0] = cx[0], Kx[1] = cx[1], Kx[2] = cx[2], hx[0] = 0, hx[1] = 0, hx[2] = 0, hx[ox] = -Jx[ox], !0;
        ox = tx[0] < tx[1] ? 0 : 1, tx[2] < tx[ox] && (ox = 2), Dx = tx[ox], cx[ox] += Jx[ox], tx[ox] += Sx[ox]
      }
      return !1
    }
  },
  35819: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Ix,
      h: () => Xx,
      k: () => Dx,
      n: () => ox,
      r: () => tx,
      s: () => Sx,
      t: () => Jx
    });
    var rx = Ox(4160),
      Kx = Ox(21);
    const hx = {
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

    function cx() {
      return (0, rx.o)("frame")
    }

    function Jx(xx, Hx) {
      if (!cx()) return Hx();
      const Ox = performance.now();
      try {
        return Hx()
      } finally {
        const Hx = performance.now() - Ox;
        hx[xx] += Hx, hx.maxMs = Math.max(hx.maxMs, Hx)
      }
    }

    function tx(xx) {
      cx() && (xx ? hx.modelPageDraws++ : hx.pageDraws++)
    }

    function Sx() {
      cx() && hx.workerDraws++
    }

    function Dx() {
      cx() && hx.workerAskedMs < 0 && (hx.workerAskedMs = performance.now())
    }

    function ox() {
      cx() && hx.workerStartedMs < 0 && (hx.workerStartedMs = performance.now())
    }
    let ix = null;

    function Xx() {
      return ix
    }

    function Ix() {
      return {
        ...hx
      }
    }
    Kx.j.subscribe("gameJoined", (() => {
      cx() && (hx.maxMs = 0, ix = {
        atJoin: Ix(),
        joinedMs: performance.now()
      })
    }))
  },
  38862: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Gx,
      f: () => bx,
      g: () => zx,
      k: () => ax,
      n: () => Wx
    });
    var rx = Ox(308),
      Kx = Ox(99);
    const hx = new(Ox(38441).c)(new URL(Ox.p + Ox.u(3), Ox.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var cx = Ox(1999),
      Jx = Ox(2567),
      tx = Ox(35819);
    const Sx = 1e4,
      Dx = 3e4;
    let ox = null,
      ix = null,
      Xx = null,
      Ix = !1,
      jx = 0;
    const Nx = new Map;
    let Ax = null;
    const fx = new Map,
      Tx = new Map;

    function ax(xx) {
      const Hx = new Promise(((Hx, Ox) => {
        const rx = new Image;
        rx.crossOrigin = "anonymous", rx.fetchPriority = "high", rx.onload = () => {
          Hx(rx)
        }, rx.onerror = () => {
          Ox(new Error(`A block icon's texture did not load: ${xx.slice(0,100)}`))
        }, rx.src = xx
      }));
      return (0, Jx.f)(Hx)
    }

    function Px(xx) {
      var Hx, Ox;
      Ix || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${xx}`), Ix = !0, null === (Hx = ox) || void 0 === Hx || Hx.terminate(), ox = null, ix = null, fx.clear(), Tx.clear();
      for (const rx of Nx.values()) rx(null);
      Nx.clear(), null === (Ox = Ax) || void 0 === Ox || Ox()
    }

    function zx() {
      return null !== ix
    }

    function Wx() {
      return (0, tx.k)(), Xx ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === rx.e.ios_icon_worker_v1 && (0, Kx.isWebKit)()) return;
        try {
          ox = await async function() {
            return await hx.ready(), hx.start()
          }()
        } catch (Jx) {
          return void Px(`did not start (${String(Jx)})`)
        }
        let xx = () => {};
        const Hx = new Promise((Hx => {
          xx = Hx
        }));
        ox.onmessage = Hx => {
          let {
            data: Ox
          } = Hx;
          if ("started" === Ox.type) ix = ox, (0, tx.n)(), xx();
          else if ("failed" === Ox.type) Px(`failed a draw (${Ox.message})`);
          else {
            var rx;
            const xx = Nx.get(Ox.id);
            xx && ((0, tx.s)(), xx(Ox.url), Nx.delete(Ox.id)), null === (rx = Ax) || void 0 === rx || rx()
          }
        }, ox.onerror = Hx => {
          Hx.preventDefault(), Px(`stopped (${Hx.message||"its script did not load or run"})`), xx()
        };
        const Ox = `did not start in ${Dx/1e3} s`;
        await (0, cx.j)(Hx, Dx, Ox).catch((() => {
          Px(Ox)
        }))
      }(), Xx
    }

    function Yx() {
      if (null !== Ax || 0 === Nx.size) return;
      const xx = new Promise((xx => {
          Ax = xx
        })),
        Hx = `did not answer in ${Sx/1e3} s`;
      (0, cx.j)(xx, Sx, Hx).then((() => {
        Ax = null, Yx()
      }), (() => {
        Ax = null, Px(Hx)
      }))
    }

    function Fx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      xx.postMessage(Hx, Ox)
    }

    function ux(xx, Hx, Ox, rx) {
      let Kx = Hx.get(Ox);
      return void 0 === Kx && (Kx = rx().then((async Hx => {
        let {
          image: Ox,
          request: rx
        } = Hx;
        try {
          const Hx = await createImageBitmap(Ox);
          Fx(xx, rx(Hx), [Hx])
        } catch (Kx) {
          Px(`could not take an image (${String(Kx)})`)
        }
      })), Kx.catch((() => {
        Hx.get(Ox) === Kx && Hx.delete(Ox)
      })), Hx.set(Ox, Kx)), Kx
    }
    async function dx(xx, Hx) {
      Wx();
      const Ox = ix;
      if (null === Ox) return null;
      if (await xx(Ox), ix !== Ox) return null;
      const rx = ++jx;
      return new Promise((xx => {
        Nx.set(rx, xx), Fx(Ox, Hx(rx)), Yx()
      }))
    }

    function Gx(xx, Hx, Ox) {
      return dx((Hx => Promise.all([xx.top, xx.left, xx.right].map((xx => function(xx, Hx) {
        return ux(xx, fx, Hx, (async () => ({
          image: await ax(Hx),
          request: xx => ({
            type: "texture",
            url: Hx,
            bitmap: xx
          })
        })))
      }(Hx, xx))))), (rx => ({
        type: "draw",
        id: rx,
        ...xx,
        size: Hx,
        outlineWidth: Ox
      })))
    }

    function bx(xx, Hx, Ox, rx) {
      return dx((Ox => function(xx, Hx, Ox) {
        return ux(xx, Tx, Hx, (async () => {
          const {
            texture: xx,
            ...rx
          } = await Ox();
          return {
            image: await ax(xx),
            request: xx => ({
              type: "model",
              name: Hx,
              bitmap: xx,
              geometry: rx
            })
          }
        }))
      }(Ox, xx, Hx)), (Hx => ({
        type: "drawModel",
        id: Hx,
        name: xx,
        size: Ox,
        outlineWidth: rx
      })))
    }
  },
  42098: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Kx
    });
    var rx = Ox(2282);

    function Kx(xx, Hx, Ox) {
      return (0, rx.o)(xx, Hx) < Ox
    }
  },
  40722: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx,
      e: () => rx
    });
    const rx = 3e3,
      Kx = rx - 500
  },
  10191: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx
    });
    var rx = Ox(1438);

    function Kx(xx, Hx) {
      var Ox, Kx;
      try {
        const Ox = (0, rx.c)();
        if ("function" === typeof Ox) {
          const rx = new Ox(xx, Hx);
          if (rx.type === xx) return rx
        }
      } catch {}
      const hx = document.createEvent("Event");
      return hx.initEvent(xx, null !== (Ox = null === Hx || void 0 === Hx ? void 0 : Hx.bubbles) && void 0 !== Ox && Ox, null !== (Kx = null === Hx || void 0 === Hx ? void 0 : Hx.cancelable) && void 0 !== Kx && Kx), hx
    }
  },
  38919: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => ix,
      h: () => Dx,
      k: () => Xx,
      l: () => ox
    });
    var rx = Ox(409),
      Kx = Ox(778),
      hx = Ox(793),
      cx = Ox(29);
    const Jx = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      tx = "playSessionGameNameWithVariation",
      Sx = "wasMatchmakePlayer";

    function Dx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cx.j;
      (0, hx.i)(xx, Jx)
    }

    function ox() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cx.j).setItem(Sx, !0)
    }

    function ix() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cx.j;
      return (0, hx.d)(xx, Jx)
    }

    function Xx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cx.j;
      const Ox = (0, hx.d)(Hx, Jx),
        Dx = function(xx) {
          const Hx = xx.getItem(tx);
          return "string" !== typeof Hx ? null : Hx
        }(Hx),
        ox = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cx.j).getItem(Sx)
        }(Hx);
      let ix;
      return ix = null !== Ox && null !== Dx && (0, hx.f)(Hx, Jx) && function(xx, Hx, Ox) {
          const Kx = (0, rx.Yb)(xx),
            hx = (0, rx.Yb)(Hx),
            cx = (0, rx.Sb)(xx),
            Jx = (0, rx.Sb)(Hx);
          return !(Kx !== hx || !Ox) || Kx === hx && cx === Jx
        }(Dx, xx, ox) ? Ox : (0, Kx.d)(), (0, hx.k)(Hx, Jx, ix), Hx.setItem(tx, xx),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cx.j).removeItem(Sx)
        }(Hx), ix
    }
  },
  41385: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Dx
    });
    var rx = Ox(1399),
      Kx = Ox(1622),
      hx = Ox(17),
      cx = Ox(1595),
      Jx = Ox(1602),
      tx = Ox(1844),
      Sx = Ox(38919);

    function Dx(xx) {
      let {
        EH: Hx,
        RH: Ox
      } = xx;
      const Dx = null !== Hx && void 0 !== Hx ? Hx : (0, Jx.c)().gameNameWithVariation;
      (0, rx.G)(Dx) && ((0, Sx.l)(), (0, cx.Y)((() => {
        console.log("Received matchmaking order from game server to game", Hx), (0, hx.j)("inGameReplay"), (0, tx.navigatePreserveSearch)((0, Kx.d)(Dx, null !== Ox && void 0 !== Ox ? Ox : void 0))
      }), "video_start"))
    }
  },
  41573: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx
    });
    var rx = Ox(21),
      Kx = Ox(2379);

    function hx(xx) {
      var Hx, Ox;
      const hx = (0, Kx.r)(null !== (Hx = null === (Ox = Kx.v.toggleFreeCam) || void 0 === Ox ? void 0 : Ox[0]) && void 0 !== Hx ? Hx : null);
      rx.j.ao("showBottomMessage", {
        message: `Free Camera ${xx?"Enabled":"Disabled"}${hx?` - Press ${hx} to toggle`:""}`,
        timeoutLength: 2e3,
        type: "Warning"
      })
    }
  },
  41380: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Dx,
      d: () => tx,
      f: () => Sx,
      i: () => ox
    });
    var rx = Ox(2318),
      Kx = Ox(21),
      hx = Ox(1662),
      cx = Ox(1444);
    const Jx = new Map;

    function tx(xx, Hx) {
      Kx.j.ao("newUiRequest", {
        id: xx,
        clientParameters: Hx
      }, !0)
    }

    function Sx(xx) {
      Kx.j.ao("removeUiRequest", xx, !0);
      const Hx = Jx.get(xx);
      Hx && (Hx.tearDownNotification(), Jx.delete(xx))
    }

    function Dx() {
      Kx.j.ao("clearUiRequests");
      for (const xx of Jx.values()) xx.tearDownNotification();
      Jx.clear()
    }

    function ox(xx, Hx, Ox, Kx) {
      const tx = "string" === typeof Hx ? {
          translationKey: Hx
        } : Hx,
        Sx = hx.NotificationProvider.showPromptPopup({
          title: tx.translationKey,
          textOpts: {
            title: (0, cx.h)(tx.params, rx.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: Ox,
          unlockPointerKey: "uiRequestPopup"
        });
      Jx.set(xx, Sx), Sx.getResult().then((Hx => {
        Jx.delete(xx), "notificationTornDown" !== Hx && Kx(Hx)
      }))
    }
  },
  42126: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => ox,
      e: () => ix
    });
    var rx = Ox(212),
      Kx = Ox(42131);
    const hx = 20;

    function cx(xx) {
      return xx.map(Math.floor).join(" ")
    }

    function Jx(xx) {
      return null === xx.amount || 1 === xx.amount ? xx.name : `${xx.amount} ${xx.name}`
    }
    var tx = Ox(42140),
      Sx = Ox(2336),
      Dx = Ox(1602);

    function ox(xx, Hx) {
      if (!xx) return tx.c;
      const Ox = xx.playerFeet();
      if (!Ox) return "The player isn't in the world yet, so no blocks can be seen.";
      const hx = rx.i.Ro,
        cx = (0, Kx.f)(null !== Hx && void 0 !== Hx ? Hx : Ox, hx),
        Jx = xx.chunkBlocks(cx);
      return Jx ? (0, Kx.c)(cx, hx, ((Hx, Ox, rx) => {
        const Kx = Jx(Hx, Ox, rx);
        return 0 === Kx ? null : xx.blockName(Kx).split("|")[0]
      }), Ox) : `The chunk from ${cx.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${Ox.map(Math.floor).join(" ")}.`
    }

    function ix(xx) {
      var Hx, Ox, rx;
      if (!xx) return tx.f;
      const Kx = xx.playerFeet();
      if (!Kx) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: ox,
        heldSlot: ix
      } = xx.inventory();
      return function(xx) {
        const Hx = [];
        null !== xx.game && Hx.push(`Game: ${xx.game}.`);
        const Ox = null === xx.health ? "" : `, health ${Math.round(xx.health)}${null===xx.maxHealth?"":` of ${Math.round(xx.maxHealth)}`}`;
        Hx.push(`The player (the creator) stands at ${cx(xx.position)}${Ox}, ${xx.creative?"in":"not in"} creative mode.`);
        const rx = xx.slots[xx.heldSlot];
        Hx.push(rx ? `Holding (slot ${xx.heldSlot}): ${Jx(rx)}.` : `Holding nothing (slot ${xx.heldSlot} is empty).`);
        const Kx = xx.slots.flatMap(((xx, Hx) => xx ? [`slot ${Hx}: ${Jx(xx)}`] : []));
        Hx.push(Kx.length > 0 ? `Inventory: ${Kx.join(", ")}.` : "Inventory: empty.");
        const tx = Hx => Math.hypot(Hx.position[0] - xx.position[0], Hx.position[1] - xx.position[1], Hx.position[2] - xx.position[2]),
          Sx = [...xx.nearby].sort(((xx, Hx) => tx(xx) - tx(Hx)));
        if (0 === Sx.length) Hx.push("No other players or mobs are near enough to see.");
        else {
          Hx.push("Near them, nearest first:");
          for (const xx of Sx.slice(0, hx)) {
            const Ox = "player" === xx.kind ? `player "${xx.name||"?"}"` : xx.name && xx.name !== xx.kind ? `${xx.kind} "${xx.name}"` : xx.kind,
              rx = Math.round(tx(xx));
            Hx.push(`- ${Ox} at ${cx(xx.position)}, ${rx} block${1===rx?"":"s"} away`)
          }
          Sx.length > hx && Hx.push(`- and ${Sx.length-hx} more further away`)
        }
        return xx.droppedItems > 0 && Hx.push(`${xx.droppedItems} dropped item${1===xx.droppedItems?" is":"s are"} on the ground nearby.`), Hx.join("\n")
      }({
        game: null !== (Hx = (0, Dx.c)().gameNameWithVariation) && void 0 !== Hx ? Hx : null,
        position: Kx,
        health: null !== (Ox = Sx.b.get("_health")) && void 0 !== Ox ? Ox : null,
        maxHealth: null !== (rx = Sx.b.get("_totalMaxHealth")) && void 0 !== rx ? rx : null,
        creative: !0 === Sx.b.get("creative"),
        heldSlot: ix,
        slots: ox,
        nearby: xx.nearby(),
        droppedItems: xx.droppedItems()
      })
    }
  },
  43602: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      attachPlayGameSources: () => Br,
      playGameSources: () => wr
    });
    var rx = Ox(2318),
      Kx = Ox(43453),
      hx = Ox(5939),
      cx = Ox(38598),
      Jx = Ox(43586),
      tx = Ox(42106),
      Sx = Ox(21),
      Dx = Ox(5964),
      ox = Ox(5956),
      ix = Ox(43357),
      Xx = Ox(43383),
      Ix = Ox(43610),
      jx = Ox(43367);
    (0, jx.j)(Dx.dc.Chat, (xx => {
      if (xx.payloadKind !== ox.ac.Msgpack) return;
      const Hx = function(xx) {
        if (null === xx || "object" !== typeof xx || !("content" in xx)) return null;
        const {
          chatMsgId: Hx,
          worldCodeLineId: Ox,
          content: rx,
          chatterEId: Kx,
          chatterObjectsToReplay: hx
        } = xx;
        return {
          serverChatMsgId: null !== Hx && void 0 !== Hx ? Hx : void 0,
          worldCodeLineId: null !== Ox && void 0 !== Ox ? Ox : void 0,
          content: rx,
          chatterEId: void 0 === Kx || null === Kx ? void 0 : String(Kx),
          chatterObjectsToReplay: hx
        }
      }((0, ix.b)(xx.payload));
      null !== Hx && Sx.j.ao("chat", Hx, !0)
    })), (0, jx.j)(Dx.dc.ChatRemoved, (xx => {
      if (xx.payloadKind === ox.ac.Msgpack) {
        const {
          chatMsgId: Hx
        } = (0, ix.b)(xx.payload);
        Sx.j.ao("chatRemoved", Hx, !0)
      }
    }));
    const Nx = {
        chatReceived: (0, tx.k)((function(xx) {
          var Hx, Ox, rx;
          return {
            id: xx,
            name: null !== (Hx = Ix.f.getName(xx)) && void 0 !== Hx ? Hx : null,
            local: (0, Xx.f)() === xx,
            profileEffect: null !== (Ox = null === (rx = (0, Ix.j)(xx)) || void 0 === rx ? void 0 : rx.profileEffect) && void 0 !== Ox ? Ox : null
          }
        })),
        chatRemoved: tx.n
      },
      Ax = {
        sendChatMessage(xx) {
          var Hx, Ox;
          let {
            Uc: rx,
            channelName: Kx
          } = xx;
          return null !== (Hx = null === (Ox = (0, cx.g)()) || void 0 === Ox ? void 0 : Ox.clientApi.sendChat(rx, Kx)) && void 0 !== Hx && Hx
        }
      };
    var fx = Ox(212),
      Tx = Ox(2336),
      ax = Ox(43324),
      Px = Ox(42098);
    const zx = [0, 0, 0],
      Wx = {
        codeBlockClickable(xx) {
          var Hx;
          const Ox = (0, cx.g)();
          if (null === Ox || void 0 === Ox || !Ox.isSessionLive) return !1;
          const rx = Ox.api;
          if (0 !== (ax.r.playerFlags(rx.apiView, 0) & ax.Id.Crouching)) return !1;
          const Kx = rx.queries.directorEntity(rx.localId) >= ax.sb.BYTES ? rx.memoryData(rx.scratch(), ax.sb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === Kx) return !1;
          for (let hx = 0; hx < 3; hx++) zx[hx] = ax.sb.feet(Kx, 0, hx);
          return zx[1] += ax.sb.eyeHeight(Kx, 0), (0, Px.d)(zx, xx, null !== (Hx = Tx.b.get("blockReach")) && void 0 !== Hx ? Hx : fx.i.FA)
        }
      },
      Yx = {
        clickCodeBlock(xx) {
          var Hx;
          null === (Hx = (0, cx.g)()) || void 0 === Hx || Hx.clickCodeBlock(xx)
        }
      };
    var Fx = Ox(43336),
      ux = Ox(43614),
      dx = Ox(1235),
      Gx = Ox(41406),
      bx = Ox(5930),
      Mx = Ox(43349),
      Qx = Ox(43330),
      mx = Ox(43355);

    function sx(xx) {
      if (null === xx) return null;
      const Hx = [];
      for (const Ox of xx) {
        const xx = Object.keys(Ox)[0];
        if ("nx" === xx) {
          const {
            str: xx,
            style: rx,
            clickableUrl: Kx
          } = Ox.nx, hx = Object.keys(xx)[0], cx = xx[hx];
          "string" !== hx && "styledEntityName" !== hx && "styledTranslatedText" !== hx || Hx.push({
            str: cx,
            style: rx,
            clickableUrl: Kx
          })
        } else Hx.push(Ox[xx])
      }
      return Hx
    }
    const nx = {
      screenPos(xx) {
        var Hx, Ox;
        return null !== (Hx = null === (Ox = (0, cx.g)()) || void 0 === Ox ? void 0 : Ox.renderFrame.projectWorldPosToScreenPos(xx)) && void 0 !== Hx ? Hx : {
          x: 0,
          y: 0
        }
      }
    };
    let lx = !1;

    function ex() {
      lx || (lx = !0, (0, jx.j)(Dx.dc.ProgressBarUpdate, (xx => {
        const Hx = (0, mx.g)(xx);
        (0, mx.b)(Hx) && Sx.j.ao("progressBarUpdate", Hx, !0)
      })), (0, jx.j)(Mx.v, (xx => {
        const Hx = (0, mx.e)(Mx.v, xx);
        Hx && Sx.j.ao("middleScreenBarInitiate", {
          duration: Hx.Lh,
          Vh: Hx.Vh,
          horizBarRemOffset: Hx.wh
        }, !0)
      })), (0, jx.j)(Dx.dc.RemoveMiddleScreenBar, (() => {
        Sx.j.ao("middleScreenBarRemove")
      })), (0, jx.j)(Mx.eb, (xx => {
        const Hx = (0, mx.e)(Mx.eb, xx);
        if (Hx) {
          var Ox;
          const xx = Hx.cK ? null === (Ox = (0, cx.g)()) || void 0 === Ox ? void 0 : Ox.renderFrame.projectDirectionToScreenPos(Hx.cK) : void 0;
          Sx.j.ao("sendHitmarker", {
            qh: Hx.qh,
            screenPos: xx
          }, !0)
        }
      })), (0, jx.j)(Mx.ib, (xx => {
        const Hx = (0, mx.e)(Mx.ib, xx);
        if (Hx) {
          const {
            id: xx,
            position: Ox,
            style: rx,
            lH: Kx,
            pH: hx
          } = Hx;
          Sx.j.ao("setDirectionArrow", {
            id: xx,
            position: Ox,
            style: rx,
            text: sx(Kx),
            pH: hx
          }, !0)
        }
      })), (0, jx.j)(Mx.f, (xx => {
        const Hx = (0, mx.e)(Mx.f, xx);
        Hx && Sx.j.ao("clearDirectionArrow", {
          id: Hx.id
        }, !0)
      })), (0, jx.j)(Mx.n, (xx => {
        const Hx = (0, mx.e)(Mx.n, xx);
        Hx && Sx.j.ao("flyingMiddleMessage", {
          content: sx(Hx.mx),
          Ex: Hx.Ex,
          Rx: Hx.Rx
        }, !0)
      })), (0, jx.j)(Dx.dc.WorldVariation, (xx => {
        const Hx = (0, mx.g)(xx);
        if ("string" === typeof Hx) {
          const xx = Hx === dx.f ? null : {
            message: `Currently loaded as variation: ${Hx}`,
            type: "Warning"
          };
          Sx.j.ao("showPermanentBottomMessage", xx, !0)
        }
      })), (0, jx.j)(Mx.F, (xx => {
        const Hx = (0, mx.e)(Mx.F, xx);
        Hx && function(xx, Hx) {
          const {
            type: Ox,
            params: rx
          } = (0, Gx.e)(Hx), Kx = {
            ...rx
          };
          for (const hx of Gx.b) Kx[hx] && (Kx[hx] = sx(Kx[hx]));
          bx.b.queueQTE(xx, Ox, Kx).getResult().then((Hx => {
            var Ox;
            "boolean" === typeof Hx && (null === (Ox = (0, cx.g)()) || void 0 === Ox || Ox.send(Qx.c.QteResponse, {
              qteId: xx,
              qteResponse: Hx
            }))
          }))
        }(Hx.id, Hx.EO)
      })), (0, jx.j)(Mx.V, (xx => {
        const Hx = (0, mx.e)(Mx.V, xx);
        "number" === typeof Hx && bx.b.cancelQTE(Hx)
      })), (0, jx.d)((() => {
        bx.b.reset()
      })), (0, jx.g)((() => {
        bx.b.reset()
      })), (0, jx.j)(Dx.dc.EditItemCraftingRecipes, (xx => {
        const Hx = (0, mx.g)(xx);
        (0, mx.b)(Hx) && Sx.j.ao("craftingRecipesEdited", {
          itemName: Hx.craftingRecipeItemName,
          recipesForItem: Hx.recipesForItem
        })
      })), (0, jx.j)(Mx.R, (xx => {
        const Hx = (0, mx.e)(Mx.R, xx);
        Hx && Sx.j.ao("craftingRecipesEdited", {
          itemName: Hx.VH,
          recipesForItem: []
        })
      })))
    }
    var px = Ox(17);
    const Ex = [{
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

    function Rx(xx) {
      return ax.r.playerFlags(xx.api.apiView, 0)
    }
    const Ux = {
        freeCamera: (0, Xx.b)((xx => () => {
          const Hx = xx.isSessionLive && 0 !== (Rx(xx) & ax.Id.FreeCamMoves),
            Ox = xx.freeCameraAllowed() && null === px.b.get("scriptedCameraFacing");
          return Ex[(Ox ? 2 : 0) + (Hx ? 1 : 0)]
        }), Ex[0], (xx => (0, hx.q)(xx)))
      },
      qx = {
        setFreeCameraMovesFly: xx => {
          var Hx;
          null === (Hx = (0, cx.g)()) || void 0 === Hx || Hx.setFreeCameraMovesFly(xx)
        }
      },
      Lx = {
        freeCameraPos: () => {
          const xx = (0, cx.g)();
          return null !== xx && void 0 !== xx && xx.isSessionLive && xx.renderFrame.hasView && 0 !== (Rx(xx) & ax.Id.FreeCam) ? xx.renderFrame.cameraPosition : null
        }
      };
    var Vx = Ox(41573);
    let wx = !1,
      Bx = !1;

    function Zx() {
      const xx = (0, cx.g)();
      if (null === xx || void 0 === xx || !xx.isSessionLive) return void(wx = !1);
      const Hx = 0 !== (ax.r.playerFlags(xx.api.apiView, 0) & ax.Id.FreeCam);
      Hx !== wx && (wx = Hx, (0, Vx.b)(Hx))
    }
    var gx = Ox(409),
      Cx = Ox(39388),
      kx = Ox(2346);
    var yx = Ox(40722),
      vx = Ox(43617),
      xH = Ox(43374);
    const HH = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let OH = "off";

    function rH(xx) {
      var Hx;
      return null === xx ? null : {
        label: null !== (Hx = (0, vx.e)(xx, "interactionPrompt")) && void 0 !== Hx ? Hx : null
      }
    }
    const KH = new Map([
      [ax.uc.Open, {
        label: tx.h.open
      }],
      [ax.uc.Close, {
        label: tx.h.close
      }],
      [ax.uc.Milk, {
        label: tx.h.milk
      }],
      [ax.uc.Shear, {
        label: tx.h.shear
      }],
      [ax.uc.Tame, {
        label: tx.h.tame
      }],
      [ax.uc.Feed, {
        label: tx.h.feed
      }],
      [ax.uc.Ride, {
        label: tx.h.ride
      }]
    ]);
    class hH {
      constructor() {
        this.target = HH, this.uJ = ax.fd, this.optionName = null, this.pickaxe = new tx.d
      }
      read(xx) {
        var Hx;
        const Ox = ax.r.targetBlockId(xx.api.apiView, 0);
        Ox !== this.uJ && (this.uJ = Ox, this.optionName = Ox === ax.fd ? null : `${xx.tables.getMetaInfo(Ox).rootName}CrosshairText`);
        const rx = null === this.optionName ? null : null !== (Hx = xx.tables.getClientOption(this.optionName)) && void 0 !== Hx ? Hx : null;
        this.pickaxe.update(function(xx, Hx) {
          var Ox, rx, Kx;
          if (0 === (ax.r.playerFlags(xx.api.apiView, 0) & ax.Id.Breaking) || Hx === ax.fd || 0 === Hx) return null;
          const {
            tables: hx
          } = xx;
          if (!0 === hx.getClientOption("creative")) return null;
          const cx = hx.nameOfId(Hx),
            Jx = null === (Ox = xx.items.UJ()) || void 0 === Ox ? void 0 : Ox.name,
            tx = null !== (rx = hx.getItemStat(cx, "harvestLevel")) && void 0 !== rx ? rx : 0;
          return (0, gx.Fc)({
            blockHarvestType: hx.getDefaultItemStat(cx, "harvestType"),
            blockHarvestLevel: hx.getDefaultItemStat(cx, "harvestLevel"),
            harvestLevel: tx,
            heldToolType: void 0 === Jx ? void 0 : hx.getDefaultItemStat(Jx, "harvests"),
            heldToolLevel: void 0 === Jx ? void 0 : hx.getDefaultItemStat(Jx, "level")
          }) && null !== (Kx = Cx.o[tx]) && void 0 !== Kx ? Kx : null
        }(xx, Ox)), xx.watchPromptPick(OH);
        const Kx = "touch" === OH ? function(xx) {
          var Hx;
          const Ox = xx.interactLabel;
          return Ox === ax.uc.Entity ? rH(xx.promptEntity) : Ox === ax.uc.TameWith ? {
            label: (0, tx.v)(xx.tables.nameOfId(xx.interactIcon))
          } : null !== (Hx = KH.get(Ox)) && void 0 !== Hx ? Hx : null
        }(xx) : rH(xx.promptEntity);
        return this.target = (0, kx.s)(this.target, {
          interactPrompt: Kx,
          blockText: rx,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let cH = null;
    const JH = {
      current: () => {
        var xx, Hx;
        return null !== (xx = null === (Hx = cH) || void 0 === Hx ? void 0 : Hx.target) && void 0 !== xx ? xx : HH
      },
      watch: xx => {
        const Hx = new hH;
        cH = Hx;
        const Ox = (0, Xx.g)((Ox => {
          let rx = Hx.read(Ox);
          xx(rx);
          const Kx = (0, hx.r)((() => {
            const Kx = Hx.read(Ox);
            Kx !== rx && (rx = Kx, xx(Kx))
          }));
          return () => {
            Kx(), Ox.watchPromptPick("off")
          }
        }));
        return () => {
          Ox(), cH === Hx && (cH = null)
        }
      }
    };
    let tH = Number.NEGATIVE_INFINITY;
    const SH = {
        health: tx.r,
        aura: tx.i,
        hotbar: xH.b.states.hotbar,
        heldItemAim: xH.b.states.heldItemAim,
        crouching: (0, Xx.b)((xx => function(xx) {
          const Hx = () => 0 !== (ax.r.playerFlags(xx.apiView, 0) & ax.Id.Crouching);
          return {
            current: Hx,
            watch(xx) {
              let Ox = Hx();
              return (0, hx.q)((() => {
                const rx = Hx();
                rx !== Ox && (Ox = rx, xx(rx))
              }))
            }
          }
        }(xx.api).current), !1, (xx => (0, hx.q)(xx))),
        flight: (0, Xx.b)((xx => () => function(xx) {
          const Hx = ax.r.playerFlags(xx.apiView, 0);
          return (0, tx.p)(0 !== (Hx & ax.Id.CanFly), 0 !== (Hx & ax.Id.Flying))
        }(xx.api)), (0, tx.p)(!1, !1), (xx => (0, hx.q)(xx))),
        gliderBoostFuel: (0, Xx.b)((xx => () => ax.r.gliderBoostFuel(xx.api.apiView, 0)), 0, (xx => (0, hx.q)(xx))),
        crosshairTarget: JH
      },
      DH = {
        hotbarSlotRequested: xH.b.events.hotbarSlotRequested,
        hotbarScrolled: xH.b.events.hotbarScrolled,
        numberKeyPressed: xH.b.events.numberKeyPressed,
        shotDamageToShow: (0, tx.t)((xx => !0 === (0, vx.e)(xx, "showDamageAmounts")))
      },
      oH = {
        selectHotbarSlot: xH.b.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: xx => {
          OH = xx
        }
      },
      iH = {
        momentumFrac: function() {
          var xx, Hx, Ox;
          const rx = (0, cx.g)(),
            Kx = null === rx || void 0 === rx || null === (xx = rx.items.UJ()) || void 0 === xx || null === (Hx = xx.attributes) || void 0 === Hx || null === (Ox = Hx.customAttributes) || void 0 === Ox ? void 0 : Ox.enchantments;
          if (null === rx) return tH = Number.NEGATIVE_INFINITY, 0;
          const hx = performance.now();
          return 0 !== (ax.r.playerFlags(rx.api.apiView, 0) & ax.Id.Breaking) && (tH = hx), null === Kx || void 0 === Kx || !Kx.Momentum || hx - tH >= yx.e ? 0 : Math.max(0, ax.r.momentumFrac(rx.api.apiView, 0))
        }
      };
    var XH = Ox(43328);
    const IH = {
      lobbyManage(xx) {
        var Hx;
        null === (Hx = (0, cx.g)()) || void 0 === Hx || Hx.send(Qx.c.LobbyManage, xx)
      }
    };
    var jH = Ox(1419),
      NH = Ox(38934),
      AH = Ox(10274),
      fH = Ox(1975),
      TH = Ox(3594),
      aH = Ox(5969);
    let PH = !1;

    function zH(xx) {
      PH = xx
    }

    function WH() {
      "inGame" !== px.b.get("gameState") || (0, fH.n)() || Sx.j.ao("ctrlCrouchWithoutFullscreen")
    }
    let YH = !1;
    const FH = {
        OpenEmoteWheel: () => {
          zH(!0), YH = !0, queueMicrotask((() => {
            YH && (YH = !1, Sx.j.ao("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          Sx.j.ao("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, NH.d)() || Sx.j.ao("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, NH.d)() || Sx.j.ao("XKeyPressed")
        },
        CtrlCrouch: WH,
        "primary-fire": () => {
          Sx.j.ao("mouseState", {
            TJ: jH.c.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          Sx.j.ao("mouseState", {
            TJ: jH.c.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          Sx.j.ao("mouseState", {
            TJ: jH.c.TouchDownLong,
            isDown: !0
          })
        }
      },
      uH = {
        OpenEmoteWheel: () => {
          zH(!1), YH ? (YH = !1, (0, AH.c)() || Sx.j.ao("requestEmoteWheelHoldOpen")) : Sx.j.ao("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: WH,
        "primary-fire": () => {
          Sx.j.ao("mouseState", {
            TJ: jH.c.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          Sx.j.ao("mouseState", {
            TJ: jH.c.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          Sx.j.ao("mouseState", {
            TJ: jH.c.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let dH = !1;

    function GH() {
      dH || (dH = !0, (0, aH.k)((xx => {
        if ((0, Kx.b)()) return;
        const Hx = (0, aH.g)(xx) ? "primary-fire" : xx.action;
        var Ox;
        if (xx.down) {
          if (0 === (xx.flags & TH.c.Synthetic)) {
            var rx;
            null === (rx = FH[Hx]) || void 0 === rx || rx.call(FH)
          }
        } else null === (Ox = uH[Hx]) || void 0 === Ox || Ox.call(uH)
      })))
    }
    var bH = Ox(390),
      MH = Ox(99),
      QH = Ox(29),
      mH = Ox(43476),
      sH = Ox(1602),
      nH = Ox(3624);
    let lH = !1;
    const eH = {
      sendCodeCollab(xx) {
        var Hx;
        null === (Hx = (0, cx.g)()) || void 0 === Hx || Hx.send(Qx.c.CodeCollab, (0, Qx.l)(xx), (0, nH.f)(xx))
      }
    };
    var pH = Ox(41473),
      EH = Ox(10191);
    let RH = null,
      UH = !1,
      qH = null;

    function LH() {
      return "inGame" === px.b.get("gameState") && !(0, NH.d)()
    }
    const VH = {
        OpenInventory: xx => {
          (0, fH.K)(xx, "inventory", (0, XH.l)())
        },
        OpenShop: xx => {
          RH && LH() && (0, fH.G)(xx, bH.m.SHOP, !RH.shopIsEmpty(Tx.b.get("shopInfo")))
        },
        OpenLobbyLeaderboard: xx => {
          var Hx, Ox;
          LH() && (0, fH.M)(xx, (0, pH.e)({
            lobbyLeaderboardInfo: Tx.b.get("lobbyLeaderboardInfo"),
            lobbyManage: Tx.b.get("lobbyManage")
          }), null !== (Hx = null === (Ox = RH) || void 0 === Ox ? void 0 : Ox.getClientGameLeaderboardKey()) && void 0 !== Hx ? Hx : null)
        },
        OpenTasksAndLeaderboard: xx => {
          var Hx;
          const Ox = null === (Hx = RH) || void 0 === Hx ? void 0 : Hx.getClientGameMapKey();
          Ox ? (0, fH.N)(xx, !0, Ox) : (0, fH.K)(xx, "retentionFeatures", !(!Tx.b.get("_tasks") && !Tx.b.get("_availableLeaderboards")))
        },
        OpenInviteLink: xx => {
          (0, fH.K)(xx, "inviteLink", MH.featureFlags.canUseInviteLinks)
        },
        OpenCodeEditor: xx => {
          LH() && function(xx) {
            const Hx = (0, cx.g)(),
              Ox = null !== Hx && void 0 !== Hx && Hx.isSessionLive ? Hx.api : null,
              rx = Ox ? Ox.fW(Ox.localId) : null;
            (0, fH.N)(xx, null !== rx && (0, nH.e)((0, sH.c)()), (() => {
              (0, nH.i)(rx)
            }))
          }(xx)
        },
        HideUi: () => {
          Sx.j.ao("showUi", !1)
        }
      },
      wH = {
        HideUi: () => {
          Sx.j.ao("showUi", !0)
        }
      };

    function BH() {
      UH || (UH = !0, Ox.e(179).then((() => Ox(65444))).then((xx => {
        RH = xx
      }), (xx => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", xx)
      })), (0, mH.x)((xx => {
        xx || !(0, mH.h)() || (0, MH.isMobile)() || !QH.g.getItem("disableFullscreen") || (0, fH.j)() || px.b.set({
          openEverythingMenuName: bH.m.SETTINGS
        })
      })), (0, aH.k)((xx => {
        let {
          action: Hx,
          down: Ox,
          press: rx
        } = xx;
        var hx, cx;
        (0, Kx.b)() || (Ox ? null === (hx = VH[Hx]) || void 0 === hx || hx.call(VH, function(xx) {
          var Hx;
          if (0 === xx || (null === (Hx = qH) || void 0 === Hx ? void 0 : Hx.press) !== xx) {
            const Hx = {
              press: xx,
              event: (0, EH.c)("inputAction")
            };
            qH = Hx, queueMicrotask((() => {
              qH === Hx && (qH = null)
            }))
          }
          return qH.event
        }(rx)) : null === (cx = wH[Hx]) || void 0 === cx || cx.call(wH))
      })))
    }
    var ZH = Ox(41397),
      gH = Ox(41385),
      CH = Ox(41380);
    const kH = {
      completeTask(xx) {
        var Hx;
        null === (Hx = (0, cx.g)()) || void 0 === Hx || Hx.send(Qx.c.CompleteTask, (0, Qx.p)(xx))
      },
      setServerCookie(xx) {
        var Hx;
        let {
          key: Ox,
          value: rx
        } = xx;
        null === (Hx = (0, cx.g)()) || void 0 === Hx || Hx.send(Qx.c.GeneralCookieSet, (0, Qx.r)({
          Zc: Ox,
          gc: rx
        }))
      },
      answerUiRequest(xx) {
        var Hx;
        let {
          id: Ox,
          St: rx
        } = xx;
        null === (Hx = (0, cx.g)()) || void 0 === Hx || Hx.send(Qx.c.UiRequestResp, (0, Qx.J)({
          Ft: Ox,
          ut: rx,
          dt: 5
        }))
      },
      chooseRewardedAd(xx) {
        var Hx;
        let {
          id: Ox,
          St: rx
        } = xx;
        null === (Hx = (0, cx.g)()) || void 0 === Hx || Hx.send(Qx.c.UiRequestResponded, (0, Qx.I)({
          id: Ox,
          St: rx
        }))
      },
      requestLeaderboard(xx) {
        var Hx;
        let {
          category: Ox,
          timeframe: rx,
          seeTop: Kx
        } = xx;
        null === (Hx = (0, cx.g)()) || void 0 === Hx || Hx.send(Qx.c.LeaderboardRequest, {
          category: Ox,
          timeframe: rx,
          seeTop: Kx
        })
      }
    };
    let yH = !1;
    const vH = fx.i.zA / 2,
      xO = [vH, -vH, -vH, -vH, vH, vH, -vH, vH],
      HO = [0, 0, 0];

    function OO(xx, Hx, Ox) {
      for (let rx = 0; rx < xx.length; rx += 2)
        if (xx[rx] === Hx && xx[rx + 1] === Ox) return !0;
      return !1
    }
    const rO = {
      blocksStandingOn: function() {
        const xx = (0, cx.g)();
        if (null === xx) return [];
        const {
          api: Hx,
          chunks: Ox,
          tables: rx
        } = xx;
        if (!Hx.readPosition(Hx.localId, HO)) return [];
        const [Kx, hx, Jx] = HO, tx = Math.ceil(hx) - 1, Sx = [], Dx = [];
        for (let cx = 0; cx < xO.length; cx += 2) {
          const xx = Kx + xO[cx],
            Hx = Jx + xO[cx + 1];
          if (Number.isInteger(xx) || Number.isInteger(Hx)) continue;
          const hx = Math.floor(xx),
            ox = Math.floor(Hx);
          if (OO(Dx, hx, ox)) continue;
          const ix = Ox.uJ(hx, tx, ox);
          rx.isSolidBlockId(ix) && (Dx.push(hx, ox), Sx.push(rx.nameOfId(ix)))
        }
        return Sx
      },
      dropAhead: function() {
        const xx = (0, cx.g)();
        return null !== xx && 0 !== (ax.r.playerFlags(xx.api.apiView, 0) & ax.Id.DropAhead)
      }
    };
    var KO = Ox(39280),
      hO = Ox(41449),
      cO = Ox(36111),
      JO = Ox(1662),
      tO = Ox(43389);
    const SO = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      DO = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function oO() {
      const xx = new Set;
      return {
        add: Hx => (xx.add(Hx), () => {
          xx.delete(Hx)
        }),
        fire() {
          for (const Hx of xx) Hx()
        }
      }
    }
    const iO = Object.freeze([]);

    function XO(xx, Hx) {
      let Ox, {
        rereads: rx,
        followLocalId: Kx
      } = Hx;
      const cx = () => (Ox = (0, kx.s)(Ox, xx()), Ox);
      return {
        current: cx,
        watch(xx) {
          const Hx = (0, Ix.d)((Hx => {
            rx(Hx) && xx(cx())
          }));
          if (!Kx) return Hx;
          let Ox = (0, Xx.f)();
          const Jx = (0, hx.r)((() => {
            const Hx = (0, Xx.f)();
            Hx !== Ox && (Ox = Hx, xx(cx()))
          }));
          return () => {
            Hx(), Jx()
          }
        }
      }
    }
    const IO = {
        players: XO((function() {
          const xx = Ix.f.ids(),
            Hx = {};
          for (const hx of xx) {
            var Ox, rx, Kx;
            Hx[hx] = {
              name: null !== (Ox = Ix.f.getName(hx)) && void 0 !== Ox ? Ox : null,
              ranks: null !== (rx = Ix.f.getSetting(hx, "ranks")) && void 0 !== rx ? rx : iO,
              cosmetics: null !== (Kx = (0, Ix.j)(hx)) && void 0 !== Kx ? Kx : null
            }
          }
          return {
            ids: xx,
            byId: Hx,
            localId: (0, Xx.f)()
          }
        }), {
          rereads: xx => "roster" !== xx.kind || xx.members || xx.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: XO((function() {
          const xx = {};
          for (const Kx of Ix.f.ids()) {
            var Hx, Ox, rx;
            xx[Kx] = {
              colour: null !== (Hx = Ix.f.getSetting(Kx, "colorInLobbyLeaderboard")) && void 0 !== Hx ? Hx : null,
              values: null !== (Ox = Ix.f.getSetting(Kx, "lobbyLeaderboardValues")) && void 0 !== Ox ? Ox : null,
              tags: null !== (rx = Ix.f.getSetting(Kx, "lobbyLeaderboardTags")) && void 0 !== rx ? rx : null
            }
          }
          return xx
        }), {
          rereads: function(xx) {
            if ("roster" !== xx.kind) return "reset" === xx.kind;
            const {
              members: Hx,
              settings: Ox
            } = xx;
            return Hx || Ox.has("colorInLobbyLeaderboard") || Ox.has("lobbyLeaderboardValues") || Ox.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      jO = {
        cosmeticsUpdated: {
          watch: xx => (0, Ix.d)((Hx => {
            if ("cosmetics" !== Hx.kind) return;
            const Ox = (0, Xx.f)();
            xx(Hx.updates.map((xx => {
              let {
                mH: Hx,
                sH: rx,
                nH: Kx
              } = xx;
              return {
                local: Hx === Ox,
                sH: rx,
                nH: Kx
              }
            })))
          }))
        }
      };
    var NO = Ox(4259),
      AO = Ox(2082),
      fO = Ox(786),
      TO = Ox(43527);
    let aO = !1,
      PO = null;
    const zO = {
      setShopOpen(xx) {
        var Hx;
        null === (Hx = (0, cx.g)()) || void 0 === Hx || Hx.send(Qx.c.ShopMenuChanged, (0, Qx.F)(xx))
      },
      buyShopItem(xx) {
        var Hx;
        let {
          categoryKey: Ox,
          itemKey: rx,
          userInput: Kx
        } = xx;
        null === (Hx = (0, cx.g)()) || void 0 === Hx || Hx.send(Qx.c.ItemBought, {
          categoryKey: Ox,
          itemKey: rx,
          shopVersion: Tx.b.get("_shopVersion"),
          userInput: Kx
        })
      }
    };
    let WO = !1;
    var YO = Ox(5983);
    const FO = TH.z.LookFrozen | TH.z.ClicksSuppressed;

    function uO(xx, Hx) {
      var Ox;
      null !== (Ox = (0, cx.g)()) && void 0 !== Ox && Ox.send(xx, Hx) || console.warn(`[bloxd-wasm-client] message ${xx} not sent: no live game or the core's command ring is full`)
    }(0, jx.j)(Mx.jb, (xx => {
      const Hx = (0, mx.e)(Mx.jb, xx);
      void 0 !== Hx && Sx.j.ao("setDiscordReportKey", Hx)
    }));
    const dO = {
      ignorePlayer(xx) {
        uO(Qx.c.IgnoreUser, (0, Qx.s)({
          dJ: xx
        }))
      },
      reportPlayer(xx) {
        let {
          playerId: Hx,
          chatMsgId: Ox,
          contextChatMsgIds: rx,
          policy: Kx,
          details: hx
        } = xx;
        uO(Qx.c.UserReport, (0, Qx.S)({
          Mt: Hx,
          Qt: Ox,
          policy: Kx,
          Nc: hx,
          st: rx
        }))
      },
      reportWorldCodeChat(xx) {
        let {
          chatMsgId: Hx,
          policy: Ox,
          details: rx
        } = xx;
        uO(Qx.c.UserReport, (0, Qx.S)({
          Mt: "",
          Qt: Hx,
          policy: Ox,
          Nc: rx,
          st: []
        }))
      },
      requestDiscordReportKey(xx) {
        uO(Qx.c.ReqDiscordReportKey, (0, Qx.z)(xx))
      },
      reportLobbyOrGame(xx) {
        let {
          target: Hx,
          policy: Ox,
          details: rx
        } = xx;
        "customGame" === Hx ? uO(Qx.c.CustomGameReport, (0, Qx.q)({
          policy: Ox,
          Nc: rx
        })) : uO(Qx.c.LobbyReport, (0, Qx.v)({
          policy: Ox,
          Nc: rx
        }))
      },
      updateMyCosmetic(xx) {
        uO(Qx.c.UpdateMyCosmetic, (0, Qx.O)(xx))
      },
      holdEmoteWheel(xx) {
        !xx || PH ? (0, YO.l)(FO, xx ? FO : 0) : Sx.j.ao("requestEmoteWheelHoldRelease")
      }
    };
    var GO = Ox(43620),
      bO = Ox(10785),
      MO = Ox(42121);
    const QO = [0, 0, 0],
      mO = [0, 0, 0],
      sO = [0, 0, 0],
      nO = {
        blockAtViewPoint(xx) {
          let {
            x: Hx,
            y: Ox
          } = xx;
          const rx = (0, cx.g)();
          if (null === rx || void 0 === rx || !rx.renderFrame.hasView) return null;
          const {
            renderFrame: Kx,
            clientApi: hx,
            api: Jx
          } = rx;
          let tx = 0;
          return (0, MO.g)(((xx, Hx, Ox) => (tx = hx.getBlockId(xx, Hx, Ox), 0 !== tx)), Kx.cameraPosition, (0, MO.k)((xx => ax.r.viewProj(Jx.apiView, 0, xx)), Hx, Ox, QO), MO.c, mO, sO) ? {
            pos: [mO[0], mO[1], mO[2]],
            normal: [sO[0], sO[1], sO[2]],
            name: (0, bO.f)(tx)
          } : null
        }
      },
      lO = {
        setBlockHighlight(xx) {
          var Hx;
          null === (Hx = (0, cx.g)()) || void 0 === Hx || Hx.setBlockHighlight(xx)
        }
      };
    var eO = Ox(2322),
      pO = Ox(38862),
      EO = Ox(43506),
      RO = Ox(43623),
      UO = Ox(2359),
      qO = Ox(279);
    const LO = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      VO = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * LO.fallbackRem,
        asked: new Set
      },
      wO = 2e3,
      BO = 4;
    let ZO = [],
      gO = !1,
      CO = !1,
      kO = !1;
    const yO = new Set,
      vO = [];
    let xr = 0,
      Hr = null;

    function Or() {
      return gO && (0, pO.g)()
    }

    function rr() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rx.gameBridge.latest("inventory");
      if (kO && !CO) {
        for (const Ox of xx.player) {
          var Hx;
          if (null !== Ox) Kr(null !== (Hx = Ox.icon) && void 0 !== Hx ? Hx : Ox.name, LO)
        }
        for (const xx of [...ax.K, ...ZO]) Kr(xx, VO);
        cr()
      }
    }

    function Kr(xx, Hx) {
      Hx.asked.has(xx) || yO.has(xx) || ("model" === rx.gameBridge.lookup("itemIcon", xx).kind ? (Hx.asked.add(xx), vO.push({
        name: xx,
        slot: Hx
      })) : yO.add(xx))
    }

    function hr(xx) {
      ZO = xx, rr()
    }

    function cr() {
      !kO || CO || null !== Hr || 0 === vO.length || xr >= BO || (Hr = (0, qO.b)((() => {
        Hr = null;
        const xx = vO.shift();
        void 0 !== xx && kO && (xr++, async function(xx, Hx) {
          var Ox, Kx;
          if (await (0, pO.n)(), !kO) return void Hx.asked.delete(xx);
          if (!(0, pO.g)()) return void(CO = !0);
          const hx = window.devicePixelRatio,
            cx = null !== (Ox = null === (Kx = document.querySelector(Hx.icon)) || void 0 === Kx ? void 0 : Kx.getBoundingClientRect().width) && void 0 !== Ox ? Ox : 0,
            Jx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            tx = Math.round((cx > 0 ? cx : Hx.fallbackRem * Jx) * hx);
          try {
            await rx.gameBridge.query("blockIcon", {
              name: xx,
              size: tx,
              lineWidth: (0, UO.e)(hx)
            }) || Hx.asked.delete(xx)
          } catch {
            Hx.asked.delete(xx)
          }
        }(xx.name, xx.slot).finally((() => {
          xr--, cr()
        })), cr())
      }), {
        timeoutMs: wO
      }))
    }
    var Jr = Ox(5591),
      tr = Ox(5559),
      Sr = Ox(43627),
      Dr = Ox(4787),
      or = Ox(4792);
    let ir = null,
      Xr = null;

    function Ir(xx) {
      const Hx = xx.startsWith(or.m),
        [Ox, rx = Ox, Kx = Ox] = (Hx ? xx.slice(or.m.length) : xx).split(or.j);
      return {
        top: Ox,
        left: rx,
        right: Kx,
        half: Hx
      }
    }

    function jr(xx) {
      const Hx = null === ir ? void 0 : (0, Dr.e)(xx),
        Ox = void 0 === Hx ? 0 : ir.codes[Hx];
      return 0 === Ox ? void 0 : ir.pool[Ox - 1]
    }
    var Nr = Ox(4778),
      Ar = Ox(5550),
      fr = Ox(5582),
      Tr = Ox(38403),
      ar = Ox(38412);
    const Pr = "item:";
    let zr = null,
      Wr = null,
      Yr = null,
      Fr = null,
      ur = !1,
      dr = !1;

    function Gr() {
      return dr || (dr = !0, (0, fr.m)().then((xx => {
        xx && (0, eO.e)()
      }))), Yr ??= Promise.all([(0, Nr.e)(), (Xr ??= Ox.e(1).then((() => Ox(65457))).then((xx => {
        let {
          BLOCK_FACE_RUNS: Hx,
          BLOCK_FACES: Ox,
          MAX_FACE_ITEM_ID: rx
        } = xx;
        ir = {
          codes: (0, or.D)(Hx, rx + 1),
          pool: Ox.split(or.s).map(Ir)
        }
      }), (xx => {
        throw Xr = null, xx
      })), Xr), (0, ar.e)(), Ox.e(227).then((() => Ox(35985)))]).then((xx => {
        let [, , Hx, Ox] = xx;
        Hx.followBundledTextures(), zr = Hx, Wr = Ox, (0, eO.e)()
      }), (xx => {
        Yr = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", xx)
      })), Yr
    }

    function br(xx) {
      var Hx, Ox;
      return null !== (Hx = null === (Ox = (0, Tr.h)()) || void 0 === Ox ? void 0 : Ox.textureUrl(xx)) && void 0 !== Hx ? Hx : zr.itemSpriteUrl(xx)
    }

    function Mr(xx) {
      var Hx, Ox;
      return null !== (Hx = null === (Ox = (0, Tr.h)()) || void 0 === Ox ? void 0 : Ox.textureUrl(xx)) && void 0 !== Hx ? Hx : zr.blockTextureUrl(xx)
    }

    function Qr(xx) {
      var Hx;
      return null !== (Hx = (0, Nr.b)(xx)) && void 0 !== Hx ? Hx : xx
    }

    function mr(xx, Hx) {
      var Ox, rx, Kx;
      return null !== (Ox = null !== (rx = null !== (Kx = Mr(xx)) && void 0 !== Kx ? Kx : null === Hx || void 0 === Hx ? void 0 : Hx.rotated[xx]) && void 0 !== rx ? rx : null === Hx || void 0 === Hx ? void 0 : Hx.animated[xx]) && void 0 !== Ox ? Ox : zr.notFoundUrl()
    }

    function sr(xx) {
      return void 0 !== (0, Dr.e)(xx) ? xx : /^[1-9][0-9]*$/.test(xx) ? (0, Dr.i)(Number(xx)) : void 0
    }

    function nr(xx) {
      var Hx;
      if (xx.startsWith(Pr)) {
        var Ox;
        const Hx = (0, Nr.b)(xx.slice(5));
        return null !== (Ox = void 0 === Hx ? null : br(Hx)) && void 0 !== Ox ? Ox : zr.notFoundUrl()
      }
      return null !== (Hx = zr.particleUrl(xx)) && void 0 !== Hx ? Hx : zr.notFoundUrl()
    }

    function lr(xx, Hx) {
      return "StairsBlock" === xx ? xx : Hx ? "SlabBlock" : "CubeBlock"
    }
    const er = {
        async blockIcon(xx) {
          var Hx;
          let {
            name: rx,
            size: Kx,
            lineWidth: hx
          } = xx;
          await Gr();
          const cx = null !== (Hx = sr(rx)) && void 0 !== Hx ? Hx : rx,
            Jx = (0, fr.h)(cx, Kx, hx);
          if (null !== Jx) return Jx;
          const tx = jr(cx),
            Sx = (0, Dr.e)(cx),
            Dx = void 0 === Sx || null === Wr ? void 0 : Wr.itemTypeNameOf(Sx);
          if (null === zr || void 0 === tx) return "";
          const ox = [tx.top, tx.left, tx.right].some((xx => null === Mr(xx))),
            ix = ox ? await (Fr ??= Ox.e(239).then((() => Ox(36166))).then((xx => (ur && (ur = !1, (0, eO.e)()), {
              rotated: xx.rotatedBlockTextures,
              animated: xx.animatedBlockTextures
            })), (xx => (Fr = null, ur = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", xx), null))), Fr) : null;
          if (ox && null === ix) return "";
          const Xx = {
              top: mr(tx.top, ix),
              left: mr(tx.left, ix),
              right: mr(tx.right, ix),
              itemType: lr(Dx, tx.half)
            },
            Ix = (0, Tr.d)(),
            jx = 0 === Ix ? cx : `${cx}#${Ix}`;
          return (await (0, Ar.b)()).drawBlockIconUrl(jx, Kx, hx, (() => Xx))
        }
      },
      pr = {
        itemIcon: function(xx) {
          var Hx, Ox, Kx, hx;
          if (null === zr) return Gr(), rx.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(xx);
          if ((0, tr.i)(xx)) return {
            kind: "icon",
            url: null !== (Ox = null !== (Kx = null === (hx = (0, Tr.h)()) || void 0 === hx ? void 0 : hx.textureUrl(xx)) && void 0 !== Kx ? Kx : zr.ingameIconUrl(xx)) && void 0 !== Ox ? Ox : zr.notFoundUrl()
          };
          if (xx.startsWith(tr.c)) return {
            kind: "icon",
            url: nr(xx.slice(tr.c.length))
          };
          if (0 === (0, Dr.m)()) return (0, Sr.e)(), rx.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(xx);
          const cx = null !== (Hx = sr(xx)) && void 0 !== Hx ? Hx : xx,
            Jx = (0, Dr.e)(cx),
            tx = void 0 === Jx ? void 0 : Wr.itemTypeNameOf(Jx);
          if (void 0 !== jr(cx)) return {
            kind: "drawnBlock"
          };
          const Sx = function(xx) {
            var Hx;
            return null !== (Hx = br(Qr(xx))) && void 0 !== Hx ? Hx : zr.notFoundUrl()
          }(cx);
          if ((0, fr.l)(cx) && ! function(xx) {
              const Hx = (0, Tr.h)();
              return null !== Hx && (null !== Hx.textureUrl(Qr(xx)) || (0, fr.d)(xx).some((xx => null !== Hx.modelUrl(xx))))
            }(cx)) return {
            kind: "model",
            url: Sx,
            drawn: (0, fr.k)(cx)
          };
          if ("Gun" === tx) return {
            kind: "gun",
            url: Sx
          };
          if (void 0 !== Jx && "GrayscaleArmour" === Wr.itemTypeOf(Jx) || Object.hasOwn(Jr.d, cx)) {
            var Dx;
            const Hx = null !== (Dx = (0, Jr.g)(xx)) && void 0 !== Dx ? Dx : (0, Jr.g)(cx);
            if (Hx) return {
              kind: "item",
              url: Sx,
              tint: Hx
            }
          }
          return {
            kind: "item",
            url: Sx
          }
        },
        hasIcon: function(xx) {
          return void 0 !== sr(xx) || (0, tr.i)(xx) || xx.startsWith(tr.c)
        },
        isItemName: function(xx) {
          return void 0 !== sr(xx)
        }
      };

    function Er() {
      (0, rx.installPageSources)({
        commands: {
          ...rx.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: EO.l,
          prewarmCreativeIcons: hr
        },
        queries: er,
        lookups: {
          ...rx.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...pr,
          UW: EO.c,
          drawCallStats: RO.f,
          iconsDrawAhead: Or
        }
      }), (0, eO.e)(), Gr(), (0, MH.isWebKit)() || (0, pO.n)(), gO || (gO = !0, Sx.j.subscribe("gameJoined", (() => {
        var xx;
        kO = !1, null === (xx = Hr) || void 0 === xx || xx(), Hr = null;
        for (const {
            name: Hx,
            slot: Ox
          }
          of vO.splice(0)) Ox.asked.delete(Hx)
      })), Sx.j.subscribe("gamePlayable", (() => {
        kO = !0, rr()
      })), rx.gameBridge.subscribe("inventory", rr), rx.gameBridge.subscribe("itemIconsVersion", (() => {
        yO.clear(), rr()
      })))
    }
    var Rr = Ox(722),
      Ur = Ox(42126);

    function qr(xx) {
      if (null === xx || void 0 === xx || !xx.isCoreRunning) return null;
      const {
        api: Hx,
        chunks: Ox,
        items: rx,
        tables: Kx
      } = xx;
      return {
        playerFeet() {
          const xx = Hx.fW(Hx.localId);
          return null !== xx && void 0 !== xx && xx.every(Number.isFinite) ? xx : null
        },
        chunkBlocks: xx => Ox.isLoaded(xx[0], xx[1], xx[2]) ? (xx, Hx, rx) => Ox.uJ(xx, Hx, rx) : null,
        blockName: xx => Kx.nameOfId(xx),
        inventory: () => ({
          slots: rx.playerItems().map((xx => xx ? {
            name: xx.name,
            amount: xx.amount
          } : null)),
          heldSlot: rx.selectedSlot
        }),
        nearby() {
          const Ox = [];
          for (let Kx = 0; Kx < Hx.idStr.length; Kx++) {
            var rx;
            const hx = Hx.idStr[Kx],
              cx = Hx.serverIds[Kx],
              Jx = Hx.kinds[Kx];
            if (null === hx || Hx.isLocal(cx) || Jx >>> ax.c !== ax.o.Lifeform) continue;
            const tx = Hx.fW(cx),
              Sx = Rr.p[Jx & ax.d];
            tx && void 0 !== Sx && Ox.push({
              kind: "Player" === Sx ? "player" : Sx,
              name: null !== (rx = xx.clientApi.getEntityName(hx)) && void 0 !== rx ? rx : null,
              position: tx
            })
          }
          return Ox
        },
        droppedItems() {
          let xx = 0;
          for (let Ox = 0; Ox < Hx.idStr.length; Ox++) null !== Hx.idStr[Ox] && Hx.kinds[Ox] >>> ax.c === ax.o.Item && xx++;
          return xx
        }
      }
    }
    const Lr = {
        worldCodeAiChunk: xx => Promise.resolve((0, Ur.c)(qr((0, cx.g)()), xx)),
        worldCodeAiGameState: () => Promise.resolve((0, Ur.e)(qr((0, cx.g)())))
      },
      Vr = function(xx) {
        const Hx = oO(),
          rx = oO(),
          Kx = new Set,
          hx = new Set,
          cx = () => {
            var Hx, Ox;
            return null !== (Hx = null === (Ox = xx.runtime()) || void 0 === Ox ? void 0 : Ox.currentViewer) && void 0 !== Hx ? Hx : null
          };
        let Jx = null,
          tx = null;
        const Dx = (xx, Hx) => ({
            current: xx,
            watch(Ox) {
              let rx = xx();
              return Hx.add((() => {
                const Hx = xx();
                Hx !== rx && (rx = Hx, Ox(Hx))
              }))
            }
          }),
          ix = xx => ({
            watch: Hx => (xx.add(Hx), () => {
              xx.delete(Hx)
            })
          }),
          Xx = xx => {
            const Hx = cx(),
              Ox = null === Hx || void 0 === Hx ? void 0 : Hx.view;
            Hx && Ox && Hx.seek(Math.max(0, Math.min(Ox.totalTicks - 1, Ox.xi + xx * ox.hd)))
          },
          Ix = {
            replay: Dx((() => {
              var xx;
              const Hx = cx(),
                Ox = null !== (xx = null === Hx || void 0 === Hx ? void 0 : Hx.view) && void 0 !== xx ? xx : null;
              return null === Hx || null === Ox || Ox.state === ox.Tc.None ? (Jx = null, null) : (Jx = (0, kx.s)(Jx, {
                id: Hx.id,
                xi: Ox.xi,
                totalTicks: Ox.totalTicks,
                KA: ox.hd,
                playing: Ox.state === ox.Tc.Playing,
                speed: Ox.speed,
                cameraMode: Ox.cameraMode,
                freecam: "freecam" === Ox.cameraMode
              }), Jx)
            }), Hx),
            replayEdits: Dx((() => {
              var xx;
              const Hx = cx(),
                Ox = null !== (xx = null === Hx || void 0 === Hx ? void 0 : Hx.view) && void 0 !== xx ? xx : null;
              return null === Hx || null === Ox || Ox.state === ox.Tc.None ? (tx = null, null) : (tx = (0, kx.s)(tx, {
                cameraKeyframes: [...Hx.keyframes],
                playbackMark: Ox.mark,
                fileName: Hx.fileName,
                unsavedChanges: Hx.unsavedChanges,
                suggestSaveAs: Hx.suggestSaveAs
              }), tx)
            }), Hx),
            replayRecorder: Dx((() => {
              var Hx, Ox;
              return null !== (Hx = null === (Ox = xx.runtime()) || void 0 === Ox ? void 0 : Ox.recorder.current) && void 0 !== Hx ? Hx : tO.c.states.replayRecorder.current()
            }), rx),
            replayVideoExporting: {
              current: hO.b,
              watch: xx => (0, Sx.m)("replayViewer|videoExportChanged", (() => {
                xx((0, hO.b)())
              }))
            }
          },
          jx = {
            replayUiActionRequested: ix(hx),
            replayViewerRequested: ix(Kx)
          },
          Nx = xx => {
            for (const Hx of Kx) Hx(xx)
          },
          Ax = () => {
            var rx;
            !0 === (null === (rx = cx()) || void 0 === rx ? void 0 : rx.isOpen) && Promise.all([Ox.e(114), Ox.e(80)]).then((() => Ox(65446))).then((Ox => {
              let {
                startWasmReplayVideoExport: rx
              } = Ox;
              return rx({
                viewer: cx,
                canvas: () => {
                  var Hx, Ox;
                  return null !== (Hx = null === (Ox = xx.canvas) || void 0 === Ox ? void 0 : Ox.call(xx)) && void 0 !== Hx ? Hx : null
                },
                watchViewer: Hx.add,
                requestViewer: Nx
              })
            }), (xx => {
              console.error("Couldn't load the video export", xx), JO.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((xx => {
              console.error("The video export failed", xx)
            }))
          },
          fx = {
            replayAction(xx) {
              if ((0, hO.b)()) return;
              const Hx = cx();
              switch (xx) {
                case "replaySkipBack":
                  Xx(-1);
                  break;
                case "replaySkipForward":
                  Xx(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== Hx && void 0 !== Hx && Hx.view && Hx.setSpeed((0, KO.e)(Hx.view.speed, "replaySpeedUp" === xx ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === Hx || void 0 === Hx || Hx.addKeyframe()
              }
            },
            setReplayPlaying(xx) {
              var Hx, Ox;
              (0, hO.b)() || (xx ? null === (Hx = cx()) || void 0 === Hx || Hx.play() : null === (Ox = cx()) || void 0 === Ox || Ox.pause())
            },
            seekReplay(xx) {
              var Hx;
              let {
                xi: Ox,
                ignorePlaybackMark: rx
              } = xx;
              null === (Hx = cx()) || void 0 === Hx || Hx.seek(Ox, null !== rx && void 0 !== rx && rx)
            },
            setReplayCameraMode(xx) {
              var Hx;
              null === (Hx = cx()) || void 0 === Hx || Hx.setCameraMode(xx)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(xx) {
              var Hx;
              null === (Hx = cx()) || void 0 === Hx || Hx.setKeyframe(xx)
            },
            moveReplayCameraKeyframe(xx) {
              var Hx;
              let {
                from: Ox,
                to: rx
              } = xx;
              null === (Hx = cx()) || void 0 === Hx || Hx.moveKeyframe(Ox, rx)
            },
            deleteReplayCameraKeyframes(xx) {
              var Hx;
              let {
                start: Ox,
                end: rx
              } = xx;
              null === (Hx = cx()) || void 0 === Hx || Hx.deleteKeyframes(Ox, rx)
            },
            setReplayPlaybackMark(xx) {
              var Hx;
              null === (Hx = cx()) || void 0 === Hx || Hx.setMark(xx)
            },
            cropReplay(xx) {
              var Hx, Ox;
              let {
                start: rx,
                end: Kx
              } = xx;
              return !(0, hO.b)() && (null !== (Hx = null === (Ox = cx()) || void 0 === Ox ? void 0 : Ox.crop(rx, Kx)) && void 0 !== Hx && Hx)
            },
            holdReplayForShaderPackFailure(xx) {
              const Hx = cx();
              Hx && (Hx.holdForShaderPackFailure(), function(xx) {
                Ox.e(133).then((() => Ox(41609))).then((Hx => {
                  let {
                    shaderPackPage: Ox
                  } = Hx;
                  Ox.block(xx)
                })).catch((xx => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", xx)
                }))
              }(xx))
            },
            exportReplayVideo() {
              Ax()
            },
            toggleRecording() {
              var Hx;
              null === (Hx = xx.runtime()) || void 0 === Hx || Hx.recorder.toggleRecording()
            },
            saveClip() {
              var Hx;
              null === (Hx = xx.runtime()) || void 0 === Hx || Hx.recorder.saveClip()
            },
            setRecorderPrefs(Hx) {
              var Ox;
              let {
                clipping: rx,
                clipSeconds: Kx
              } = Hx;
              null === (Ox = xx.runtime()) || void 0 === Ox || Ox.recorder.setPrefs(rx, Kx)
            },
            setReplayViewerOpen(Hx) {
              var Ox;
              (0, NH.h)(Hx) && (null === (Ox = xx.runtime()) || void 0 === Ox || Ox.recorder.viewerShown(Hx))
            },
            recordFlyingMiddleText(Hx) {
              var Ox;
              let {
                content: rx,
                Ex: Kx,
                angle: hx,
                Rx: cx
              } = Hx;
              null === (Ox = xx.runtime()) || void 0 === Ox || Ox.recorder.recordFlyingText(JSON.stringify(rx), Kx, hx, cx)
            },
            dragReplayCamera(Hx) {
              var Ox;
              let {
                dx: rx,
                dy: Kx
              } = Hx;
              null === (Ox = xx.freecam()) || void 0 === Ox || Ox.drag(rx, Kx)
            },
            moveReplayFreecam(Hx) {
              var Ox;
              null === (Ox = xx.freecam()) || void 0 === Ox || Ox.move(Hx)
            },
            holdReplayFreecamVertical(Hx) {
              var Ox;
              let {
                action: rx,
                UJ: Kx
              } = Hx;
              null === (Ox = xx.freecam()) || void 0 === Ox || Ox.holdVertical(rx, Kx)
            }
          },
          Tx = xx => {
            var Hx;
            const Ox = cx(),
              rx = null !== (Hx = null === Ox || void 0 === Ox ? void 0 : Ox.view) && void 0 !== Hx ? Hx : null;
            SO.has(xx) ? (xx => {
              for (const Hx of hx) Hx(xx)
            })(xx) : DO.has(xx) ? fx.replayAction(xx) : "replayPlayPause" === xx ? Ox && rx && rx.state !== ox.Tc.None && fx.setReplayPlaying(rx.state !== ox.Tc.Playing) : "replayChangeCameraMode" === xx ? null === Ox || void 0 === Ox || Ox.cycleCameraMode() : "replayExit" === xx ? !0 === (null === Ox || void 0 === Ox ? void 0 : Ox.inPlayback) && (0, sH.l)((0, cO.d)()) : "replayExportVideo" === xx && Ax()
          };
        let ax = !1;
        return {
          states: Ix,
          events: jx,
          commands: fx,
          lookups: {
            replayCamera() {
              var Hx, Ox, rx;
              return !0 !== (null === (Hx = cx()) || void 0 === Hx ? void 0 : Hx.isOpen) ? null : null !== (Ox = null === (rx = xx.cameraView) || void 0 === rx ? void 0 : rx.call(xx)) && void 0 !== Ox ? Ox : null
            },
            leaveGameReloadsPage() {
              var xx;
              return !0 === (null === (xx = cx()) || void 0 === xx ? void 0 : xx.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var xx;
              const Ox = !0 === (null === (xx = cx()) || void 0 === xx ? void 0 : xx.inPlayback);
              Ox !== ax && (ax = Ox, Sx.j.ao("connectedGameChanged")), Hx.fire()
            },
            recorderChanged: rx.fire,
            keyDown: xx => {
              var Hx;
              switch (xx) {
                case "recordGame":
                  return void fx.toggleRecording();
                case "recordClip":
                  return void((0, NH.d)() || fx.saveClip())
              }(0, hO.b)() || ("replayViewerOpen" !== xx ? xx.startsWith("replay") && ((0, NH.d)() || !0 === (null === (Hx = cx()) || void 0 === Hx ? void 0 : Hx.inPlayback)) && Tx(xx) : Nx("toggle"))
            }
          }
        }
      }({
        runtime: Kx.h,
        cameraView: () => {
          var xx;
          const Hx = null === (xx = (0, cx.g)()) || void 0 === xx ? void 0 : xx.renderFrame;
          if (!Hx) return null;
          const [Ox, rx, Kx] = Hx.cameraPosition, [hx, Jx, tx] = Hx.cameraDirection;
          return {
            position: [Ox, rx, Kx],
            direction: [hx, Jx, tx]
          }
        },
        canvas: () => {
          var xx, Hx, Ox;
          return null !== (xx = null === (Hx = (Ox = (0, hx.J)()).canvas) || void 0 === Hx ? void 0 : Hx.call(Ox)) && void 0 !== xx ? xx : null
        },
        freecam: Kx.g
      }),
      wr = {
        states: {
          ...SH,
          ...XH.j,
          ...Vr.states,
          ...IO,
          ...Ux
        },
        events: {
          ...DH,
          ...Nx,
          ...XH.c,
          ...ux.e,
          ...GO.i,
          ...Vr.events,
          ...jO,
          ...Fx.g
        },
        commands: {
          ...Yx,
          ...oH,
          ...Ax,
          ...XH.b,
          ...kH,
          ...dO,
          ...Fx.f,
          ...eH,
          ...Vr.commands,
          ...zO,
          ...qx,
          ...lO,
          ...IH
        },
        queries: {
          ...XH.f,
          ...Lr
        },
        lookups: {
          ...iH,
          ...nx,
          ...GO.m,
          ...Vr.lookups,
          ...Wx,
          ...rO,
          ...nO,
          ...Lx
        }
      };

    function Br() {
      (0, Jx.f)(jx.k), (0, Kx.j)(Vr.feed), (0, ux.h)(), yH || (yH = !0, (0, jx.j)(Mx.j, (xx => {
        const Hx = (0, mx.e)(Mx.j, xx);
        "string" === typeof Hx && Promise.resolve().then((() => Ox(5223))).then((xx => {
          let {
            onCosmeticPackGranted: Ox
          } = xx;
          Ox(Hx)
        }))
      })), (0, jx.j)(Mx.hb, (xx => {
        const Hx = (0, mx.e)(Mx.hb, xx);
        "number" === typeof Hx && Sx.j.ao("serverUpdating", Date.now() + Hx, !0)
      })), (0, jx.j)(Mx.D, (xx => {
        const Hx = (0, mx.e)(Mx.D, xx);
        if ((0, mx.b)(Hx)) {
          const {
            EH: xx,
            RH: Ox
          } = Hx;
          (0, gH.d)({
            EH: "string" === typeof xx ? xx : null,
            RH: "string" === typeof Ox ? Ox : null
          })
        }
      })), (0, jx.j)(Dx.dc.NewUiRequest, (xx => {
        const Hx = (0, mx.g)(xx);
        (0, mx.b)(Hx) && "number" === typeof Hx.id && (0, mx.b)(Hx.clientParameters) && (0, CH.d)(Hx.id, Hx.clientParameters)
      })), (0, jx.j)(Mx.Z, (xx => {
        const Hx = (0, mx.e)(Mx.Z, xx);
        "number" === typeof Hx && (0, CH.f)(Hx)
      })), (0, jx.g)(CH.c), (0, jx.j)(Dx.dc.UiRequestPopup, (xx => {
        const Hx = (0, mx.g)(xx);
        if ((0, mx.b)(Hx) && "number" === typeof Hx.id && ("string" === typeof Hx.text || (0, mx.b)(Hx.text) && "string" === typeof Hx.text.translationKey)) {
          const xx = Hx.id;
          (0, CH.i)(xx, Hx.text, !0 === Hx.destructive, (Hx => {
            kH.answerUiRequest({
              id: xx,
              St: Hx
            })
          }))
        }
      })), (0, jx.j)(Dx.dc.TopRightHelper, (xx => {
        const Hx = (0, mx.g)(xx);
        void 0 !== Hx && Sx.j.ao("TopRightHelper", Hx, !0)
      })), (0, jx.j)(Dx.dc.TaskProgress, (xx => {
        const Hx = (0, mx.g)(xx);
        (0, mx.b)(Hx) && "string" === typeof Hx.taskId && "number" === typeof Hx.progress && (0, ZH.d)({
          taskId: Hx.taskId,
          progress: Hx.progress
        })
      }))), WO || (WO = !0, (0, jx.j)(Mx.p, (xx => {
        const Hx = (0, mx.e)(Mx.p, xx);
        (0, mx.b)(Hx) && Sx.j.ao("showShopFromServer", {
          toggle: Hx.yh,
          xc: Hx.xc
        }, !0)
      })), (0, jx.j)(Dx.dc.OverShopInfo, (xx => {
        const Hx = (0, mx.g)(xx);
        (0, mx.b)(Hx) && Sx.j.ao("overShopInfo", Hx.info, !0)
      })), (0, jx.j)(Dx.dc.ShowShopTutorial, (() => {
        Sx.j.ao("showShopTutorial", null, !0)
      }))), aO || (aO = !0, (0, jx.d)((() => {
        var xx;
        (0, NO.resetLeaveEvents)(), null === (xx = PO) || void 0 === xx || xx(), PO = (0, jx.b)() ? (0, fO.onVisitSessionGameServerConnected)(jx.b) : null, (0, jx.b)() || Sx.j.wT()
      })), (0, jx.j)(Dx.dc.SetCookie, (xx => {
        const Hx = (0, mx.g)(xx),
          Ox = (0, sH.c)().gameNameWithVariation;
        (0, mx.b)(Hx) && "string" === typeof Hx.key && null !== Ox && (0, AO.setCookie)(Ox, Hx.key, Hx.value)
      })), (0, jx.j)(Dx.dc.LeaveValues, (xx => {
        const Hx = (0, mx.g)(xx);
        if ((0, mx.b)(Hx) && "string" === typeof Hx.leaveEventType) {
          const {
            leaveEventType: xx,
            category: Ox,
            subCategory: rx,
            value: Kx
          } = Hx;
          (0, NO.updateLeaveValue)({
            leaveEventType: xx,
            category: Ox,
            subCategory: rx,
            value: Kx
          })
        }
      })), (0, jx.j)(Dx.dc.CustomAnalyticsEvent, (xx => {
        const Hx = (0, mx.g)(xx);
        if ((0, mx.b)(Hx) && "string" === typeof Hx.cat1) {
          const {
            cat1: xx,
            cat2: Ox,
            cat3: rx,
            value: Kx
          } = Hx;
          (0, NO.logCustomAnalyticsEvent)({
            cat1: xx,
            cat2: Ox,
            cat3: rx,
            value: Kx
          })
        }
      })), (0, jx.j)(Dx.dc.ProgressionEvent, (xx => {
        const Hx = (0, mx.g)(xx);
        if ((0, mx.b)(Hx)) {
          const {
            type: xx,
            location1: Ox,
            location2: rx,
            location3: Kx,
            score: hx
          } = Hx;
          (0, NO.logProgressionEvent)({
            type: xx,
            location1: Ox,
            location2: rx,
            location3: Kx,
            score: hx
          })
        }
      })), (0, jx.j)(Dx.dc.ResourceEvent, (xx => {
        const Hx = (0, mx.g)(xx);
        if ((0, mx.b)(Hx)) {
          const {
            type: xx,
            resourceType: Ox,
            amount: rx,
            category: Kx,
            itemName: hx
          } = Hx;
          (0, NO.logResourceEvent)({
            type: xx,
            resourceType: Ox,
            amount: rx,
            category: Kx,
            itemName: hx
          })
        }
      })), (0, jx.j)(Dx.dc.LeaderboardResponse, (xx => {
        const Hx = (0, mx.g)(xx);
        if ((0, mx.b)(Hx)) {
          const {
            category: xx,
            timeframe: Ox,
            data: rx
          } = Hx;
          Sx.j.ao("leaderboardResponse", {
            category: xx,
            timeframe: Ox,
            data: rx
          })
        }
      })), (0, jx.j)(Mx.y, (xx => {
        const Hx = (0, mx.e)(Mx.y, xx);
        "string" === typeof Hx && (0, TO.b)(xx.conn, Hx)
      })), (0, jx.j)(Mx.z, (xx => {
        const Hx = (0, mx.e)(Mx.z, xx);
        "string" === typeof Hx && console.error(`[logErrorToConsole]: ${Hx}`)
      }))), ex(), (0, GO.b)(), lH || (lH = !0, (0, jx.j)(Mx.h, (xx => {
        const Hx = (0, mx.e)(Mx.h, xx);
        void 0 !== Hx && (0, nH.k)(Hx)
      }))), BH(), GH(), Bx || (Bx = !0, (0, hx.q)(Zx)), rx.gameBridge.attach(wr), Er()
    }
  },
  38412: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx,
      e: () => Jx
    });
    var rx = Ox(38420);
    let Kx = null,
      hx = null;

    function cx() {
      return Kx ??= Ox.e(75).then((() => Ox(43791))).catch((xx => {
        throw Kx = null, xx
      })), Kx
    }

    function Jx() {
      return hx ??= Promise.all([cx(), (0, rx.e)()]).then((xx => {
        let [Hx] = xx;
        return Hx
      }), (xx => {
        throw hx = null, xx
      })), hx
    }
  },
  38441: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx
    });
    const rx = {
      wait: function(xx) {
        return new Promise((Hx => {
          setTimeout(Hx, xx)
        }))
      },
      stallMs: 2e4
    };
    class Kx {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rx;
        this.url = xx, this.options = Hx, this.timing = Ox, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = xx
      }
      ready() {
        if (null === this.fetched) {
          const xx = new AbortController;
          this.fetchAbort = xx, this.fetched = this.fetchWithRetries(xx.signal).then((Hx => (this.fetchAbort === xx && (this.fetchAbort = null), Hx)))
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
      async fetchWithRetries(xx) {
        for (let Hx = 0;; Hx++) {
          const Ox = new URL(this.url);
          if (Hx > 0 && Ox.searchParams.set("cache-bust", `${Date.now()}-${Hx}`), await this.fetchWhole(Ox, xx)) return this.scriptUrl = Ox, !0;
          if (Hx >= 3 || xx.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Hx), xx.aborted) return !1
        }
      }
      async fetchWhole(xx, Hx) {
        const Ox = new AbortController;
        let rx;
        const Kx = () => {
            clearTimeout(rx), rx = setTimeout((() => {
              Ox.abort()
            }), this.timing.stallMs)
          },
          hx = () => {
            Ox.abort()
          };
        Hx.addEventListener("abort", hx, {
          once: !0
        }), Kx();
        try {
          var cx;
          const Hx = await fetch(xx, {
            signal: Ox.signal
          });
          if (!Hx.ok) return !1;
          const rx = null === (cx = Hx.body) || void 0 === cx ? void 0 : cx.getReader();
          if (!rx) return !1;
          for (;;) {
            const {
              done: xx
            } = await rx.read();
            if (xx) return !0;
            Kx()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(rx), Hx.removeEventListener("abort", hx)
        }
      }
    }
  },
  39406: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx
    });
    const rx = {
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
  41406: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx,
      e: () => Kx
    });
    const rx = ["description", "label"];

    function Kx(xx) {
      const Hx = xx.type;
      return {
        type: Hx,
        params: xx[Hx]
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);