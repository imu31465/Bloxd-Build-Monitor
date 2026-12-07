export const id = 60;
export const ids = [60];
export const modules = {
  43570: (xx, px, gx) => {
    gx.d(px, {
      e: () => fx,
      h: () => Ux,
      j: () => Px
    });
    const Zx = 6e3;

    function Px(xx, px) {
      return [Math.floor(xx[0] / px) * px, Math.floor(xx[1] / px) * px, Math.floor(xx[2] / px) * px]
    }

    function Ux(xx) {
      const px = (null !== xx && void 0 !== xx ? xx : "").match(/-?\d+(?:\.\d+)?/g);
      return px && px.length >= 3 ? [Number(px[0]), Number(px[1]), Number(px[2])] : null
    }

    function bx(xx, px) {
      return xx === px ? String(xx) : `${xx}-${px}`
    }

    function Fx(xx, px, gx, Zx) {
      const Px = [];
      let Ux = new Map;
      for (let bx = xx[2]; bx < xx[2] + px; bx++) {
        const Fx = new Map;
        let fx = xx[0];
        for (; fx < xx[0] + px;) {
          const Px = Zx(fx, gx, bx);
          let zx = fx;
          for (; zx + 1 < xx[0] + px && Zx(zx + 1, gx, bx) === Px;) zx++;
          if (null !== Px) {
            const xx = `${fx} ${zx} ${Px}`,
              px = Ux.get(xx);
            px ? (px.z1 = bx, Ux.delete(xx), Fx.set(xx, px)) : Fx.set(xx, {
              x0: fx,
              x1: zx,
              z0: bx,
              z1: bx,
              name: Px
            })
          }
          fx = zx + 1
        }
        Px.push(...Ux.values()), Ux = Fx
      }
      return Px.push(...Ux.values()), Px.sort(((xx, px) => xx.z0 - px.z0 || xx.x0 - px.x0)).map((xx => `x${bx(xx.x0,xx.x1)} z${bx(xx.z0,xx.z1)} ${xx.name}`))
    }

    function fx(xx, px, gx, Px) {
      let Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Zx;
      const fx = [xx[0] + px - 1, xx[1] + px - 1, xx[2] + px - 1],
        zx = null !== Px && Px.every(((px, gx) => Math.floor(px) >= xx[gx] && Math.floor(px) <= fx[gx])),
        kx = [`The chunk from ${xx.join(" ")} to ${fx.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== Px && kx.push(`The player's feet are at ${Px.map(Math.floor).join(" ")}, ${zx?"in this chunk":"outside this chunk"}.`);
      const sx = [];
      for (let Zx = xx[1]; Zx <= fx[1]; Zx++) {
        const Px = Fx(xx, px, Zx, gx).join("; "),
          Ux = sx[sx.length - 1];
        (null === Ux || void 0 === Ux ? void 0 : Ux.boxes) === Px ? Ux.to = Zx : sx.push({
          from: Zx,
          to: Zx,
          boxes: Px
        })
      }
      const ax = sx.filter((xx => "" !== xx.boxes));
      0 === ax.length && kx.push("It is all air.");
      let wx = kx.join("\n").length;
      for (const Zx of ax) {
        const xx = `y${bx(Zx.from,Zx.to)}: ${Zx.boxes}`;
        if (wx += xx.length + 1, wx > Ux) {
          kx.push(`Cut short: the layers from y${Zx.from} up aren't shown, as there are too many blocks.`);
          break
        }
        kx.push(xx)
      }
      return kx.join("\n")
    }
  },
  11148: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px
    });
    var Zx = gx(24);

    function Px() {
      return !Zx.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  40505: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx,
      d: () => Ux,
      f: () => Px
    });
    const Zx = [.25, .5, 1, 2, 4, 8, 16];

    function Px(xx, px) {
      const gx = Zx;
      let Px = gx.indexOf(xx);
      return -1 === Px && (Px = gx.findIndex((px => px >= xx)), -1 === Px && (Px = gx.length - 1)), "up" === px ? gx[Math.min(Px + 1, gx.length - 1)] : gx[Math.max(Px - 1, 0)]
    }

    function Ux(xx) {
      return xx <= Zx[0]
    }

    function bx(xx) {
      return xx >= Zx[Zx.length - 1]
    }
  },
  42813: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ux,
      f: () => bx
    });
    var Zx = gx(32);
    let Px = !1;

    function Ux() {
      return Px
    }

    function bx(xx) {
      Px !== xx && (Px = xx, Zx.m.Ak("replayViewer|videoExportChanged"))
    }
  },
  39961: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux,
      g: () => bx,
      i: () => Fx
    });
    let Zx = !1;
    const Px = [];

    function Ux() {
      return Zx
    }

    function bx(xx) {
      if (Zx === xx) return !1;
      Zx = xx;
      for (const px of Px) px();
      return !0
    }

    function Fx(xx) {
      Px.push(xx)
    }
  },
  42768: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ux
    });
    var Zx = gx(32),
      Px = gx(2431);

    function Ux(xx) {
      let {
        taskId: px,
        progress: gx
      } = xx;
      const Zx = Px.d.get("_tasks");
      null !== Zx && void 0 !== Zx && Zx[px] && Px.d.apply({
        _tasks: {
          ...Zx,
          [px]: {
            ...Zx[px],
            progress: gx
          }
        }
      })
    }
    Zx.m.subscribe("clientTaskProgress", (xx => {
      Ux(xx)
    }))
  },
  11072: (xx, px, gx) => {
    gx.d(px, {
      c: () => Fx,
      f: () => Ux,
      h: () => bx,
      l: () => fx
    });
    var Zx = gx(2431);

    function Px() {
      var xx, px;
      return null !== (xx = null === (px = Zx.d.get("_spectatorHud")) || void 0 === px ? void 0 : px.watchingId) && void 0 !== xx ? xx : null
    }

    function Ux() {
      return null !== Px()
    }

    function bx(xx) {
      return function() {
        Ux() || xx(...arguments)
      }
    }

    function Fx(xx, px) {
      if (null === xx || void 0 === xx) return !1;
      const gx = Px();
      return null === gx ? px(xx) : `${xx}` === `${gx}`
    }

    function fx(xx) {
      let px = Px();
      return Zx.d.subscribe("_spectatorHud", (() => {
        const gx = Px();
        gx !== px && (px = gx, xx(gx))
      }))
    }
  },
  43556: (xx, px, gx) => {
    gx.d(px, {
      c: () => lx,
      f: () => cx,
      h: () => sx,
      i: () => wx,
      l: () => Nx,
      m: () => kx,
      q: () => fx,
      u: () => ax,
      v: () => vx
    });
    var Zx = gx(3886),
      Px = gx(2431);

    function Ux(xx) {
      return (0, Zx.h)(Px.d.get("_spectatorHud"), xx, Px.d.get(xx))
    }
    var bx = gx(32),
      Fx = gx(2448);
    const fx = (0, Fx.k)((function() {
        var xx, px, gx, Zx;
        return {
          health: null !== (xx = Ux("_health")) && void 0 !== xx ? xx : null,
          maxHealth: null !== (px = Ux("_totalMaxHealth")) && void 0 !== px ? px : null,
          shield: null !== (gx = Ux("_shield")) && void 0 !== gx ? gx : null,
          maxShield: null !== (Zx = Ux("maxShield")) && void 0 !== Zx ? Zx : null
        }
      }), [], (0, Fx.j)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      zx = [{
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

    function kx(xx, px) {
      return zx[(xx ? 2 : 0) + (px ? 1 : 0)]
    }
    const sx = (0, Fx.k)((function() {
      var xx;
      return null !== (xx = Ux("_aura")) && void 0 !== xx ? xx : null
    }), [], (0, Fx.j)("_aura", "_spectatorHud"));

    function ax(xx) {
      return {
        watch: px => (0, bx.n)("shotPlayer", (gx => {
          let {
            playerId: Zx,
            damage: Px,
            wasCrit: Ux,
            distance: bx
          } = gx;
          xx(Zx) && px({
            damage: Px,
            wasCrit: Ux,
            distance: bx
          })
        }))
      }
    }

    function wx(xx) {
      return (0, Fx.b)("chat", (px => {
        let {
          serverChatMsgId: gx,
          worldCodeLineId: Zx,
          content: Px,
          chatterEId: Ux,
          chatterObjectsToReplay: bx
        } = px;
        return {
          serverChatMsgId: null !== gx && void 0 !== gx ? gx : null,
          worldCodeLineId: null !== Zx && void 0 !== Zx ? Zx : null,
          content: Px,
          author: Ux ? xx(Ux) : null,
          hiddenFromReplay: !0 === bx
        }
      }))
    }
    const Nx = (0, Fx.b)("chatRemoved");
    class lx {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const gx = this.shown;
        return xx !== this.needed && (this.needed = xx, this.neededSince = px, null === xx && (this.shown = null)), this.shown !== this.needed && px - this.neededSince > 200 && (this.shown = this.needed), this.shown !== gx
      }
    }

    function Ix(xx) {
      return [{
        translationKey: `touchKeys:${xx}`
      }]
    }
    const cx = {
      open: Ix("open"),
      close: Ix("close"),
      milk: Ix("milk"),
      shear: Ix("shear"),
      tame: Ix("tame"),
      feed: Ix("feed"),
      ride: Ix("ride")
    };

    function vx(xx) {
      return [{
        translationKey: "touchKeys:tameWith"
      }, " ", {
        icon: xx
      }]
    }
  },
  39427: (xx, px, gx) => {
    gx.d(px, {
      b: () => Fx,
      d: () => bx
    });
    var Zx = gx(5333);
    let Px = null,
      Ux = null;

    function bx() {
      return Ux ??= gx.e(270).then((() => gx(39241))).then((xx => {
        let {
          ITEM_SPRITES: px,
          ITEM_SPRITES_WITHOUT_FILE: gx,
          ITEM_FILES_WITHOUT_SPRITE: Ux
        } = xx;
        Px = function(xx, px, gx) {
          const Px = new Set,
            Ux = (0, Zx.x)(px);
          let bx = 0;
          for (const [Zx, Fx] of xx.entries()) Zx === Ux[bx] ? bx++ : Px.add(Fx);
          if ("" !== gx)
            for (const Fx of gx.split(Zx.t)) Px.add(Fx);
          return Px
        }(px.split(Zx.t), gx, Ux)
      }), (xx => {
        throw Ux = null, xx
      })), Ux
    }

    function Fx(xx) {
      var px, gx;
      return null !== (px = null === (gx = Px) || void 0 === gx ? void 0 : gx.has(xx)) && void 0 !== px && px
    }
  },
  43565: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx,
      d: () => Ux,
      f: () => Px
    });
    const Zx = 128;

    function Px(xx, px, gx, Zx) {
      const Px = 2 * px - 1,
        Ux = 1 - 2 * gx,
        bx = xx(0) - Px * xx(3),
        Fx = xx(4) - Px * xx(7),
        fx = xx(8) - Px * xx(11),
        zx = xx(1) - Ux * xx(3),
        kx = xx(5) - Ux * xx(7),
        sx = xx(9) - Ux * xx(11);
      Zx[0] = Fx * sx - fx * kx, Zx[1] = fx * zx - bx * sx, Zx[2] = bx * kx - Fx * zx;
      const ax = Zx[0] * xx(3) + Zx[1] * xx(7) + Zx[2] * xx(11) < 0 ? -1 : 1,
        wx = Math.hypot(Zx[0], Zx[1], Zx[2]) * ax;
      return Zx[0] /= wx, Zx[1] /= wx, Zx[2] /= wx, Zx
    }

    function Ux(xx, px, gx, Zx, Px, Ux) {
      const bx = [Math.floor(px[0]), Math.floor(px[1]), Math.floor(px[2])],
        Fx = [0, 0, 0],
        fx = [1 / 0, 1 / 0, 1 / 0],
        zx = [1 / 0, 1 / 0, 1 / 0];
      for (let ax = 0; ax < 3; ax++) Fx[ax] = Math.sign(gx[ax]), 0 !== Fx[ax] && (zx[ax] = Math.abs(1 / gx[ax]), fx[ax] = (bx[ax] + (Fx[ax] > 0 ? 1 : 0) - px[ax]) / gx[ax]);
      let kx = 0,
        sx = Math.abs(gx[0]) > Math.abs(gx[1]) ? 0 : 1;
      for (Math.abs(gx[2]) > Math.abs(gx[sx]) && (sx = 2); kx <= Zx;) {
        if (xx(bx[0], bx[1], bx[2])) return Px[0] = bx[0], Px[1] = bx[1], Px[2] = bx[2], Ux[0] = 0, Ux[1] = 0, Ux[2] = 0, Ux[sx] = -Fx[sx], !0;
        sx = fx[0] < fx[1] ? 0 : 1, fx[2] < fx[sx] && (sx = 2), kx = fx[sx], bx[sx] += Fx[sx], fx[sx] += zx[sx]
      }
      return !1
    }
  },
  36768: (xx, px, gx) => {
    gx.d(px, {
      d: () => Nx,
      e: () => wx,
      i: () => kx,
      m: () => sx,
      p: () => fx,
      s: () => zx,
      w: () => Fx
    });
    var Zx = gx(4468),
      Px = gx(32);
    const Ux = {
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

    function bx() {
      return (0, Zx.k)("frame")
    }

    function Fx(xx, px) {
      if (!bx()) return px();
      const gx = performance.now();
      try {
        return px()
      } finally {
        const px = performance.now() - gx;
        Ux[xx] += px, Ux.maxMs = Math.max(Ux.maxMs, px)
      }
    }

    function fx(xx) {
      bx() && (xx ? Ux.modelPageDraws++ : Ux.pageDraws++)
    }

    function zx() {
      bx() && Ux.workerDraws++
    }

    function kx() {
      bx() && Ux.workerAskedMs < 0 && (Ux.workerAskedMs = performance.now())
    }

    function sx() {
      bx() && Ux.workerStartedMs < 0 && (Ux.workerStartedMs = performance.now())
    }
    let ax = null;

    function wx() {
      return ax
    }

    function Nx() {
      return {
        ...Ux
      }
    }
    Px.m.subscribe("gameJoined", (() => {
      bx() && (Ux.maxMs = 0, ax = {
        atJoin: Nx(),
        joinedMs: performance.now()
      })
    }))
  },
  39862: (xx, px, gx) => {
    gx.d(px, {
      b: () => Hx,
      e: () => Bx,
      f: () => hx,
      i: () => Yx,
      k: () => nx
    });
    var Zx = gx(967),
      Px = gx(110);
    const Ux = new(gx(39271).d)(new URL(gx.p + gx.u(3), gx.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var bx = gx(1233),
      Fx = gx(2740),
      fx = gx(36768);
    const zx = 1e4,
      kx = 3e4;
    let sx = null,
      ax = null,
      wx = null,
      Nx = !1,
      lx = 0;
    const Ix = new Map;
    let cx = null;
    const vx = new Map,
      dx = new Map;

    function Yx(xx) {
      const px = new Promise(((px, gx) => {
        const Zx = new Image;
        Zx.crossOrigin = "anonymous", Zx.fetchPriority = "high", Zx.onload = () => {
          px(Zx)
        }, Zx.onerror = () => {
          gx(new Error(`A block icon's texture did not load: ${xx.slice(0,100)}`))
        }, Zx.src = xx
      }));
      return (0, Fx.e)(px)
    }

    function qx(xx) {
      var px, gx;
      Nx || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${xx}`), Nx = !0, null === (px = sx) || void 0 === px || px.terminate(), sx = null, ax = null, vx.clear(), dx.clear();
      for (const Zx of Ix.values()) Zx(null);
      Ix.clear(), null === (gx = cx) || void 0 === gx || gx()
    }

    function hx() {
      return null !== ax
    }

    function nx() {
      return (0, fx.i)(), wx ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === Zx.e.ios_icon_worker_v1 && (0, Px.isWebKit)()) return;
        try {
          sx = await async function() {
            return await Ux.ready(), Ux.start()
          }()
        } catch (Fx) {
          return void qx(`did not start (${String(Fx)})`)
        }
        let xx = () => {};
        const px = new Promise((px => {
          xx = px
        }));
        sx.onmessage = px => {
          let {
            data: gx
          } = px;
          if ("started" === gx.type) ax = sx, (0, fx.m)(), xx();
          else if ("failed" === gx.type) qx(`failed a draw (${gx.message})`);
          else {
            var Zx;
            const xx = Ix.get(gx.id);
            xx && ((0, fx.s)(), xx(gx.url), Ix.delete(gx.id)), null === (Zx = cx) || void 0 === Zx || Zx()
          }
        }, sx.onerror = px => {
          px.preventDefault(), qx(`stopped (${px.message||"its script did not load or run"})`), xx()
        };
        const gx = `did not start in ${kx/1e3} s`;
        await (0, bx.k)(px, kx, gx).catch((() => {
          qx(gx)
        }))
      }(), wx
    }

    function ox() {
      if (null !== cx || 0 === Ix.size) return;
      const xx = new Promise((xx => {
          cx = xx
        })),
        px = `did not answer in ${zx/1e3} s`;
      (0, bx.k)(xx, zx, px).then((() => {
        cx = null, ox()
      }), (() => {
        cx = null, qx(px)
      }))
    }

    function Lx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      xx.postMessage(px, gx)
    }

    function Tx(xx, px, gx, Zx) {
      let Px = px.get(gx);
      return void 0 === Px && (Px = Zx().then((async px => {
        let {
          image: gx,
          request: Zx
        } = px;
        try {
          const px = await createImageBitmap(gx);
          Lx(xx, Zx(px), [px])
        } catch (Px) {
          qx(`could not take an image (${String(Px)})`)
        }
      })), Px.catch((() => {
        px.get(gx) === Px && px.delete(gx)
      })), px.set(gx, Px)), Px
    }
    async function Cx(xx, px) {
      nx();
      const gx = ax;
      if (null === gx) return null;
      if (await xx(gx), ax !== gx) return null;
      const Zx = ++lx;
      return new Promise((xx => {
        Ix.set(Zx, xx), Lx(gx, px(Zx)), ox()
      }))
    }

    function Hx(xx, px, gx) {
      return Cx((px => Promise.all([xx.top, xx.left, xx.right].map((xx => function(xx, px) {
        return Tx(xx, vx, px, (async () => ({
          image: await Yx(px),
          request: xx => ({
            type: "texture",
            url: px,
            bitmap: xx
          })
        })))
      }(px, xx))))), (Zx => ({
        type: "draw",
        id: Zx,
        ...xx,
        size: px,
        outlineWidth: gx
      })))
    }

    function Bx(xx, px, gx, Zx) {
      return Cx((gx => function(xx, px, gx) {
        return Tx(xx, dx, px, (async () => {
          const {
            texture: xx,
            ...Zx
          } = await gx();
          return {
            image: await Yx(xx),
            request: xx => ({
              type: "model",
              name: px,
              bitmap: xx,
              geometry: Zx
            })
          }
        }))
      }(gx, xx, px)), (px => ({
        type: "drawModel",
        id: px,
        name: xx,
        size: gx,
        outlineWidth: Zx
      })))
    }
  },
  43550: (xx, px, gx) => {
    gx.d(px, {
      c: () => Px
    });
    var Zx = gx(2355);

    function Px(xx, px, gx) {
      return (0, Zx.n)(xx, px) < gx
    }
  },
  42014: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx,
      g: () => Px
    });
    const Zx = 100;
    class Px {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = xx
      }
      read(xx, px, gx) {
        const Zx = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          Px = Math.max(0, this.shown - Math.max(0, xx - Zx) / 1500);
        if (px) {
          xx - this.lastBreakingAt > 200 && (this.breakingSince = xx), this.lastBreakingAt = xx;
          const px = Math.min(1, Math.max(0, gx));
          this.shown = xx - this.breakingSince < this.settleMs ? Math.min(Px, px) : px
        } else this.shown = Px;
        return this.lastReadAt = xx, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  11065: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px
    });
    var Zx = gx(1489);

    function Px(xx, px) {
      var gx, Px;
      try {
        const gx = (0, Zx.d)();
        if ("function" === typeof gx) {
          const Zx = new gx(xx, px);
          if (Zx.type === xx) return Zx
        }
      } catch {}
      const Ux = document.createEvent("Event");
      return Ux.initEvent(xx, null !== (gx = null === px || void 0 === px ? void 0 : px.bubbles) && void 0 !== gx && gx, null !== (Px = null === px || void 0 === px ? void 0 : px.cancelable) && void 0 !== Px && Px), Ux
    }
  },
  39935: (xx, px, gx) => {
    gx.d(px, {
      d: () => ax,
      f: () => kx,
      i: () => wx,
      j: () => sx
    });
    var Zx = gx(488),
      Px = gx(1056),
      Ux = gx(1064),
      bx = gx(47);
    const Fx = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      fx = "playSessionGameNameWithVariation",
      zx = "wasMatchmakePlayer";

    function kx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bx.g;
      (0, Ux.h)(xx, Fx)
    }

    function sx() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bx.g).setItem(zx, !0)
    }

    function ax() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bx.g;
      return (0, Ux.c)(xx, Fx)
    }

    function wx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bx.g;
      const gx = (0, Ux.c)(px, Fx),
        kx = function(xx) {
          const px = xx.getItem(fx);
          return "string" !== typeof px ? null : px
        }(px),
        sx = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bx.g).getItem(zx)
        }(px);
      let ax;
      return ax = null !== gx && null !== kx && (0, Ux.f)(px, Fx) && function(xx, px, gx) {
          const Px = (0, Zx.ac)(xx),
            Ux = (0, Zx.ac)(px),
            bx = (0, Zx.Zb)(xx),
            Fx = (0, Zx.Zb)(px);
          return !(Px !== Ux || !gx) || Px === Ux && bx === Fx
        }(kx, xx, sx) ? gx : (0, Px.e)(), (0, Ux.l)(px, Fx, ax), px.setItem(fx, xx),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bx.g).removeItem(zx)
        }(px), ax
    }
  },
  42753: (xx, px, gx) => {
    gx.d(px, {
      d: () => kx
    });
    var Zx = gx(462),
      Px = gx(133),
      Ux = gx(24),
      bx = gx(1620),
      Fx = gx(1626),
      fx = gx(1844),
      zx = gx(39935);

    function kx(xx) {
      let {
        WU: px,
        tU: gx
      } = xx;
      const kx = null !== px && void 0 !== px ? px : (0, Fx.c)().gameNameWithVariation;
      (0, Zx.H)(kx) && ((0, zx.j)(), (0, bx.T)((() => {
        console.log("Received matchmaking order from game server to game", px), (0, Ux.l)("inGameReplay"), (0, fx.navigatePreserveSearch)((0, Px.b)(kx, null !== gx && void 0 !== gx ? gx : void 0))
      }), "video_start"))
    }
  },
  42914: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux
    });
    var Zx = gx(32),
      Px = gx(2378);

    function Ux(xx) {
      var px, gx;
      const Ux = (0, Px.m)(null !== (px = null === (gx = Px.r.toggleFreeCam) || void 0 === gx ? void 0 : gx[0]) && void 0 !== px ? px : null);
      Zx.m.Ak("showBottomMessage", {
        message: `Free Camera ${xx?"Enabled":"Disabled"}${Ux?` - Press ${Ux} to toggle`:""}`,
        timeoutLength: 2e3,
        type: "Warning"
      })
    }
  },
  42750: (xx, px, gx) => {
    gx.d(px, {
      c: () => kx,
      g: () => fx,
      i: () => zx,
      j: () => sx
    });
    var Zx = gx(2406),
      Px = gx(32),
      Ux = gx(1648),
      bx = gx(1495);
    const Fx = new Map;

    function fx(xx, px) {
      Px.m.Ak("newUiRequest", {
        id: xx,
        clientParameters: px
      }, !0)
    }

    function zx(xx) {
      Px.m.Ak("removeUiRequest", xx, !0);
      const px = Fx.get(xx);
      px && (px.tearDownNotification(), Fx.delete(xx))
    }

    function kx() {
      Px.m.Ak("clearUiRequests");
      for (const xx of Fx.values()) xx.tearDownNotification();
      Fx.clear()
    }

    function sx(xx, px, gx, Px) {
      const fx = "string" === typeof px ? {
          translationKey: px
        } : px,
        zx = Ux.NotificationProvider.showPromptPopup({
          title: fx.translationKey,
          textOpts: {
            title: (0, bx.h)(fx.params, Zx.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: gx,
          unlockPointerKey: "uiRequestPopup"
        });
      Fx.set(xx, zx), zx.getResult().then((px => {
        Fx.delete(xx), "notificationTornDown" !== px && Px(px)
      }))
    }
  },
  43568: (xx, px, gx) => {
    gx.d(px, {
      e: () => sx,
      h: () => ax
    });
    var Zx = gx(909),
      Px = gx(43570);
    const Ux = 20;

    function bx(xx) {
      return xx.map(Math.floor).join(" ")
    }

    function Fx(xx) {
      return null === xx.amount || 1 === xx.amount ? xx.name : `${xx.amount} ${xx.name}`
    }
    var fx = gx(43578),
      zx = gx(2431),
      kx = gx(1626);

    function sx(xx, px) {
      if (!xx) return fx.e;
      const gx = xx.playerFeet();
      if (!gx) return "The player isn't in the world yet, so no blocks can be seen.";
      const Ux = Zx.f.Is,
        bx = (0, Px.j)(null !== px && void 0 !== px ? px : gx, Ux),
        Fx = xx.chunkBlocks(bx);
      return Fx ? (0, Px.e)(bx, Ux, ((px, gx, Zx) => {
        const Px = Fx(px, gx, Zx);
        return 0 === Px ? null : xx.blockName(Px).split("|")[0]
      }), gx) : `The chunk from ${bx.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${gx.map(Math.floor).join(" ")}.`
    }

    function ax(xx) {
      var px, gx, Zx;
      if (!xx) return fx.g;
      const Px = xx.playerFeet();
      if (!Px) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: sx,
        heldSlot: ax
      } = xx.inventory();
      return function(xx) {
        const px = [];
        null !== xx.game && px.push(`Game: ${xx.game}.`);
        const gx = null === xx.health ? "" : `, health ${Math.round(xx.health)}${null===xx.maxHealth?"":` of ${Math.round(xx.maxHealth)}`}`;
        px.push(`The player (the creator) stands at ${bx(xx.position)}${gx}, ${xx.creative?"in":"not in"} creative mode.`);
        const Zx = xx.slots[xx.heldSlot];
        px.push(Zx ? `Holding (slot ${xx.heldSlot}): ${Fx(Zx)}.` : `Holding nothing (slot ${xx.heldSlot} is empty).`);
        const Px = xx.slots.flatMap(((xx, px) => xx ? [`slot ${px}: ${Fx(xx)}`] : []));
        px.push(Px.length > 0 ? `Inventory: ${Px.join(", ")}.` : "Inventory: empty.");
        const fx = px => Math.hypot(px.position[0] - xx.position[0], px.position[1] - xx.position[1], px.position[2] - xx.position[2]),
          zx = [...xx.nearby].sort(((xx, px) => fx(xx) - fx(px)));
        if (0 === zx.length) px.push("No other players or mobs are near enough to see.");
        else {
          px.push("Near them, nearest first:");
          for (const xx of zx.slice(0, Ux)) {
            const gx = "player" === xx.kind ? `player "${xx.name||"?"}"` : xx.name && xx.name !== xx.kind ? `${xx.kind} "${xx.name}"` : xx.kind,
              Zx = Math.round(fx(xx));
            px.push(`- ${gx} at ${bx(xx.position)}, ${Zx} block${1===Zx?"":"s"} away`)
          }
          zx.length > Ux && px.push(`- and ${zx.length-Ux} more further away`)
        }
        return xx.droppedItems > 0 && px.push(`${xx.droppedItems} dropped item${1===xx.droppedItems?" is":"s are"} on the ground nearby.`), px.join("\n")
      }({
        game: null !== (px = (0, kx.c)().gameNameWithVariation) && void 0 !== px ? px : null,
        position: Px,
        health: null !== (gx = zx.d.get("_health")) && void 0 !== gx ? gx : null,
        maxHealth: null !== (Zx = zx.d.get("_totalMaxHealth")) && void 0 !== Zx ? Zx : null,
        creative: !0 === zx.d.get("creative"),
        heldSlot: ax,
        slots: sx,
        nearby: xx.nearby(),
        droppedItems: xx.droppedItems()
      })
    }
  },
  44931: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      attachPlayGameSources: () => EZ,
      playGameSources: () => mZ
    });
    var Zx = gx(2406),
      Px = gx(43670),
      Ux = gx(6814),
      bx = gx(39550),
      Fx = gx(44917),
      fx = gx(43556),
      zx = gx(32),
      kx = gx(6830),
      sx = gx(6824),
      ax = gx(44701),
      wx = gx(44721),
      Nx = gx(44940),
      lx = gx(44714);
    (0, lx.o)(kx.dc.Chat, (xx => {
      if (xx.payloadKind !== sx.yc.Msgpack) return;
      const px = function(xx) {
        if (null === xx || "object" !== typeof xx || !("content" in xx)) return null;
        const {
          chatMsgId: px,
          worldCodeLineId: gx,
          content: Zx,
          chatterEId: Px,
          chatterObjectsToReplay: Ux
        } = xx;
        return {
          serverChatMsgId: null !== px && void 0 !== px ? px : void 0,
          worldCodeLineId: null !== gx && void 0 !== gx ? gx : void 0,
          content: Zx,
          chatterEId: void 0 === Px || null === Px ? void 0 : String(Px),
          chatterObjectsToReplay: Ux
        }
      }((0, ax.c)(xx.payload));
      null !== px && zx.m.Ak("chat", px, !0)
    })), (0, lx.o)(kx.dc.ChatRemoved, (xx => {
      if (xx.payloadKind === sx.yc.Msgpack) {
        const {
          chatMsgId: px
        } = (0, ax.c)(xx.payload);
        zx.m.Ak("chatRemoved", px, !0)
      }
    }));
    const Ix = {
        chatReceived: (0, fx.i)((function(xx) {
          var px, gx, Zx;
          return {
            id: xx,
            name: null !== (px = Nx.h.getName(xx)) && void 0 !== px ? px : null,
            local: (0, wx.d)() === xx,
            profileEffect: null !== (gx = null === (Zx = (0, Nx.i)(xx)) || void 0 === Zx ? void 0 : Zx.profileEffect) && void 0 !== gx ? gx : null
          }
        })),
        chatRemoved: fx.l
      },
      cx = {
        sendChatMessage(xx) {
          var px, gx;
          let {
            vz: Zx,
            channelName: Px
          } = xx;
          return null !== (px = null === (gx = (0, bx.f)()) || void 0 === gx ? void 0 : gx.clientApi.sendChat(Zx, Px)) && void 0 !== px && px
        }
      };
    var vx = gx(909),
      dx = gx(2431),
      Yx = gx(44670),
      qx = gx(43550);
    const hx = [0, 0, 0],
      nx = {
        codeBlockClickable(xx) {
          var px;
          const gx = (0, bx.f)();
          if (null === gx || void 0 === gx || !gx.isSessionLive) return !1;
          const Zx = gx.api;
          if (0 !== (Yx.s.playerFlags(Zx.apiView, 0) & Yx.kd.Crouching)) return !1;
          const Px = Zx.queries.directorEntity(Zx.localId) >= Yx.jb.BYTES ? Zx.memoryData(Zx.scratch(), Yx.jb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === Px) return !1;
          for (let Ux = 0; Ux < 3; Ux++) hx[Ux] = Yx.jb.feet(Px, 0, Ux);
          return hx[1] += Yx.jb.eyeHeight(Px, 0), (0, qx.c)(hx, xx, null !== (px = dx.d.get("blockReach")) && void 0 !== px ? px : vx.f.oc)
        }
      },
      ox = {
        clickCodeBlock(xx) {
          var px;
          null === (px = (0, bx.f)()) || void 0 === px || px.clickCodeBlock(xx)
        }
      };
    var Lx = gx(44680),
      Tx = gx(44949),
      Cx = gx(775),
      Hx = gx(42776),
      Bx = gx(6805),
      ex = gx(44691),
      Xx = gx(44678),
      yx = gx(44695);

    function Dx(xx) {
      if (null === xx) return null;
      const px = [];
      for (const gx of xx) {
        const xx = Object.keys(gx)[0];
        if ("pp" === xx) {
          const {
            str: xx,
            style: Zx,
            clickableUrl: Px
          } = gx.pp, Ux = Object.keys(xx)[0], bx = xx[Ux];
          "string" !== Ux && "styledEntityName" !== Ux && "styledTranslatedText" !== Ux || px.push({
            str: bx,
            style: Zx,
            clickableUrl: Px
          })
        } else px.push(gx[xx])
      }
      return px
    }
    const Jx = {
      screenPos(xx) {
        var px, gx;
        return null !== (px = null === (gx = (0, bx.f)()) || void 0 === gx ? void 0 : gx.renderFrame.projectWorldPosToScreenPos(xx)) && void 0 !== px ? px : {
          x: 0,
          y: 0
        }
      }
    };
    let Qx = !1;

    function Kx() {
      Qx || (Qx = !0, (0, lx.o)(kx.dc.ProgressBarUpdate, (xx => {
        const px = (0, yx.i)(xx);
        (0, yx.d)(px) && zx.m.Ak("progressBarUpdate", px, !0)
      })), (0, lx.o)(ex.w, (xx => {
        const px = (0, yx.e)(ex.w, xx);
        px && zx.m.Ak("middleScreenBarInitiate", {
          duration: px.XP,
          yP: px.yP,
          horizBarRemOffset: px.DP
        }, !0)
      })), (0, lx.o)(kx.dc.RemoveMiddleScreenBar, (() => {
        zx.m.Ak("middleScreenBarRemove")
      })), (0, lx.o)(ex.cb, (xx => {
        const px = (0, yx.e)(ex.cb, xx);
        if (px) {
          var gx;
          const xx = px.Mx ? null === (gx = (0, bx.f)()) || void 0 === gx ? void 0 : gx.renderFrame.projectDirectionToScreenPos(px.Mx) : void 0;
          zx.m.Ak("sendHitmarker", {
            dp: px.dp,
            screenPos: xx
          }, !0)
        }
      })), (0, lx.o)(ex.gb, (xx => {
        const px = (0, yx.e)(ex.gb, xx);
        if (px) {
          const {
            id: xx,
            position: gx,
            style: Zx,
            xp: Px,
            Pp: Ux
          } = px;
          zx.m.Ak("setDirectionArrow", {
            id: xx,
            position: gx,
            style: Zx,
            text: Dx(Px),
            Pp: Ux
          }, !0)
        }
      })), (0, lx.o)(ex.f, (xx => {
        const px = (0, yx.e)(ex.f, xx);
        px && zx.m.Ak("clearDirectionArrow", {
          id: px.id
        }, !0)
      })), (0, lx.o)(ex.p, (xx => {
        const px = (0, yx.e)(ex.p, xx);
        px && zx.m.Ak("flyingMiddleMessage", {
          content: Dx(px.jZ),
          RZ: px.RZ,
          AZ: px.AZ
        }, !0)
      })), (0, lx.o)(kx.dc.WorldVariation, (xx => {
        const px = (0, yx.i)(xx);
        if ("string" === typeof px) {
          const xx = px === Cx.f ? null : {
            message: `Currently loaded as variation: ${px}`,
            type: "Warning"
          };
          zx.m.Ak("showPermanentBottomMessage", xx, !0)
        }
      })), (0, lx.o)(ex.J, (xx => {
        const px = (0, yx.e)(ex.J, xx);
        px && function(xx, px) {
          const {
            type: gx,
            params: Zx
          } = (0, Hx.d)(px), Px = {
            ...Zx
          };
          for (const Ux of Hx.b) Px[Ux] && (Px[Ux] = Dx(Px[Ux]));
          Bx.e.queueQTE(xx, gx, Px).getResult().then((px => {
            var gx;
            "boolean" === typeof px && (null === (gx = (0, bx.f)()) || void 0 === gx || gx.send(Xx.e.QteResponse, {
              qteId: xx,
              qteResponse: px
            }))
          }))
        }(px.id, px.zg)
      })), (0, lx.o)(ex.X, (xx => {
        const px = (0, yx.e)(ex.X, xx);
        "number" === typeof px && Bx.e.cancelQTE(px)
      })), (0, lx.h)((() => {
        Bx.e.reset()
      })), (0, lx.k)((() => {
        Bx.e.reset()
      })), (0, lx.o)(kx.dc.EditItemCraftingRecipes, (xx => {
        const px = (0, yx.i)(xx);
        (0, yx.d)(px) && zx.m.Ak("craftingRecipesEdited", {
          itemName: px.craftingRecipeItemName,
          recipesForItem: px.recipesForItem
        })
      })), (0, lx.o)(ex.T, (xx => {
        const px = (0, yx.e)(ex.T, xx);
        px && zx.m.Ak("craftingRecipesEdited", {
          itemName: px.OP,
          recipesForItem: []
        })
      })))
    }
    var Wx = gx(24);
    const tx = [{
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

    function Ox(xx) {
      return Yx.s.playerFlags(xx.api.apiView, 0)
    }
    const Vx = {
        freeCamera: (0, wx.b)((xx => () => {
          const px = xx.isSessionLive && 0 !== (Ox(xx) & Yx.kd.FreeCamMoves),
            gx = xx.freeCameraAllowed() && null === Wx.e.get("scriptedCameraFacing");
          return tx[(gx ? 2 : 0) + (px ? 1 : 0)]
        }), tx[0], (xx => (0, Ux.x)(xx)))
      },
      Mx = {
        setFreeCameraMovesFly: xx => {
          var px;
          null === (px = (0, bx.f)()) || void 0 === px || px.setFreeCameraMovesFly(xx)
        }
      },
      Gx = {
        freeCameraPos: () => {
          const xx = (0, bx.f)();
          return null !== xx && void 0 !== xx && xx.isSessionLive && xx.renderFrame.hasView && 0 !== (Ox(xx) & Yx.kd.FreeCam) ? xx.renderFrame.cameraPosition : null
        }
      };
    var Sx = gx(42914);
    let ux = !1,
      ix = !1;

    function rx() {
      const xx = (0, bx.f)();
      if (null === xx || void 0 === xx || !xx.isSessionLive) return void(ux = !1);
      const px = 0 !== (Yx.s.playerFlags(xx.api.apiView, 0) & Yx.kd.FreeCam);
      px !== ux && (ux = px, (0, Sx.b)(px))
    }
    var mx = gx(488),
      Ex = gx(40602),
      jx = gx(2448);
    var Rx = gx(42014),
      Ax = gx(44952),
      xp = gx(44717);
    const pp = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let gp = "off";

    function Zp(xx) {
      var px;
      return null === xx ? null : {
        label: null !== (px = (0, Ax.c)(xx, "interactionPrompt")) && void 0 !== px ? px : null
      }
    }
    const Pp = new Map([
      [Yx.ec.Open, {
        label: fx.f.open
      }],
      [Yx.ec.Close, {
        label: fx.f.close
      }],
      [Yx.ec.Milk, {
        label: fx.f.milk
      }],
      [Yx.ec.Shear, {
        label: fx.f.shear
      }],
      [Yx.ec.Tame, {
        label: fx.f.tame
      }],
      [Yx.ec.Feed, {
        label: fx.f.feed
      }],
      [Yx.ec.Ride, {
        label: fx.f.ride
      }]
    ]);
    class Up {
      constructor() {
        this.target = pp, this.Fk = Yx.Gc, this.optionName = null, this.pickaxe = new fx.c
      }
      read(xx) {
        var px;
        const gx = Yx.s.targetBlockId(xx.api.apiView, 0);
        gx !== this.Fk && (this.Fk = gx, this.optionName = gx === Yx.Gc ? null : `${xx.tables.getMetaInfo(gx).rootName}CrosshairText`);
        const Zx = null === this.optionName ? null : null !== (px = xx.tables.getClientOption(this.optionName)) && void 0 !== px ? px : null;
        this.pickaxe.update(function(xx, px) {
          var gx, Zx, Px;
          if (0 === (Yx.s.playerFlags(xx.api.apiView, 0) & Yx.kd.Breaking) || px === Yx.Gc || 0 === px) return null;
          const {
            tables: Ux
          } = xx;
          if (!0 === Ux.getClientOption("creative")) return null;
          const bx = Ux.nameOfId(px),
            Fx = null === (gx = xx.items.vk()) || void 0 === gx ? void 0 : gx.name,
            fx = null !== (Zx = Ux.getItemStat(bx, "harvestLevel")) && void 0 !== Zx ? Zx : 0;
          return (0, mx.Tc)({
            blockHarvestType: Ux.getDefaultItemStat(bx, "harvestType"),
            blockHarvestLevel: Ux.getDefaultItemStat(bx, "harvestLevel"),
            harvestLevel: fx,
            heldToolType: void 0 === Fx ? void 0 : Ux.getDefaultItemStat(Fx, "harvests"),
            heldToolLevel: void 0 === Fx ? void 0 : Ux.getDefaultItemStat(Fx, "level")
          }) && null !== (Px = Ex.n[fx]) && void 0 !== Px ? Px : null
        }(xx, gx)), xx.watchPromptPick(gp);
        const Px = "touch" === gp ? function(xx) {
          var px;
          const gx = xx.interactLabel;
          return gx === Yx.ec.Entity ? Zp(xx.promptEntity) : gx === Yx.ec.TameWith ? {
            label: (0, fx.v)(xx.tables.nameOfId(xx.interactIcon))
          } : null !== (px = Pp.get(gx)) && void 0 !== px ? px : null
        }(xx) : Zp(xx.promptEntity);
        return this.target = (0, jx.l)(this.target, {
          interactPrompt: Px,
          blockText: Zx,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let bp = null;
    const Fp = {
        current: () => {
          var xx, px;
          return null !== (xx = null === (px = bp) || void 0 === px ? void 0 : px.target) && void 0 !== xx ? xx : pp
        },
        watch: xx => {
          const px = new Up;
          bp = px;
          const gx = (0, wx.f)((gx => {
            let Zx = px.read(gx);
            xx(Zx);
            const Px = (0, Ux.A)((() => {
              const Px = px.read(gx);
              Px !== Zx && (Zx = Px, xx(Px))
            }));
            return () => {
              Px(), gx.watchPromptPick("off")
            }
          }));
          return () => {
            gx(), bp === px && (bp = null)
          }
        }
      },
      fp = new Rx.g(Rx.c);
    const zp = {
        health: fx.q,
        aura: fx.h,
        hotbar: xp.e.states.hotbar,
        heldItemAim: xp.e.states.heldItemAim,
        crouching: (0, wx.b)((xx => function(xx) {
          const px = () => 0 !== (Yx.s.playerFlags(xx.apiView, 0) & Yx.kd.Crouching);
          return {
            current: px,
            watch(xx) {
              let gx = px();
              return (0, Ux.x)((() => {
                const Zx = px();
                Zx !== gx && (gx = Zx, xx(Zx))
              }))
            }
          }
        }(xx.api).current), !1, (xx => (0, Ux.x)(xx))),
        flight: (0, wx.b)((xx => () => function(xx) {
          const px = Yx.s.playerFlags(xx.apiView, 0);
          return (0, fx.m)(0 !== (px & Yx.kd.CanFly), 0 !== (px & Yx.kd.Flying))
        }(xx.api)), (0, fx.m)(!1, !1), (xx => (0, Ux.x)(xx))),
        gliderBoostFuel: (0, wx.b)((xx => () => Yx.s.gliderBoostFuel(xx.api.apiView, 0)), 0, (xx => (0, Ux.x)(xx))),
        crosshairTarget: Fp
      },
      kp = {
        hotbarSlotRequested: xp.e.events.hotbarSlotRequested,
        hotbarScrolled: xp.e.events.hotbarScrolled,
        numberKeyPressed: xp.e.events.numberKeyPressed,
        shotDamageToShow: (0, fx.u)((xx => !0 === (0, Ax.c)(xx, "showDamageAmounts")))
      },
      sp = {
        selectHotbarSlot: xp.e.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: xx => {
          gp = xx
        }
      },
      ap = {
        momentumFrac: function() {
          var xx, px, gx;
          const Zx = (0, bx.f)(),
            Px = null === Zx || void 0 === Zx || null === (xx = Zx.items.vk()) || void 0 === xx || null === (px = xx.attributes) || void 0 === px || null === (gx = px.customAttributes) || void 0 === gx ? void 0 : gx.enchantments;
          if (null === Zx || null === Px || void 0 === Px || !Px.Momentum) return fp.reset(), 0;
          const Ux = Zx.api.apiView,
            Fx = 0 !== (Yx.s.playerFlags(Ux, 0) & Yx.kd.Breaking);
          return fp.read(performance.now(), Fx, Yx.s.momentumFrac(Ux, 0))
        }
      };
    var wp = gx(44674);
    const Np = {
      lobbyManage(xx) {
        var px;
        null === (px = (0, bx.f)()) || void 0 === px || px.send(Xx.e.LobbyManage, xx)
      }
    };
    var lp = gx(792),
      Ip = gx(39961),
      cp = gx(11148),
      vp = gx(1980),
      dp = gx(3846),
      Yp = gx(6832);
    let qp = !1;

    function hp(xx) {
      qp = xx
    }

    function np() {
      "inGame" !== Wx.e.get("gameState") || (0, vp.u)() || zx.m.Ak("ctrlCrouchWithoutFullscreen")
    }
    let op = !1;
    const Lp = {
        OpenEmoteWheel: () => {
          hp(!0), op = !0, queueMicrotask((() => {
            op && (op = !1, zx.m.Ak("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          zx.m.Ak("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, Ip.d)() || zx.m.Ak("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, Ip.d)() || zx.m.Ak("XKeyPressed")
        },
        CtrlCrouch: np,
        "primary-fire": () => {
          zx.m.Ak("mouseState", {
            qb: lp.b.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          zx.m.Ak("mouseState", {
            qb: lp.b.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          zx.m.Ak("mouseState", {
            qb: lp.b.TouchDownLong,
            isDown: !0
          })
        }
      },
      Tp = {
        OpenEmoteWheel: () => {
          hp(!1), op ? (op = !1, (0, cp.e)() || zx.m.Ak("requestEmoteWheelHoldOpen")) : zx.m.Ak("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: np,
        "primary-fire": () => {
          zx.m.Ak("mouseState", {
            qb: lp.b.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          zx.m.Ak("mouseState", {
            qb: lp.b.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          zx.m.Ak("mouseState", {
            qb: lp.b.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let Cp = !1;

    function Hp() {
      Cp || (Cp = !0, (0, Yp.j)((xx => {
        if ((0, Px.d)()) return;
        const px = (0, Yp.g)(xx) ? "primary-fire" : xx.action;
        var gx;
        if (xx.down) {
          if (0 === (xx.flags & dp.c.Synthetic)) {
            var Zx;
            null === (Zx = Lp[px]) || void 0 === Zx || Zx.call(Lp)
          }
        } else null === (gx = Tp[px]) || void 0 === gx || gx.call(Tp)
      })))
    }
    var Bp = gx(475),
      ep = gx(110),
      Xp = gx(3914),
      yp = gx(47),
      Dp = gx(44806),
      Jp = gx(1626),
      Qp = gx(3868);
    let Kp = !1;
    const Wp = {
      sendCodeCollab(xx) {
        var px;
        null === (px = (0, bx.f)()) || void 0 === px || px.send(Xx.e.CodeCollab, (0, Xx.q)(xx), (0, Qp.h)(xx))
      }
    };
    var tp = gx(42828),
      Op = gx(11065);
    let Vp = null,
      Mp = !1,
      Gp = null;

    function Sp() {
      return "inGame" === Wx.e.get("gameState") && !(0, Ip.d)()
    }
    const ip = {
        OpenInventory: xx => {
          (0, vp.P)(xx, "inventory", (0, wp.k)())
        },
        OpenShop: xx => {
          Vp && Sp() && (0, vp.N)(xx, Bp.k.SHOP, !Vp.shopIsEmpty(dx.d.get("shopInfo")))
        },
        OpenLobbyLeaderboard: xx => {
          var px, gx;
          Sp() && (0, vp.S)(xx, (0, tp.e)({
            lobbyLeaderboardInfo: dx.d.get("lobbyLeaderboardInfo"),
            lobbyManage: dx.d.get("lobbyManage")
          }), null !== (px = null === (gx = Vp) || void 0 === gx ? void 0 : gx.getClientGameLeaderboardKey()) && void 0 !== px ? px : null)
        },
        OpenTasksAndLeaderboard: xx => {
          var px;
          const gx = null === (px = Vp) || void 0 === px ? void 0 : px.getClientGameMapKey();
          gx ? (0, vp.W)(xx, !0, gx) : (0, vp.P)(xx, "retentionFeatures", !(!dx.d.get("_tasks") && !dx.d.get("_availableLeaderboards")))
        },
        OpenInviteLink: Xp.e,
        OpenCodeEditor: xx => {
          Sp() && function(xx) {
            const px = (0, bx.f)(),
              gx = null !== px && void 0 !== px && px.isSessionLive ? px.api : null,
              Zx = gx ? gx.Qq(gx.localId) : null;
            (0, vp.W)(xx, null !== Zx && (0, Qp.e)((0, Jp.c)()), (() => {
              (0, Qp.l)(Zx, "key")
            }))
          }(xx)
        },
        HideUi: () => {
          zx.m.Ak("showUi", !1)
        }
      },
      rp = {
        HideUi: () => {
          zx.m.Ak("showUi", !0)
        }
      };

    function mp() {
      Mp || (Mp = !0, gx.e(188).then((() => gx(67582))).then((xx => {
        Vp = xx
      }), (xx => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", xx)
      })), (0, Dp.w)((xx => {
        xx || !(0, Dp.h)() || (0, ep.isMobile)() || !yp.e.getItem("disableFullscreen") || (0, vp.r)() || Wx.e.set({
          openEverythingMenuName: Bp.k.SETTINGS
        })
      })), (0, Yp.j)((xx => {
        let {
          action: px,
          down: gx,
          press: Zx
        } = xx;
        var Ux, bx;
        (0, Px.d)() || (gx ? null === (Ux = ip[px]) || void 0 === Ux || Ux.call(ip, function(xx) {
          var px;
          if (0 === xx || (null === (px = Gp) || void 0 === px ? void 0 : px.press) !== xx) {
            const px = {
              press: xx,
              event: (0, Op.b)("inputAction")
            };
            Gp = px, queueMicrotask((() => {
              Gp === px && (Gp = null)
            }))
          }
          return Gp.event
        }(Zx)) : null === (bx = rp[px]) || void 0 === bx || bx.call(rp))
      })))
    }
    var Ep = gx(42768),
      jp = gx(42753),
      Rp = gx(42750);
    const Ap = {
      completeTask(xx) {
        var px;
        null === (px = (0, bx.f)()) || void 0 === px || px.send(Xx.e.CompleteTask, (0, Xx.s)(xx))
      },
      setServerCookie(xx) {
        var px;
        let {
          key: gx,
          value: Zx
        } = xx;
        null === (px = (0, bx.f)()) || void 0 === px || px.send(Xx.e.GeneralCookieSet, (0, Xx.B)({
          qk: gx,
          hk: Zx
        }))
      },
      achievementRequest(xx) {
        var px;
        null === (px = (0, bx.f)()) || void 0 === px || px.send(Xx.e.AchievementRequest, (0, Xx.f)(JSON.stringify(xx)))
      },
      answerUiRequest(xx) {
        var px;
        let {
          id: gx,
          Ik: Zx
        } = xx;
        null === (px = (0, bx.f)()) || void 0 === px || px.send(Xx.e.UiRequestResp, (0, Xx.X)({
          Ab: gx,
          xF: Zx,
          pF: 5
        }))
      },
      chooseRewardedAd(xx) {
        var px;
        let {
          id: gx,
          Ik: Zx
        } = xx;
        null === (px = (0, bx.f)()) || void 0 === px || px.send(Xx.e.UiRequestResponded, (0, Xx.T)({
          id: gx,
          Ik: Zx
        }))
      },
      requestLeaderboard(xx) {
        var px;
        let {
          category: gx,
          timeframe: Zx,
          seeTop: Px
        } = xx;
        null === (px = (0, bx.f)()) || void 0 === px || px.send(Xx.e.LeaderboardRequest, {
          category: gx,
          timeframe: Zx,
          seeTop: Px
        })
      }
    };
    let xg = !1;
    const pg = vx.f.qc / 2,
      gg = [pg, -pg, -pg, -pg, pg, pg, -pg, pg],
      Zg = [0, 0, 0];

    function Pg(xx, px, gx) {
      for (let Zx = 0; Zx < xx.length; Zx += 2)
        if (xx[Zx] === px && xx[Zx + 1] === gx) return !0;
      return !1
    }
    const Ug = {
      blocksStandingOn: function() {
        const xx = (0, bx.f)();
        if (null === xx) return [];
        const {
          api: px,
          chunks: gx,
          tables: Zx
        } = xx;
        if (!px.readPosition(px.localId, Zg)) return [];
        const [Px, Ux, Fx] = Zg, fx = Math.ceil(Ux) - 1, zx = [], kx = [];
        for (let bx = 0; bx < gg.length; bx += 2) {
          const xx = Px + gg[bx],
            px = Fx + gg[bx + 1];
          if (Number.isInteger(xx) || Number.isInteger(px)) continue;
          const Ux = Math.floor(xx),
            sx = Math.floor(px);
          if (Pg(kx, Ux, sx)) continue;
          const ax = gx.Fk(Ux, fx, sx);
          Zx.isSolidBlockId(ax) && (kx.push(Ux, sx), zx.push(Zx.nameOfId(ax)))
        }
        return zx
      },
      dropAhead: function() {
        const xx = (0, bx.f)();
        return null !== xx && 0 !== (Yx.s.playerFlags(xx.api.apiView, 0) & Yx.kd.DropAhead)
      }
    };
    var bg = gx(40505),
      Fg = gx(42813),
      fg = gx(37102),
      zg = gx(1648),
      kg = gx(44726);
    const sg = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      ag = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function wg() {
      const xx = new Set;
      return {
        add: px => (xx.add(px), () => {
          xx.delete(px)
        }),
        fire() {
          for (const px of xx) px()
        }
      }
    }
    const Ng = Object.freeze([]);

    function lg(xx, px) {
      let gx, {
        rereads: Zx,
        followLocalId: Px
      } = px;
      const bx = () => (gx = (0, jx.l)(gx, xx()), gx);
      return {
        current: bx,
        watch(xx) {
          const px = (0, Nx.d)((px => {
            Zx(px) && xx(bx())
          }));
          if (!Px) return px;
          let gx = (0, wx.d)();
          const Fx = (0, Ux.A)((() => {
            const px = (0, wx.d)();
            px !== gx && (gx = px, xx(bx()))
          }));
          return () => {
            px(), Fx()
          }
        }
      }
    }
    const Ig = {
        players: lg((function() {
          const xx = Nx.h.ids(),
            px = {};
          for (const Ux of xx) {
            var gx, Zx, Px;
            px[Ux] = {
              name: null !== (gx = Nx.h.getName(Ux)) && void 0 !== gx ? gx : null,
              ranks: null !== (Zx = Nx.h.getSetting(Ux, "ranks")) && void 0 !== Zx ? Zx : Ng,
              cosmetics: null !== (Px = (0, Nx.i)(Ux)) && void 0 !== Px ? Px : null
            }
          }
          return {
            ids: xx,
            byId: px,
            localId: (0, wx.d)()
          }
        }), {
          rereads: xx => "roster" !== xx.kind || xx.members || xx.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: lg((function() {
          const xx = {};
          for (const Px of Nx.h.ids()) {
            var px, gx, Zx;
            xx[Px] = {
              colour: null !== (px = Nx.h.getSetting(Px, "colorInLobbyLeaderboard")) && void 0 !== px ? px : null,
              values: null !== (gx = Nx.h.getSetting(Px, "lobbyLeaderboardValues")) && void 0 !== gx ? gx : null,
              tags: null !== (Zx = Nx.h.getSetting(Px, "lobbyLeaderboardTags")) && void 0 !== Zx ? Zx : null
            }
          }
          return xx
        }), {
          rereads: function(xx) {
            if ("roster" !== xx.kind) return "reset" === xx.kind;
            const {
              members: px,
              settings: gx
            } = xx;
            return px || gx.has("colorInLobbyLeaderboard") || gx.has("lobbyLeaderboardValues") || gx.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      cg = {
        cosmeticsUpdated: {
          watch: xx => (0, Nx.d)((px => {
            if ("cosmetics" !== px.kind) return;
            const gx = (0, wx.d)();
            xx(px.updates.map((xx => {
              let {
                jP: px,
                RP: Zx,
                AP: Px
              } = xx;
              return {
                local: px === gx,
                RP: Zx,
                AP: Px
              }
            })))
          }))
        }
      };
    var vg = gx(5011),
      dg = gx(2157),
      Yg = gx(1061),
      qg = gx(44865);
    let hg = !1,
      ng = null;
    var og = gx(36962);
    const Lg = {
      setShopOpen(xx) {
        var px;
        null === (px = (0, bx.f)()) || void 0 === px || px.send(Xx.e.ShopMenuChanged, (0, Xx.O)(xx))
      },
      buyShopItem(xx) {
        var px;
        let {
          categoryKey: gx,
          itemKey: Zx,
          userInput: Px
        } = xx;
        null === (px = (0, bx.f)()) || void 0 === px || px.send(Xx.e.ItemBought, {
          categoryKey: gx,
          itemKey: Zx,
          shopVersion: dx.d.get("_shopVersion"),
          userInput: Px
        })
      },
      saveBedwarsQuickBuy(xx) {
        var px;
        let {
          pins: gx
        } = xx;
        null === (px = (0, bx.f)()) || void 0 === px || px.clientApi.sendMessageToServer(og.e, {
          bedwarsQuickBuyPins: gx
        })
      }
    };
    let Tg = !1;
    var Cg = gx(6843);
    const Hg = dp.y.LookFrozen | dp.y.ClicksSuppressed;

    function Bg(xx, px) {
      var gx;
      null !== (gx = (0, bx.f)()) && void 0 !== gx && gx.send(xx, px) || console.warn(`[bloxd-wasm-client] message ${xx} not sent: no live game or the core's command ring is full`)
    }(0, lx.o)(ex.hb, (xx => {
      const px = (0, yx.e)(ex.hb, xx);
      void 0 !== px && zx.m.Ak("setDiscordReportKey", px)
    }));
    const eg = {
      ignorePlayer(xx) {
        Bg(Xx.e.IgnoreUser, (0, Xx.F)({
          vF: xx
        }))
      },
      reportPlayer(xx) {
        let {
          playerId: px,
          chatMsgId: gx,
          contextChatMsgIds: Zx,
          policy: Px,
          details: Ux
        } = xx;
        Bg(Xx.e.UserReport, (0, Xx.kb)({
          Yz: px,
          qz: gx,
          policy: Px,
          hz: Ux,
          nz: Zx
        }))
      },
      reportWorldCodeChat(xx) {
        let {
          chatMsgId: px,
          policy: gx,
          details: Zx
        } = xx;
        Bg(Xx.e.UserReport, (0, Xx.kb)({
          Yz: "",
          qz: px,
          policy: gx,
          hz: Zx,
          nz: []
        }))
      },
      requestDiscordReportKey(xx) {
        Bg(Xx.e.ReqDiscordReportKey, (0, Xx.M)(xx))
      },
      reportLobbyOrGame(xx) {
        let {
          target: px,
          policy: gx,
          details: Zx
        } = xx;
        "customGame" === px ? Bg(Xx.e.CustomGameReport, (0, Xx.v)({
          policy: gx,
          hz: Zx
        })) : Bg(Xx.e.LobbyReport, (0, Xx.G)({
          policy: gx,
          hz: Zx
        }))
      },
      updateMyCosmetic(xx) {
        Bg(Xx.e.UpdateMyCosmetic, (0, Xx.hb)(xx))
      },
      holdEmoteWheel(xx) {
        !xx || qp ? (0, Cg.i)(Hg, xx ? Hg : 0) : zx.m.Ak("requestEmoteWheelHoldRelease")
      }
    };
    var Xg = gx(44955),
      yg = gx(11659),
      Dg = gx(43565);
    const Jg = [0, 0, 0],
      Qg = [0, 0, 0],
      Kg = [0, 0, 0],
      Wg = {
        blockAtViewPoint(xx) {
          let {
            x: px,
            y: gx
          } = xx;
          const Zx = (0, bx.f)();
          if (null === Zx || void 0 === Zx || !Zx.renderFrame.hasView) return null;
          const {
            renderFrame: Px,
            clientApi: Ux,
            api: Fx
          } = Zx;
          let fx = 0;
          return (0, Dg.d)(((xx, px, gx) => (fx = Ux.getBlockId(xx, px, gx), 0 !== fx)), Px.cameraPosition, (0, Dg.f)((xx => Yx.s.viewProj(Fx.apiView, 0, xx)), px, gx, Jg), Dg.c, Qg, Kg) ? {
            pos: [Qg[0], Qg[1], Qg[2]],
            normal: [Kg[0], Kg[1], Kg[2]],
            name: (0, yg.h)(fx)
          } : null
        }
      },
      tg = {
        setBlockHighlight(xx) {
          var px;
          null === (px = (0, bx.f)()) || void 0 === px || px.setBlockHighlight(xx)
        }
      };
    var Og = gx(2414),
      Vg = gx(39862),
      Mg = gx(44844),
      Gg = gx(44963),
      Sg = gx(2560),
      ug = gx(943);
    const ig = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      rg = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * ig.fallbackRem,
        asked: new Set
      },
      mg = 2e3,
      Eg = 4;
    let jg = [],
      Rg = !1,
      Ag = !1,
      xZ = !1;
    const pZ = new Set,
      gZ = [];
    let ZZ = 0,
      PZ = null;

    function UZ() {
      return Rg && (0, Vg.f)()
    }

    function bZ() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zx.gameBridge.latest("inventory");
      if (xZ && !Ag) {
        for (const gx of xx.player) {
          var px;
          if (null !== gx) FZ(null !== (px = gx.icon) && void 0 !== px ? px : gx.name, ig)
        }
        for (const xx of [...Yx.H, ...jg]) FZ(xx, rg);
        zZ()
      }
    }

    function FZ(xx, px) {
      px.asked.has(xx) || pZ.has(xx) || ("model" === Zx.gameBridge.lookup("itemIcon", xx).kind ? (px.asked.add(xx), gZ.push({
        name: xx,
        slot: px
      })) : pZ.add(xx))
    }

    function fZ(xx) {
      jg = xx, bZ()
    }

    function zZ() {
      !xZ || Ag || null !== PZ || 0 === gZ.length || ZZ >= Eg || (PZ = (0, ug.e)((() => {
        PZ = null;
        const xx = gZ.shift();
        void 0 !== xx && xZ && (ZZ++, async function(xx, px) {
          var gx, Px;
          if (await (0, Vg.k)(), !xZ) return void px.asked.delete(xx);
          if (!(0, Vg.f)()) return void(Ag = !0);
          const Ux = window.devicePixelRatio,
            bx = null !== (gx = null === (Px = document.querySelector(px.icon)) || void 0 === Px ? void 0 : Px.getBoundingClientRect().width) && void 0 !== gx ? gx : 0,
            Fx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            fx = Math.round((bx > 0 ? bx : px.fallbackRem * Fx) * Ux);
          try {
            await Zx.gameBridge.query("blockIcon", {
              name: xx,
              size: fx,
              lineWidth: (0, Sg.d)(Ux)
            }) || px.asked.delete(xx)
          } catch {
            px.asked.delete(xx)
          }
        }(xx.name, xx.slot).finally((() => {
          ZZ--, zZ()
        })), zZ())
      }), {
        timeoutMs: mg
      }))
    }
    var kZ = gx(6060),
      sZ = gx(6034),
      aZ = gx(44972),
      wZ = gx(5328),
      NZ = gx(5333);
    let lZ = null,
      IZ = null;

    function cZ(xx) {
      const px = xx.startsWith(NZ.m),
        [gx, Zx = gx, Px = gx] = (px ? xx.slice(NZ.m.length) : xx).split(NZ.j);
      return {
        top: gx,
        left: Zx,
        right: Px,
        half: px
      }
    }

    function vZ(xx) {
      const px = null === lZ ? void 0 : (0, wZ.d)(xx),
        gx = void 0 === px ? 0 : lZ.codes[px];
      return 0 === gx ? void 0 : lZ.pool[gx - 1]
    }
    var dZ = gx(5322),
      YZ = gx(6021),
      qZ = gx(6054),
      hZ = gx(39396),
      nZ = gx(39418);
    const oZ = "item:";
    let LZ = null,
      TZ = null,
      CZ = null,
      HZ = null,
      BZ = !1,
      eZ = !1;

    function XZ() {
      return eZ || (eZ = !0, (0, qZ.m)().then((xx => {
        xx && (0, Og.b)()
      }))), CZ ??= Promise.all([(0, dZ.h)(), (IZ ??= gx.e(1).then((() => gx(67599))).then((xx => {
        let {
          BLOCK_FACE_RUNS: px,
          BLOCK_FACES: gx,
          MAX_FACE_ITEM_ID: Zx
        } = xx;
        lZ = {
          codes: (0, NZ.z)(px, Zx + 1),
          pool: gx.split(NZ.t).map(cZ)
        }
      }), (xx => {
        throw IZ = null, xx
      })), IZ), (0, nZ.g)(), gx.e(245).then((() => gx(36951)))]).then((xx => {
        let [, , px, gx] = xx;
        px.followBundledTextures(), LZ = px, TZ = gx, (0, Og.b)()
      }), (xx => {
        CZ = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", xx)
      })), CZ
    }

    function yZ(xx) {
      var px, gx;
      return null !== (px = null === (gx = (0, hZ.h)()) || void 0 === gx ? void 0 : gx.textureUrl(xx)) && void 0 !== px ? px : LZ.itemSpriteUrl(xx)
    }

    function DZ(xx) {
      var px, gx;
      return null !== (px = null === (gx = (0, hZ.h)()) || void 0 === gx ? void 0 : gx.textureUrl(xx)) && void 0 !== px ? px : LZ.blockTextureUrl(xx)
    }

    function JZ(xx) {
      var px;
      return null !== (px = (0, dZ.e)(xx)) && void 0 !== px ? px : xx
    }

    function QZ(xx, px) {
      var gx, Zx, Px;
      return null !== (gx = null !== (Zx = null !== (Px = DZ(xx)) && void 0 !== Px ? Px : null === px || void 0 === px ? void 0 : px.rotated[xx]) && void 0 !== Zx ? Zx : null === px || void 0 === px ? void 0 : px.animated[xx]) && void 0 !== gx ? gx : LZ.notFoundUrl()
    }

    function KZ(xx) {
      return void 0 !== (0, wZ.d)(xx) ? xx : /^[1-9][0-9]*$/.test(xx) ? (0, wZ.g)(Number(xx)) : void 0
    }

    function WZ(xx) {
      var px;
      if (xx.startsWith(oZ)) {
        var gx;
        const px = (0, dZ.e)(xx.slice(5));
        return null !== (gx = void 0 === px ? null : yZ(px)) && void 0 !== gx ? gx : LZ.notFoundUrl()
      }
      return null !== (px = LZ.particleUrl(xx)) && void 0 !== px ? px : LZ.notFoundUrl()
    }

    function tZ(xx, px) {
      return "StairsBlock" === xx ? xx : px ? "SlabBlock" : "CubeBlock"
    }
    const OZ = {
        async blockIcon(xx) {
          var px;
          let {
            name: Zx,
            size: Px,
            lineWidth: Ux
          } = xx;
          await XZ();
          const bx = null !== (px = KZ(Zx)) && void 0 !== px ? px : Zx,
            Fx = (0, qZ.g)(bx, Px, Ux);
          if (null !== Fx) return Fx;
          const fx = vZ(bx),
            zx = (0, wZ.d)(bx),
            kx = void 0 === zx || null === TZ ? void 0 : TZ.itemTypeNameOf(zx);
          if (null === LZ || void 0 === fx) return "";
          const sx = [fx.top, fx.left, fx.right].some((xx => null === DZ(xx))),
            ax = sx ? await (HZ ??= gx.e(262).then((() => gx(37166))).then((xx => (BZ && (BZ = !1, (0, Og.b)()), {
              rotated: xx.rotatedBlockTextures,
              animated: xx.animatedBlockTextures
            })), (xx => (HZ = null, BZ = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", xx), null))), HZ) : null;
          if (sx && null === ax) return "";
          const wx = {
              top: QZ(fx.top, ax),
              left: QZ(fx.left, ax),
              right: QZ(fx.right, ax),
              itemType: tZ(kx, fx.half)
            },
            Nx = (0, hZ.f)(),
            lx = 0 === Nx ? bx : `${bx}#${Nx}`;
          return (await (0, YZ.c)()).drawBlockIconUrl(lx, Px, Ux, (() => wx))
        }
      },
      VZ = {
        itemIcon: function(xx) {
          var px, gx, Px, Ux;
          if (null === LZ) return XZ(), Zx.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(xx);
          if ((0, sZ.i)(xx)) return {
            kind: "icon",
            url: null !== (gx = null !== (Px = null === (Ux = (0, hZ.h)()) || void 0 === Ux ? void 0 : Ux.textureUrl(xx)) && void 0 !== Px ? Px : LZ.ingameIconUrl(xx)) && void 0 !== gx ? gx : LZ.notFoundUrl()
          };
          if (xx.startsWith(sZ.b)) return {
            kind: "icon",
            url: WZ(xx.slice(sZ.b.length))
          };
          if (0 === (0, wZ.j)()) return (0, aZ.c)(), Zx.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(xx);
          const bx = null !== (px = KZ(xx)) && void 0 !== px ? px : xx,
            Fx = (0, wZ.d)(bx),
            fx = void 0 === Fx ? void 0 : TZ.itemTypeNameOf(Fx);
          if (void 0 !== vZ(bx)) return {
            kind: "drawnBlock"
          };
          const zx = function(xx) {
            var px;
            return null !== (px = yZ(JZ(xx))) && void 0 !== px ? px : LZ.notFoundUrl()
          }(bx);
          if ((0, qZ.j)(bx) && ! function(xx) {
              const px = (0, hZ.h)();
              return null !== px && (null !== px.textureUrl(JZ(xx)) || (0, qZ.e)(xx).some((xx => null !== px.modelUrl(xx))))
            }(bx)) return {
            kind: "model",
            url: zx,
            drawn: (0, qZ.i)(bx)
          };
          if ("Gun" === fx) return {
            kind: "gun",
            url: zx
          };
          if (void 0 !== Fx && "GrayscaleArmour" === TZ.itemTypeOf(Fx) || Object.hasOwn(kZ.e, bx)) {
            var kx;
            const px = null !== (kx = (0, kZ.g)(xx)) && void 0 !== kx ? kx : (0, kZ.g)(bx);
            if (px) return {
              kind: "item",
              url: zx,
              tint: px
            }
          }
          return {
            kind: "item",
            url: zx
          }
        },
        hasIcon: function(xx) {
          return void 0 !== KZ(xx) || (0, sZ.i)(xx) || xx.startsWith(sZ.b)
        },
        isItemName: function(xx) {
          return void 0 !== KZ(xx)
        }
      };

    function MZ() {
      (0, Zx.installPageSources)({
        commands: {
          ...Zx.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: Mg.o,
          prewarmCreativeIcons: fZ
        },
        queries: OZ,
        lookups: {
          ...Zx.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...VZ,
          sL: Mg.h,
          drawCallStats: Gg.d,
          iconsDrawAhead: UZ
        }
      }), (0, Og.b)(), XZ(), (0, ep.isWebKit)() || (0, Vg.k)(), Rg || (Rg = !0, zx.m.subscribe("gameJoined", (() => {
        var xx;
        xZ = !1, null === (xx = PZ) || void 0 === xx || xx(), PZ = null;
        for (const {
            name: px,
            slot: gx
          }
          of gZ.splice(0)) gx.asked.delete(px)
      })), zx.m.subscribe("gamePlayable", (() => {
        xZ = !0, bZ()
      })), Zx.gameBridge.subscribe("inventory", bZ), Zx.gameBridge.subscribe("itemIconsVersion", (() => {
        pZ.clear(), bZ()
      })))
    }
    var GZ = gx(742),
      SZ = gx(43568);

    function uZ(xx) {
      if (null === xx || void 0 === xx || !xx.isCoreRunning) return null;
      const {
        api: px,
        chunks: gx,
        items: Zx,
        tables: Px
      } = xx;
      return {
        playerFeet() {
          const xx = px.Qq(px.localId);
          return null !== xx && void 0 !== xx && xx.every(Number.isFinite) ? xx : null
        },
        chunkBlocks: xx => gx.isLoaded(xx[0], xx[1], xx[2]) ? (xx, px, Zx) => gx.Fk(xx, px, Zx) : null,
        blockName: xx => Px.nameOfId(xx),
        inventory: () => ({
          slots: Zx.playerItems().map((xx => xx ? {
            name: xx.name,
            amount: xx.amount
          } : null)),
          heldSlot: Zx.selectedSlot
        }),
        nearby() {
          const gx = [];
          for (let Px = 0; Px < px.idStr.length; Px++) {
            var Zx;
            const Ux = px.idStr[Px],
              bx = px.serverIds[Px],
              Fx = px.kinds[Px];
            if (null === Ux || px.isLocal(bx) || Fx >>> Yx.c !== Yx.r.Lifeform) continue;
            const fx = px.Qq(bx),
              zx = GZ.h[Fx & Yx.e];
            fx && void 0 !== zx && gx.push({
              kind: "Player" === zx ? "player" : zx,
              name: null !== (Zx = xx.clientApi.getEntityName(Ux)) && void 0 !== Zx ? Zx : null,
              position: fx
            })
          }
          return gx
        },
        droppedItems() {
          let xx = 0;
          for (let gx = 0; gx < px.idStr.length; gx++) null !== px.idStr[gx] && px.kinds[gx] >>> Yx.c === Yx.r.Item && xx++;
          return xx
        }
      }
    }
    const iZ = {
        worldCodeAiChunk: xx => Promise.resolve((0, SZ.e)(uZ((0, bx.f)()), xx)),
        worldCodeAiGameState: () => Promise.resolve((0, SZ.h)(uZ((0, bx.f)())))
      },
      rZ = function(xx) {
        const px = wg(),
          Zx = wg(),
          Px = new Set,
          Ux = new Set,
          bx = () => {
            var px, gx;
            return null !== (px = null === (gx = xx.runtime()) || void 0 === gx ? void 0 : gx.currentViewer) && void 0 !== px ? px : null
          };
        let Fx = null,
          fx = null;
        const kx = (xx, px) => ({
            current: xx,
            watch(gx) {
              let Zx = xx();
              return px.add((() => {
                const px = xx();
                px !== Zx && (Zx = px, gx(px))
              }))
            }
          }),
          ax = xx => ({
            watch: px => (xx.add(px), () => {
              xx.delete(px)
            })
          }),
          wx = xx => {
            const px = bx(),
              gx = null === px || void 0 === px ? void 0 : px.view;
            px && gx && px.seek(Math.max(0, Math.min(gx.totalTicks - 1, gx.Hs + xx * sx.Fd)))
          },
          Nx = {
            replay: kx((() => {
              var xx;
              const px = bx(),
                gx = null !== (xx = null === px || void 0 === px ? void 0 : px.view) && void 0 !== xx ? xx : null;
              return null === px || null === gx || gx.state === sx.nd.None ? (Fx = null, null) : (Fx = (0, jx.l)(Fx, {
                id: px.id,
                Hs: gx.Hs,
                totalTicks: gx.totalTicks,
                Pc: sx.Fd,
                playing: gx.state === sx.nd.Playing,
                speed: gx.speed,
                cameraMode: gx.cameraMode,
                freecam: "freecam" === gx.cameraMode
              }), Fx)
            }), px),
            replayEdits: kx((() => {
              var xx;
              const px = bx(),
                gx = null !== (xx = null === px || void 0 === px ? void 0 : px.view) && void 0 !== xx ? xx : null;
              return null === px || null === gx || gx.state === sx.nd.None ? (fx = null, null) : (fx = (0, jx.l)(fx, {
                cameraKeyframes: [...px.keyframes],
                playbackMark: gx.mark,
                fileName: px.fileName,
                unsavedChanges: px.unsavedChanges,
                suggestSaveAs: px.suggestSaveAs
              }), fx)
            }), px),
            replayRecorder: kx((() => {
              var px, gx;
              return null !== (px = null === (gx = xx.runtime()) || void 0 === gx ? void 0 : gx.recorder.current) && void 0 !== px ? px : kg.c.states.replayRecorder.current()
            }), Zx),
            replayVideoExporting: {
              current: Fg.c,
              watch: xx => (0, zx.n)("replayViewer|videoExportChanged", (() => {
                xx((0, Fg.c)())
              }))
            }
          },
          lx = {
            replayUiActionRequested: ax(Ux),
            replayViewerRequested: ax(Px)
          },
          Ix = xx => {
            for (const px of Px) px(xx)
          },
          cx = () => {
            var Zx;
            !0 === (null === (Zx = bx()) || void 0 === Zx ? void 0 : Zx.isOpen) && Promise.all([gx.e(126), gx.e(87)]).then((() => gx(67586))).then((gx => {
              let {
                startWasmReplayVideoExport: Zx
              } = gx;
              return Zx({
                viewer: bx,
                canvas: () => {
                  var px, gx;
                  return null !== (px = null === (gx = xx.canvas) || void 0 === gx ? void 0 : gx.call(xx)) && void 0 !== px ? px : null
                },
                watchViewer: px.add,
                requestViewer: Ix
              })
            }), (xx => {
              console.error("Couldn't load the video export", xx), zg.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((xx => {
              console.error("The video export failed", xx)
            }))
          },
          vx = {
            replayAction(xx) {
              if ((0, Fg.c)()) return;
              const px = bx();
              switch (xx) {
                case "replaySkipBack":
                  wx(-1);
                  break;
                case "replaySkipForward":
                  wx(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== px && void 0 !== px && px.view && px.setSpeed((0, bg.f)(px.view.speed, "replaySpeedUp" === xx ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === px || void 0 === px || px.addKeyframe()
              }
            },
            setReplayPlaying(xx) {
              var px, gx;
              (0, Fg.c)() || (xx ? null === (px = bx()) || void 0 === px || px.play() : null === (gx = bx()) || void 0 === gx || gx.pause())
            },
            seekReplay(xx) {
              var px;
              let {
                Hs: gx,
                ignorePlaybackMark: Zx
              } = xx;
              null === (px = bx()) || void 0 === px || px.seek(gx, null !== Zx && void 0 !== Zx && Zx)
            },
            setReplayCameraMode(xx) {
              var px;
              null === (px = bx()) || void 0 === px || px.setCameraMode(xx)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(xx) {
              var px;
              null === (px = bx()) || void 0 === px || px.setKeyframe(xx)
            },
            moveReplayCameraKeyframe(xx) {
              var px;
              let {
                from: gx,
                to: Zx
              } = xx;
              null === (px = bx()) || void 0 === px || px.moveKeyframe(gx, Zx)
            },
            deleteReplayCameraKeyframes(xx) {
              var px;
              let {
                start: gx,
                end: Zx
              } = xx;
              null === (px = bx()) || void 0 === px || px.deleteKeyframes(gx, Zx)
            },
            setReplayPlaybackMark(xx) {
              var px;
              null === (px = bx()) || void 0 === px || px.setMark(xx)
            },
            cropReplay(xx) {
              var px, gx;
              let {
                start: Zx,
                end: Px
              } = xx;
              return !(0, Fg.c)() && (null !== (px = null === (gx = bx()) || void 0 === gx ? void 0 : gx.crop(Zx, Px)) && void 0 !== px && px)
            },
            holdReplayForShaderPackFailure(xx) {
              const px = bx();
              px && (px.holdForShaderPackFailure(), function(xx) {
                Promise.resolve().then((() => gx(4873))).then((px => {
                  let {
                    shaderPackPage: gx
                  } = px;
                  gx.block(xx)
                })).catch((xx => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", xx)
                }))
              }(xx))
            },
            exportReplayVideo() {
              cx()
            },
            toggleRecording() {
              var px;
              null === (px = xx.runtime()) || void 0 === px || px.recorder.toggleRecording()
            },
            saveClip() {
              var px;
              null === (px = xx.runtime()) || void 0 === px || px.recorder.saveClip()
            },
            setRecorderPrefs(px) {
              var gx;
              let {
                clipping: Zx,
                clipSeconds: Px
              } = px;
              null === (gx = xx.runtime()) || void 0 === gx || gx.recorder.setPrefs(Zx, Px)
            },
            setReplayViewerOpen(px) {
              var gx;
              (0, Ip.g)(px) && (null === (gx = xx.runtime()) || void 0 === gx || gx.recorder.viewerShown(px))
            },
            recordFlyingMiddleText(px) {
              var gx;
              let {
                content: Zx,
                RZ: Px,
                angle: Ux,
                AZ: bx
              } = px;
              null === (gx = xx.runtime()) || void 0 === gx || gx.recorder.recordFlyingText(JSON.stringify(Zx), Px, Ux, bx)
            },
            dragReplayCamera(px) {
              var gx;
              let {
                dx: Zx,
                dy: Px
              } = px;
              null === (gx = xx.freecam()) || void 0 === gx || gx.drag(Zx, Px)
            },
            moveReplayFreecam(px) {
              var gx;
              null === (gx = xx.freecam()) || void 0 === gx || gx.move(px)
            },
            holdReplayFreecamVertical(px) {
              var gx;
              let {
                action: Zx,
                vk: Px
              } = px;
              null === (gx = xx.freecam()) || void 0 === gx || gx.holdVertical(Zx, Px)
            }
          },
          dx = xx => {
            var px;
            const gx = bx(),
              Zx = null !== (px = null === gx || void 0 === gx ? void 0 : gx.view) && void 0 !== px ? px : null;
            sg.has(xx) ? (xx => {
              for (const px of Ux) px(xx)
            })(xx) : ag.has(xx) ? vx.replayAction(xx) : "replayPlayPause" === xx ? gx && Zx && Zx.state !== sx.nd.None && vx.setReplayPlaying(Zx.state !== sx.nd.Playing) : "replayChangeCameraMode" === xx ? null === gx || void 0 === gx || gx.cycleCameraMode() : "replayExit" === xx ? !0 === (null === gx || void 0 === gx ? void 0 : gx.inPlayback) && (0, Jp.k)((0, fg.e)()) : "replayExportVideo" === xx && cx()
          };
        let Yx = !1;
        return {
          states: Nx,
          events: lx,
          commands: vx,
          lookups: {
            replayCamera() {
              var px, gx, Zx;
              return !0 !== (null === (px = bx()) || void 0 === px ? void 0 : px.isOpen) ? null : null !== (gx = null === (Zx = xx.cameraView) || void 0 === Zx ? void 0 : Zx.call(xx)) && void 0 !== gx ? gx : null
            },
            leaveGameReloadsPage() {
              var xx;
              return !0 === (null === (xx = bx()) || void 0 === xx ? void 0 : xx.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var xx;
              const gx = !0 === (null === (xx = bx()) || void 0 === xx ? void 0 : xx.inPlayback);
              gx !== Yx && (Yx = gx, zx.m.Ak("connectedGameChanged")), px.fire()
            },
            recorderChanged: Zx.fire,
            keyDown: xx => {
              var px;
              switch (xx) {
                case "recordGame":
                  return void vx.toggleRecording();
                case "recordClip":
                  return void((0, Ip.d)() || vx.saveClip())
              }(0, Fg.c)() || ("replayViewerOpen" !== xx ? xx.startsWith("replay") && ((0, Ip.d)() || !0 === (null === (px = bx()) || void 0 === px ? void 0 : px.inPlayback)) && dx(xx) : Ix("toggle"))
            }
          }
        }
      }({
        runtime: Px.k,
        cameraView: () => {
          var xx;
          const px = null === (xx = (0, bx.f)()) || void 0 === xx ? void 0 : xx.renderFrame;
          if (!px) return null;
          const [gx, Zx, Px] = px.cameraPosition, [Ux, Fx, fx] = px.cameraDirection;
          return {
            position: [gx, Zx, Px],
            direction: [Ux, Fx, fx]
          }
        },
        canvas: () => {
          var xx, px, gx;
          return null !== (xx = null === (px = (gx = (0, Ux.L)()).canvas) || void 0 === px ? void 0 : px.call(gx)) && void 0 !== xx ? xx : null
        },
        freecam: Px.j
      }),
      mZ = {
        states: {
          ...zp,
          ...wp.j,
          ...rZ.states,
          ...Ig,
          ...Vx
        },
        events: {
          ...kp,
          ...Ix,
          ...wp.f,
          ...Tx.b,
          ...Xg.h,
          ...rZ.events,
          ...cg,
          ...Lx.i
        },
        commands: {
          ...ox,
          ...sp,
          ...cx,
          ...wp.d,
          ...Ap,
          ...eg,
          ...Lx.e,
          ...Wp,
          ...rZ.commands,
          ...Lg,
          ...Mx,
          ...tg,
          ...Np
        },
        queries: {
          ...wp.g,
          ...iZ
        },
        lookups: {
          ...ap,
          ...Jx,
          ...Xg.j,
          ...rZ.lookups,
          ...nx,
          ...Ug,
          ...Wg,
          ...Gx
        }
      };

    function EZ() {
      (0, Fx.f)(lx.s), (0, Px.m)(rZ.feed), (0, Tx.d)(), xg || (xg = !0, (0, lx.o)(ex.k, (xx => {
        const px = (0, yx.e)(ex.k, xx);
        "string" === typeof px && Promise.resolve().then((() => gx(5693))).then((xx => {
          let {
            onCosmeticPackGranted: gx
          } = xx;
          gx(px)
        }))
      })), (0, lx.o)(ex.db, (xx => {
        const px = (0, yx.e)(ex.db, xx);
        "number" === typeof px && zx.m.Ak("serverUpdating", Date.now() + px, !0)
      })), (0, lx.o)(ex.F, (xx => {
        const px = (0, yx.e)(ex.F, xx);
        if ((0, yx.d)(px)) {
          const {
            WU: xx,
            tU: gx
          } = px;
          (0, jp.d)({
            WU: "string" === typeof xx ? xx : null,
            tU: "string" === typeof gx ? gx : null
          })
        }
      })), (0, lx.o)(kx.dc.NewUiRequest, (xx => {
        const px = (0, yx.i)(xx);
        (0, yx.d)(px) && "number" === typeof px.id && (0, yx.d)(px.clientParameters) && (0, Rp.g)(px.id, px.clientParameters)
      })), (0, lx.o)(ex.Z, (xx => {
        const px = (0, yx.e)(ex.Z, xx);
        "number" === typeof px && (0, Rp.i)(px)
      })), (0, lx.k)(Rp.c), (0, lx.o)(kx.dc.UiRequestPopup, (xx => {
        const px = (0, yx.i)(xx);
        if ((0, yx.d)(px) && "number" === typeof px.id && ("string" === typeof px.text || (0, yx.d)(px.text) && "string" === typeof px.text.translationKey)) {
          const xx = px.id;
          (0, Rp.j)(xx, px.text, !0 === px.destructive, (px => {
            Ap.answerUiRequest({
              id: xx,
              Ik: px
            })
          }))
        }
      })), (0, lx.o)(kx.dc.TopRightHelper, (xx => {
        const px = (0, yx.i)(xx);
        void 0 !== px && zx.m.Ak("TopRightHelper", px, !0)
      })), (0, lx.o)(kx.dc.TaskProgress, (xx => {
        const px = (0, yx.i)(xx);
        (0, yx.d)(px) && "string" === typeof px.taskId && "number" === typeof px.progress && (0, Ep.c)({
          taskId: px.taskId,
          progress: px.progress
        })
      }))), Tg || (Tg = !0, (0, lx.o)(ex.q, (xx => {
        const px = (0, yx.e)(ex.q, xx);
        (0, yx.d)(px) && zx.m.Ak("showShopFromServer", {
          toggle: px.GU,
          SU: px.SU
        }, !0)
      })), (0, lx.o)(kx.dc.OverShopInfo, (xx => {
        const px = (0, yx.i)(xx);
        (0, yx.d)(px) && zx.m.Ak("overShopInfo", px.info, !0)
      })), (0, lx.o)(kx.dc.ShowShopTutorial, (() => {
        zx.m.Ak("showShopTutorial", null, !0)
      }))), hg || (hg = !0, (0, lx.h)((() => {
        var xx;
        (0, vg.resetLeaveEvents)(), null === (xx = ng) || void 0 === xx || xx(), ng = (0, lx.d)() ? (0, Yg.onVisitSessionGameServerConnected)(lx.d) : null, (0, lx.d)() || zx.m.vY()
      })), (0, lx.o)(kx.dc.SetCookie, (xx => {
        const px = (0, yx.i)(xx),
          gx = (0, Jp.c)().gameNameWithVariation;
        (0, yx.d)(px) && "string" === typeof px.key && null !== gx && (0, dg.setCookie)(gx, px.key, px.value)
      })), (0, lx.o)(kx.dc.LeaveValues, (xx => {
        const px = (0, yx.i)(xx);
        if ((0, yx.d)(px) && "string" === typeof px.leaveEventType) {
          const {
            leaveEventType: xx,
            category: gx,
            subCategory: Zx,
            value: Px
          } = px;
          (0, vg.updateLeaveValue)({
            leaveEventType: xx,
            category: gx,
            subCategory: Zx,
            value: Px
          })
        }
      })), (0, lx.o)(kx.dc.CustomAnalyticsEvent, (xx => {
        const px = (0, yx.i)(xx);
        if ((0, yx.d)(px) && "string" === typeof px.cat1) {
          const {
            cat1: xx,
            cat2: gx,
            cat3: Zx,
            value: Px
          } = px;
          (0, vg.logCustomAnalyticsEvent)({
            cat1: xx,
            cat2: gx,
            cat3: Zx,
            value: Px
          })
        }
      })), (0, lx.o)(kx.dc.ProgressionEvent, (xx => {
        const px = (0, yx.i)(xx);
        if ((0, yx.d)(px)) {
          const {
            type: xx,
            location1: gx,
            location2: Zx,
            location3: Px,
            score: Ux
          } = px;
          (0, vg.logProgressionEvent)({
            type: xx,
            location1: gx,
            location2: Zx,
            location3: Px,
            score: Ux
          })
        }
      })), (0, lx.o)(kx.dc.ResourceEvent, (xx => {
        const px = (0, yx.i)(xx);
        if ((0, yx.d)(px)) {
          const {
            type: xx,
            resourceType: gx,
            amount: Zx,
            category: Px,
            itemName: Ux
          } = px;
          (0, vg.logResourceEvent)({
            type: xx,
            resourceType: gx,
            amount: Zx,
            category: Px,
            itemName: Ux
          })
        }
      })), (0, lx.o)(kx.dc.LeaderboardResponse, (xx => {
        const px = (0, yx.i)(xx);
        if ((0, yx.d)(px)) {
          const {
            category: xx,
            timeframe: gx,
            data: Zx
          } = px;
          zx.m.Ak("leaderboardResponse", {
            category: xx,
            timeframe: gx,
            data: Zx
          })
        }
      })), (0, lx.o)(ex.x, (xx => {
        const px = (0, yx.e)(ex.x, xx);
        "string" === typeof px && (0, qg.e)(xx.conn, px)
      })), (0, lx.o)(ex.A, (xx => {
        const px = (0, yx.e)(ex.A, xx);
        "string" === typeof px && console.error(`[logErrorToConsole]: ${px}`)
      }))), Kx(), (0, Xg.e)(), Kp || (Kp = !0, (0, lx.o)(ex.g, (xx => {
        const px = (0, yx.e)(ex.g, xx);
        void 0 !== px && (0, Qp.o)(px)
      }))), mp(), Hp(), ix || (ix = !0, (0, Ux.x)(rx)), Zx.gameBridge.attach(mZ), MZ()
    }
  },
  39418: (xx, px, gx) => {
    gx.d(px, {
      e: () => bx,
      g: () => Fx
    });
    var Zx = gx(39427);
    let Px = null,
      Ux = null;

    function bx() {
      return Px ??= gx.e(82).then((() => gx(45283))).catch((xx => {
        throw Px = null, xx
      })), Px
    }

    function Fx() {
      return Ux ??= Promise.all([bx(), (0, Zx.d)()]).then((xx => {
        let [px] = xx;
        return px
      }), (xx => {
        throw Ux = null, xx
      })), Ux
    }
  },
  39271: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px
    });
    const Zx = {
      wait: function(xx) {
        return new Promise((px => {
          setTimeout(px, xx)
        }))
      },
      stallMs: 2e4
    };
    class Px {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zx;
        this.url = xx, this.options = px, this.timing = gx, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = xx
      }
      ready() {
        if (null === this.fetched) {
          const xx = new AbortController;
          this.fetchAbort = xx, this.fetched = this.fetchWithRetries(xx.signal).then((px => (this.fetchAbort === xx && (this.fetchAbort = null), px)))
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
        for (let px = 0;; px++) {
          const gx = new URL(this.url);
          if (px > 0 && gx.searchParams.set("cache-bust", `${Date.now()}-${px}`), await this.fetchWhole(gx, xx)) return this.scriptUrl = gx, !0;
          if (px >= 3 || xx.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** px), xx.aborted) return !1
        }
      }
      async fetchWhole(xx, px) {
        const gx = new AbortController;
        let Zx;
        const Px = () => {
            clearTimeout(Zx), Zx = setTimeout((() => {
              gx.abort()
            }), this.timing.stallMs)
          },
          Ux = () => {
            gx.abort()
          };
        px.addEventListener("abort", Ux, {
          once: !0
        }), Px();
        try {
          var bx;
          const px = await fetch(xx, {
            signal: gx.signal
          });
          if (!px.ok) return !1;
          const Zx = null === (bx = px.body) || void 0 === bx ? void 0 : bx.getReader();
          if (!Zx) return !1;
          for (;;) {
            const {
              done: xx
            } = await Zx.read();
            if (xx) return !0;
            Px()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Zx), px.removeEventListener("abort", Ux)
        }
      }
    }
  },
  40633: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx
    });
    const Zx = {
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
  36962: (xx, px, gx) => {
    gx.d(px, {
      e: () => Zx,
      f: () => Px
    });
    const Zx = "bedwarsQuickBuy",
      Px = ["damage", "protection", "generator"]
  },
  42776: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx,
      d: () => Px
    });
    const Zx = ["description", "label"];

    function Px(xx) {
      const px = xx.type;
      return {
        type: px,
        params: xx[px]
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);