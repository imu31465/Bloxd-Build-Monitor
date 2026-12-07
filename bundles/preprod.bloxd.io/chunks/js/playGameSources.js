export const id = 60;
export const ids = [60];
export const modules = {
  43534: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => fb,
      e: () => Hb,
      f: () => Vb
    });
    const Yb = 6e3;

    function Vb(bb, Lb) {
      return [Math.floor(bb[0] / Lb) * Lb, Math.floor(bb[1] / Lb) * Lb, Math.floor(bb[2] / Lb) * Lb]
    }

    function Hb(bb) {
      const Lb = (null !== bb && void 0 !== bb ? bb : "").match(/-?\d+(?:\.\d+)?/g);
      return Lb && Lb.length >= 3 ? [Number(Lb[0]), Number(Lb[1]), Number(Lb[2])] : null
    }

    function Sb(bb, Lb) {
      return bb === Lb ? String(bb) : `${bb}-${Lb}`
    }

    function rb(bb, Lb, Qb, Yb) {
      const Vb = [];
      let Hb = new Map;
      for (let Sb = bb[2]; Sb < bb[2] + Lb; Sb++) {
        const rb = new Map;
        let fb = bb[0];
        for (; fb < bb[0] + Lb;) {
          const Vb = Yb(fb, Qb, Sb);
          let mb = fb;
          for (; mb + 1 < bb[0] + Lb && Yb(mb + 1, Qb, Sb) === Vb;) mb++;
          if (null !== Vb) {
            const bb = `${fb} ${mb} ${Vb}`,
              Lb = Hb.get(bb);
            Lb ? (Lb.z1 = Sb, Hb.delete(bb), rb.set(bb, Lb)) : rb.set(bb, {
              x0: fb,
              x1: mb,
              z0: Sb,
              z1: Sb,
              name: Vb
            })
          }
          fb = mb + 1
        }
        Vb.push(...Hb.values()), Hb = rb
      }
      return Vb.push(...Hb.values()), Vb.sort(((bb, Lb) => bb.z0 - Lb.z0 || bb.x0 - Lb.x0)).map((bb => `x${Sb(bb.x0,bb.x1)} z${Sb(bb.z0,bb.z1)} ${bb.name}`))
    }

    function fb(bb, Lb, Qb, Vb) {
      let Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Yb;
      const fb = [bb[0] + Lb - 1, bb[1] + Lb - 1, bb[2] + Lb - 1],
        mb = null !== Vb && Vb.every(((Lb, Qb) => Math.floor(Lb) >= bb[Qb] && Math.floor(Lb) <= fb[Qb])),
        Ab = [`The chunk from ${bb.join(" ")} to ${fb.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== Vb && Ab.push(`The player's feet are at ${Vb.map(Math.floor).join(" ")}, ${mb?"in this chunk":"outside this chunk"}.`);
      const Fb = [];
      for (let Yb = bb[1]; Yb <= fb[1]; Yb++) {
        const Vb = rb(bb, Lb, Yb, Qb).join("; "),
          Hb = Fb[Fb.length - 1];
        (null === Hb || void 0 === Hb ? void 0 : Hb.boxes) === Vb ? Hb.to = Yb : Fb.push({
          from: Yb,
          to: Yb,
          boxes: Vb
        })
      }
      const wb = Fb.filter((bb => "" !== bb.boxes));
      0 === wb.length && Ab.push("It is all air.");
      let Xb = Ab.join("\n").length;
      for (const Yb of wb) {
        const bb = `y${Sb(Yb.from,Yb.to)}: ${Yb.boxes}`;
        if (Xb += bb.length + 1, Xb > Hb) {
          Ab.push(`Cut short: the layers from y${Yb.from} up aren't shown, as there are too many blocks.`);
          break
        }
        Ab.push(bb)
      }
      return Ab.join("\n")
    }
  },
  10996: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Vb
    });
    var Yb = Qb(23);

    function Vb() {
      return !Yb.c.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  40468: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb,
      f: () => Hb,
      i: () => Vb
    });
    const Yb = [.25, .5, 1, 2, 4, 8, 16];

    function Vb(bb, Lb) {
      const Qb = Yb;
      let Vb = Qb.indexOf(bb);
      return -1 === Vb && (Vb = Qb.findIndex((Lb => Lb >= bb)), -1 === Vb && (Vb = Qb.length - 1)), "up" === Lb ? Qb[Math.min(Vb + 1, Qb.length - 1)] : Qb[Math.max(Vb - 1, 0)]
    }

    function Hb(bb) {
      return bb <= Yb[0]
    }

    function Sb(bb) {
      return bb >= Yb[Yb.length - 1]
    }
  },
  42765: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      i: () => Sb
    });
    var Yb = Qb(30);
    let Vb = !1;

    function Hb() {
      return Vb
    }

    function Sb(bb) {
      Vb !== bb && (Vb = bb, Yb.i.YF("replayViewer|videoExportChanged"))
    }
  },
  39945: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      g: () => Sb,
      j: () => rb
    });
    let Yb = !1;
    const Vb = [];

    function Hb() {
      return Yb
    }

    function Sb(bb) {
      if (Yb === bb) return !1;
      Yb = bb;
      for (const Lb of Vb) Lb();
      return !0
    }

    function rb(bb) {
      Vb.push(bb)
    }
  },
  42710: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb
    });
    var Yb = Qb(30),
      Vb = Qb(2454);

    function Hb(bb) {
      let {
        taskId: Lb,
        progress: Qb
      } = bb;
      const Yb = Vb.b.get("_tasks");
      null !== Yb && void 0 !== Yb && Yb[Lb] && Vb.b.apply({
        _tasks: {
          ...Yb,
          [Lb]: {
            ...Yb[Lb],
            progress: Qb
          }
        }
      })
    }
    Yb.i.subscribe("clientTaskProgress", (bb => {
      Hb(bb)
    }))
  },
  10920: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => rb,
      e: () => Hb,
      h: () => Sb,
      l: () => fb
    });
    var Yb = Qb(2454);

    function Vb() {
      var bb, Lb;
      return null !== (bb = null === (Lb = Yb.b.get("_spectatorHud")) || void 0 === Lb ? void 0 : Lb.watchingId) && void 0 !== bb ? bb : null
    }

    function Hb() {
      return null !== Vb()
    }

    function Sb(bb) {
      return function() {
        Hb() || bb(...arguments)
      }
    }

    function rb(bb, Lb) {
      if (null === bb || void 0 === bb) return !1;
      const Qb = Vb();
      return null === Qb ? Lb(bb) : `${bb}` === `${Qb}`
    }

    function fb(bb) {
      let Lb = Vb();
      return Yb.b.subscribe("_spectatorHud", (() => {
        const Qb = Vb();
        Qb !== Lb && (Lb = Qb, bb(Qb))
      }))
    }
  },
  43505: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Tb,
      g: () => ib,
      i: () => Fb,
      m: () => Xb,
      o: () => Gb,
      q: () => Ab,
      t: () => fb,
      x: () => wb,
      B: () => ab
    });
    var Yb = Qb(3830),
      Vb = Qb(2454);

    function Hb(bb) {
      return (0, Yb.f)(Vb.b.get("_spectatorHud"), bb, Vb.b.get(bb))
    }
    var Sb = Qb(30),
      rb = Qb(2464);
    const fb = (0, rb.o)((function() {
        var bb, Lb, Qb, Yb;
        return {
          health: null !== (bb = Hb("_health")) && void 0 !== bb ? bb : null,
          maxHealth: null !== (Lb = Hb("_totalMaxHealth")) && void 0 !== Lb ? Lb : null,
          shield: null !== (Qb = Hb("_shield")) && void 0 !== Qb ? Qb : null,
          maxShield: null !== (Yb = Hb("maxShield")) && void 0 !== Yb ? Yb : null
        }
      }), [], (0, rb.l)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      mb = [{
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

    function Ab(bb, Lb) {
      return mb[(bb ? 2 : 0) + (Lb ? 1 : 0)]
    }
    const Fb = (0, rb.o)((function() {
      var bb;
      return null !== (bb = Hb("_aura")) && void 0 !== bb ? bb : null
    }), [], (0, rb.l)("_aura", "_spectatorHud"));

    function wb(bb) {
      return {
        watch: Lb => (0, Sb.j)("shotPlayer", (Qb => {
          let {
            playerId: Yb,
            damage: Vb,
            wasCrit: Hb,
            distance: Sb
          } = Qb;
          bb(Yb) && Lb({
            damage: Vb,
            wasCrit: Hb,
            distance: Sb
          })
        }))
      }
    }

    function Xb(bb) {
      return (0, rb.c)("chat", (Lb => {
        let {
          serverChatMsgId: Qb,
          worldCodeLineId: Yb,
          content: Vb,
          chatterEId: Hb,
          chatterObjectsToReplay: Sb
        } = Lb;
        return {
          serverChatMsgId: null !== Qb && void 0 !== Qb ? Qb : null,
          worldCodeLineId: null !== Yb && void 0 !== Yb ? Yb : null,
          content: Vb,
          author: Hb ? bb(Hb) : null,
          hiddenFromReplay: !0 === Sb
        }
      }))
    }
    const Gb = (0, rb.c)("chatRemoved");
    class Tb {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Qb = this.shown;
        return bb !== this.needed && (this.needed = bb, this.neededSince = Lb, null === bb && (this.shown = null)), this.shown !== this.needed && Lb - this.neededSince > 200 && (this.shown = this.needed), this.shown !== Qb
      }
    }

    function kb(bb) {
      return [{
        translationKey: `touchKeys:${bb}`
      }]
    }
    const ib = {
      open: kb("open"),
      close: kb("close"),
      milk: kb("milk"),
      shear: kb("shear"),
      tame: kb("tame"),
      feed: kb("feed"),
      ride: kb("ride")
    };

    function ab(bb) {
      return [{
        translationKey: "touchKeys:tameWith"
      }, " ", {
        icon: bb
      }]
    }
  },
  39327: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb,
      e: () => Sb
    });
    var Yb = Qb(5363);
    let Vb = null,
      Hb = null;

    function Sb() {
      return Hb ??= Qb.e(270).then((() => Qb(39142))).then((bb => {
        let {
          ITEM_SPRITES: Lb,
          ITEM_SPRITES_WITHOUT_FILE: Qb,
          ITEM_FILES_WITHOUT_SPRITE: Hb
        } = bb;
        Vb = function(bb, Lb, Qb) {
          const Vb = new Set,
            Hb = (0, Yb.u)(Lb);
          let Sb = 0;
          for (const [Yb, rb] of bb.entries()) Yb === Hb[Sb] ? Sb++ : Vb.add(rb);
          if ("" !== Qb)
            for (const rb of Qb.split(Yb.o)) Vb.add(rb);
          return Vb
        }(Lb.split(Yb.o), Qb, Hb)
      }), (bb => {
        throw Hb = null, bb
      })), Hb
    }

    function rb(bb) {
      var Lb, Qb;
      return null !== (Lb = null === (Qb = Vb) || void 0 === Qb ? void 0 : Qb.has(bb)) && void 0 !== Lb && Lb
    }
  },
  43527: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb,
      g: () => Hb,
      k: () => Vb
    });
    const Yb = 128;

    function Vb(bb, Lb, Qb, Yb) {
      const Vb = 2 * Lb - 1,
        Hb = 1 - 2 * Qb,
        Sb = bb(0) - Vb * bb(3),
        rb = bb(4) - Vb * bb(7),
        fb = bb(8) - Vb * bb(11),
        mb = bb(1) - Hb * bb(3),
        Ab = bb(5) - Hb * bb(7),
        Fb = bb(9) - Hb * bb(11);
      Yb[0] = rb * Fb - fb * Ab, Yb[1] = fb * mb - Sb * Fb, Yb[2] = Sb * Ab - rb * mb;
      const wb = Yb[0] * bb(3) + Yb[1] * bb(7) + Yb[2] * bb(11) < 0 ? -1 : 1,
        Xb = Math.hypot(Yb[0], Yb[1], Yb[2]) * wb;
      return Yb[0] /= Xb, Yb[1] /= Xb, Yb[2] /= Xb, Yb
    }

    function Hb(bb, Lb, Qb, Yb, Vb, Hb) {
      const Sb = [Math.floor(Lb[0]), Math.floor(Lb[1]), Math.floor(Lb[2])],
        rb = [0, 0, 0],
        fb = [1 / 0, 1 / 0, 1 / 0],
        mb = [1 / 0, 1 / 0, 1 / 0];
      for (let wb = 0; wb < 3; wb++) rb[wb] = Math.sign(Qb[wb]), 0 !== rb[wb] && (mb[wb] = Math.abs(1 / Qb[wb]), fb[wb] = (Sb[wb] + (rb[wb] > 0 ? 1 : 0) - Lb[wb]) / Qb[wb]);
      let Ab = 0,
        Fb = Math.abs(Qb[0]) > Math.abs(Qb[1]) ? 0 : 1;
      for (Math.abs(Qb[2]) > Math.abs(Qb[Fb]) && (Fb = 2); Ab <= Yb;) {
        if (bb(Sb[0], Sb[1], Sb[2])) return Vb[0] = Sb[0], Vb[1] = Sb[1], Vb[2] = Sb[2], Hb[0] = 0, Hb[1] = 0, Hb[2] = 0, Hb[Fb] = -rb[Fb], !0;
        Fb = fb[0] < fb[1] ? 0 : 1, fb[2] < fb[Fb] && (Fb = 2), Ab = fb[Fb], Sb[Fb] += rb[Fb], fb[Fb] += mb[Fb]
      }
      return !1
    }
  },
  36620: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Gb,
      g: () => Xb,
      j: () => Ab,
      k: () => Fb,
      m: () => fb,
      p: () => mb,
      s: () => rb
    });
    var Yb = Qb(4419),
      Vb = Qb(30);
    const Hb = {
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

    function Sb() {
      return (0, Yb.p)("frame")
    }

    function rb(bb, Lb) {
      if (!Sb()) return Lb();
      const Qb = performance.now();
      try {
        return Lb()
      } finally {
        const Lb = performance.now() - Qb;
        Hb[bb] += Lb, Hb.maxMs = Math.max(Hb.maxMs, Lb)
      }
    }

    function fb(bb) {
      Sb() && (bb ? Hb.modelPageDraws++ : Hb.pageDraws++)
    }

    function mb() {
      Sb() && Hb.workerDraws++
    }

    function Ab() {
      Sb() && Hb.workerAskedMs < 0 && (Hb.workerAskedMs = performance.now())
    }

    function Fb() {
      Sb() && Hb.workerStartedMs < 0 && (Hb.workerStartedMs = performance.now())
    }
    let wb = null;

    function Xb() {
      return wb
    }

    function Gb() {
      return {
        ...Hb
      }
    }
    Vb.i.subscribe("gameJoined", (() => {
      Sb() && (Hb.maxMs = 0, wb = {
        atJoin: Gb(),
        joinedMs: performance.now()
      })
    }))
  },
  39845: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Kb,
      f: () => pb,
      j: () => xb,
      k: () => Nb,
      l: () => zb
    });
    var Yb = Qb(967),
      Vb = Qb(111);
    const Hb = new(Qb(39168).e)(new URL(Qb.p + Qb.u(3), Qb.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Sb = Qb(1231),
      rb = Qb(2729),
      fb = Qb(36620);
    const mb = 1e4,
      Ab = 3e4;
    let Fb = null,
      wb = null,
      Xb = null,
      Gb = !1,
      Tb = 0;
    const kb = new Map;
    let ib = null;
    const ab = new Map,
      lb = new Map;

    function Nb(bb) {
      const Lb = new Promise(((Lb, Qb) => {
        const Yb = new Image;
        Yb.crossOrigin = "anonymous", Yb.fetchPriority = "high", Yb.onload = () => {
          Lb(Yb)
        }, Yb.onerror = () => {
          Qb(new Error(`A block icon's texture did not load: ${bb.slice(0,100)}`))
        }, Yb.src = bb
      }));
      return (0, rb.e)(Lb)
    }

    function sb(bb) {
      var Lb, Qb;
      Gb || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${bb}`), Gb = !0, null === (Lb = Fb) || void 0 === Lb || Lb.terminate(), Fb = null, wb = null, ab.clear(), lb.clear();
      for (const Yb of kb.values()) Yb(null);
      kb.clear(), null === (Qb = ib) || void 0 === Qb || Qb()
    }

    function xb() {
      return null !== wb
    }

    function zb() {
      return (0, fb.j)(), Xb ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === Yb.c.ios_icon_worker_v1 && (0, Vb.isWebKit)()) return;
        try {
          Fb = await async function() {
            return await Hb.ready(), Hb.start()
          }()
        } catch (rb) {
          return void sb(`did not start (${String(rb)})`)
        }
        let bb = () => {};
        const Lb = new Promise((Lb => {
          bb = Lb
        }));
        Fb.onmessage = Lb => {
          let {
            data: Qb
          } = Lb;
          if ("started" === Qb.type) wb = Fb, (0, fb.k)(), bb();
          else if ("failed" === Qb.type) sb(`failed a draw (${Qb.message})`);
          else {
            var Yb;
            const bb = kb.get(Qb.id);
            bb && ((0, fb.p)(), bb(Qb.url), kb.delete(Qb.id)), null === (Yb = ib) || void 0 === Yb || Yb()
          }
        }, Fb.onerror = Lb => {
          Lb.preventDefault(), sb(`stopped (${Lb.message||"its script did not load or run"})`), bb()
        };
        const Qb = `did not start in ${Ab/1e3} s`;
        await (0, Sb.m)(Lb, Ab, Qb).catch((() => {
          sb(Qb)
        }))
      }(), Xb
    }

    function Pb() {
      if (null !== ib || 0 === kb.size) return;
      const bb = new Promise((bb => {
          ib = bb
        })),
        Lb = `did not answer in ${mb/1e3} s`;
      (0, Sb.m)(bb, mb, Lb).then((() => {
        ib = null, Pb()
      }), (() => {
        ib = null, sb(Lb)
      }))
    }

    function gb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      bb.postMessage(Lb, Qb)
    }

    function Jb(bb, Lb, Qb, Yb) {
      let Vb = Lb.get(Qb);
      return void 0 === Vb && (Vb = Yb().then((async Lb => {
        let {
          image: Qb,
          request: Yb
        } = Lb;
        try {
          const Lb = await createImageBitmap(Qb);
          gb(bb, Yb(Lb), [Lb])
        } catch (Vb) {
          sb(`could not take an image (${String(Vb)})`)
        }
      })), Vb.catch((() => {
        Lb.get(Qb) === Vb && Lb.delete(Qb)
      })), Lb.set(Qb, Vb)), Vb
    }
    async function eb(bb, Lb) {
      zb();
      const Qb = wb;
      if (null === Qb) return null;
      if (await bb(Qb), wb !== Qb) return null;
      const Yb = ++Tb;
      return new Promise((bb => {
        kb.set(Yb, bb), gb(Qb, Lb(Yb)), Pb()
      }))
    }

    function Kb(bb, Lb, Qb) {
      return eb((Lb => Promise.all([bb.top, bb.left, bb.right].map((bb => function(bb, Lb) {
        return Jb(bb, ab, Lb, (async () => ({
          image: await Nb(Lb),
          request: bb => ({
            type: "texture",
            url: Lb,
            bitmap: bb
          })
        })))
      }(Lb, bb))))), (Yb => ({
        type: "draw",
        id: Yb,
        ...bb,
        size: Lb,
        outlineWidth: Qb
      })))
    }

    function pb(bb, Lb, Qb, Yb) {
      return eb((Qb => function(bb, Lb, Qb) {
        return Jb(bb, lb, Lb, (async () => {
          const {
            texture: bb,
            ...Yb
          } = await Qb();
          return {
            image: await Nb(bb),
            request: bb => ({
              type: "model",
              name: Lb,
              bitmap: bb,
              geometry: Yb
            })
          }
        }))
      }(Qb, bb, Lb)), (Lb => ({
        type: "drawModel",
        id: Lb,
        name: bb,
        size: Qb,
        outlineWidth: Yb
      })))
    }
  },
  43498: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb
    });
    var Yb = Qb(2364);

    function Vb(bb, Lb, Qb) {
      return (0, Yb.l)(bb, Lb) < Qb
    }
  },
  41959: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb,
      f: () => Vb
    });
    const Yb = 100;
    class Vb {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = bb
      }
      read(bb, Lb, Qb) {
        const Yb = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          Vb = Math.max(0, this.shown - Math.max(0, bb - Yb) / 1500);
        if (Lb) {
          bb - this.lastBreakingAt > 200 && (this.breakingSince = bb), this.lastBreakingAt = bb;
          const Lb = Math.min(1, Math.max(0, Qb));
          this.shown = bb - this.breakingSince < this.settleMs ? Math.min(Vb, Lb) : Lb
        } else this.shown = Vb;
        return this.lastReadAt = bb, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  10911: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb
    });
    var Yb = Qb(1527);

    function Vb(bb, Lb) {
      var Qb, Vb;
      try {
        const Qb = (0, Yb.c)();
        if ("function" === typeof Qb) {
          const Yb = new Qb(bb, Lb);
          if (Yb.type === bb) return Yb
        }
      } catch {}
      const Hb = document.createEvent("Event");
      return Hb.initEvent(bb, null !== (Qb = null === Lb || void 0 === Lb ? void 0 : Lb.bubbles) && void 0 !== Qb && Qb, null !== (Vb = null === Lb || void 0 === Lb ? void 0 : Lb.cancelable) && void 0 !== Vb && Vb), Hb
    }
  },
  39928: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => wb,
      h: () => Ab,
      j: () => Xb,
      n: () => Fb
    });
    var Yb = Qb(445),
      Vb = Qb(1060),
      Hb = Qb(1074),
      Sb = Qb(40);
    const rb = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      fb = "playSessionGameNameWithVariation",
      mb = "wasMatchmakePlayer";

    function Ab() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m;
      (0, Hb.l)(bb, rb)
    }

    function Fb() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m).setItem(mb, !0)
    }

    function wb() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m;
      return (0, Hb.e)(bb, rb)
    }

    function Xb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sb.m;
      const Qb = (0, Hb.e)(Lb, rb),
        Ab = function(bb) {
          const Lb = bb.getItem(fb);
          return "string" !== typeof Lb ? null : Lb
        }(Lb),
        Fb = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m).getItem(mb)
        }(Lb);
      let wb;
      return wb = null !== Qb && null !== Ab && (0, Hb.h)(Lb, rb) && function(bb, Lb, Qb) {
          const Vb = (0, Yb.dc)(bb),
            Hb = (0, Yb.dc)(Lb),
            Sb = (0, Yb.Zb)(bb),
            rb = (0, Yb.Zb)(Lb);
          return !(Vb !== Hb || !Qb) || Vb === Hb && Sb === rb
        }(Ab, bb, Fb) ? Qb : (0, Vb.d)(), (0, Hb.p)(Lb, rb, wb), Lb.setItem(fb, bb),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m).removeItem(mb)
        }(Lb), wb
    }
  },
  42699: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Ab
    });
    var Yb = Qb(424),
      Vb = Qb(125),
      Hb = Qb(23),
      Sb = Qb(1664),
      rb = Qb(1676),
      fb = Qb(1889),
      mb = Qb(39928);

    function Ab(bb) {
      let {
        pH: Lb,
        oH: Qb
      } = bb;
      const Ab = null !== Lb && void 0 !== Lb ? Lb : (0, rb.e)().gameNameWithVariation;
      (0, Yb.B)(Ab) && ((0, mb.n)(), (0, Sb.db)((() => {
        console.log("Received matchmaking order from game server to game", Lb), (0, Hb.i)("inGameReplay"), (0, fb.navigatePreserveSearch)((0, Vb.b)(Ab, null !== Qb && void 0 !== Qb ? Qb : void 0))
      }), "video_start"))
    }
  },
  42876: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb
    });
    var Yb = Qb(30),
      Vb = Qb(2383);

    function Hb(bb) {
      var Lb, Qb;
      const Hb = (0, Vb.j)(null !== (Lb = null === (Qb = Vb.p.toggleFreeCam) || void 0 === Qb ? void 0 : Qb[0]) && void 0 !== Lb ? Lb : null);
      Yb.i.YF("showBottomMessage", {
        message: `Free Camera ${bb?"Enabled":"Disabled"}${Hb?` - Press ${Hb} to toggle`:""}`,
        timeoutLength: 2e3,
        type: "Warning"
      })
    }
  },
  42692: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Ab,
      f: () => fb,
      h: () => mb,
      l: () => Fb
    });
    var Yb = Qb(2415),
      Vb = Qb(30),
      Hb = Qb(1694),
      Sb = Qb(1529);
    const rb = new Map;

    function fb(bb, Lb) {
      Vb.i.YF("newUiRequest", {
        id: bb,
        clientParameters: Lb
      }, !0)
    }

    function mb(bb) {
      Vb.i.YF("removeUiRequest", bb, !0);
      const Lb = rb.get(bb);
      Lb && (Lb.tearDownNotification(), rb.delete(bb))
    }

    function Ab() {
      Vb.i.YF("clearUiRequests");
      for (const bb of rb.values()) bb.tearDownNotification();
      rb.clear()
    }

    function Fb(bb, Lb, Qb, Vb) {
      const fb = "string" === typeof Lb ? {
          translationKey: Lb
        } : Lb,
        mb = Hb.NotificationProvider.showPromptPopup({
          title: fb.translationKey,
          textOpts: {
            title: (0, Sb.h)(fb.params, Yb.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: Qb,
          unlockPointerKey: "uiRequestPopup"
        });
      rb.set(bb, mb), mb.getResult().then((Lb => {
        rb.delete(bb), "notificationTornDown" !== Lb && Vb(Lb)
      }))
    }
  },
  43529: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Fb,
      g: () => wb
    });
    var Yb = Qb(901),
      Vb = Qb(43534);
    const Hb = 20;

    function Sb(bb) {
      return bb.map(Math.floor).join(" ")
    }

    function rb(bb) {
      return null === bb.amount || 1 === bb.amount ? bb.name : `${bb.amount} ${bb.name}`
    }
    var fb = Qb(43536),
      mb = Qb(2454),
      Ab = Qb(1676);

    function Fb(bb, Lb) {
      if (!bb) return fb.b;
      const Qb = bb.playerFeet();
      if (!Qb) return "The player isn't in the world yet, so no blocks can be seen.";
      const Hb = Yb.f.aF,
        Sb = (0, Vb.f)(null !== Lb && void 0 !== Lb ? Lb : Qb, Hb),
        rb = bb.chunkBlocks(Sb);
      return rb ? (0, Vb.d)(Sb, Hb, ((Lb, Qb, Yb) => {
        const Vb = rb(Lb, Qb, Yb);
        return 0 === Vb ? null : bb.blockName(Vb).split("|")[0]
      }), Qb) : `The chunk from ${Sb.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${Qb.map(Math.floor).join(" ")}.`
    }

    function wb(bb) {
      var Lb, Qb, Yb;
      if (!bb) return fb.d;
      const Vb = bb.playerFeet();
      if (!Vb) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: Fb,
        heldSlot: wb
      } = bb.inventory();
      return function(bb) {
        const Lb = [];
        null !== bb.game && Lb.push(`Game: ${bb.game}.`);
        const Qb = null === bb.health ? "" : `, health ${Math.round(bb.health)}${null===bb.maxHealth?"":` of ${Math.round(bb.maxHealth)}`}`;
        Lb.push(`The player (the creator) stands at ${Sb(bb.position)}${Qb}, ${bb.creative?"in":"not in"} creative mode.`);
        const Yb = bb.slots[bb.heldSlot];
        Lb.push(Yb ? `Holding (slot ${bb.heldSlot}): ${rb(Yb)}.` : `Holding nothing (slot ${bb.heldSlot} is empty).`);
        const Vb = bb.slots.flatMap(((bb, Lb) => bb ? [`slot ${Lb}: ${rb(bb)}`] : []));
        Lb.push(Vb.length > 0 ? `Inventory: ${Vb.join(", ")}.` : "Inventory: empty.");
        const fb = Lb => Math.hypot(Lb.position[0] - bb.position[0], Lb.position[1] - bb.position[1], Lb.position[2] - bb.position[2]),
          mb = [...bb.nearby].sort(((bb, Lb) => fb(bb) - fb(Lb)));
        if (0 === mb.length) Lb.push("No other players or mobs are near enough to see.");
        else {
          Lb.push("Near them, nearest first:");
          for (const bb of mb.slice(0, Hb)) {
            const Qb = "player" === bb.kind ? `player "${bb.name||"?"}"` : bb.name && bb.name !== bb.kind ? `${bb.kind} "${bb.name}"` : bb.kind,
              Yb = Math.round(fb(bb));
            Lb.push(`- ${Qb} at ${Sb(bb.position)}, ${Yb} block${1===Yb?"":"s"} away`)
          }
          mb.length > Hb && Lb.push(`- and ${mb.length-Hb} more further away`)
        }
        return bb.droppedItems > 0 && Lb.push(`${bb.droppedItems} dropped item${1===bb.droppedItems?" is":"s are"} on the ground nearby.`), Lb.join("\n")
      }({
        game: null !== (Lb = (0, Ab.e)().gameNameWithVariation) && void 0 !== Lb ? Lb : null,
        position: Vb,
        health: null !== (Qb = mb.b.get("_health")) && void 0 !== Qb ? Qb : null,
        maxHealth: null !== (Yb = mb.b.get("_totalMaxHealth")) && void 0 !== Yb ? Yb : null,
        creative: !0 === mb.b.get("creative"),
        heldSlot: wb,
        slots: Fb,
        nearby: bb.nearby(),
        droppedItems: bb.droppedItems()
      })
    }
  },
  44977: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      attachPlayGameSources: () => ZY,
      playGameSources: () => UY
    });
    var Yb = Qb(2415),
      Vb = Qb(43668),
      Hb = Qb(6805),
      Sb = Qb(39482),
      rb = Qb(44963),
      fb = Qb(43505),
      mb = Qb(30),
      Ab = Qb(6817),
      Fb = Qb(6814),
      wb = Qb(44803),
      Xb = Qb(44822),
      Gb = Qb(44985),
      Tb = Qb(44813);
    (0, Tb.l)(Ab.$b.Chat, (bb => {
      if (bb.payloadKind !== Fb.lc.Msgpack) return;
      const Lb = function(bb) {
        if (null === bb || "object" !== typeof bb || !("content" in bb)) return null;
        const {
          chatMsgId: Lb,
          worldCodeLineId: Qb,
          content: Yb,
          chatterEId: Vb,
          chatterObjectsToReplay: Hb
        } = bb;
        return {
          serverChatMsgId: null !== Lb && void 0 !== Lb ? Lb : void 0,
          worldCodeLineId: null !== Qb && void 0 !== Qb ? Qb : void 0,
          content: Yb,
          chatterEId: void 0 === Vb || null === Vb ? void 0 : String(Vb),
          chatterObjectsToReplay: Hb
        }
      }((0, wb.b)(bb.payload));
      null !== Lb && mb.i.YF("chat", Lb, !0)
    })), (0, Tb.l)(Ab.$b.ChatRemoved, (bb => {
      if (bb.payloadKind === Fb.lc.Msgpack) {
        const {
          chatMsgId: Lb
        } = (0, wb.b)(bb.payload);
        mb.i.YF("chatRemoved", Lb, !0)
      }
    }));
    const kb = {
        chatReceived: (0, fb.m)((function(bb) {
          var Lb, Qb, Yb;
          return {
            id: bb,
            name: null !== (Lb = Gb.e.getName(bb)) && void 0 !== Lb ? Lb : null,
            local: (0, Xb.f)() === bb,
            profileEffect: null !== (Qb = null === (Yb = (0, Gb.i)(bb)) || void 0 === Yb ? void 0 : Yb.profileEffect) && void 0 !== Qb ? Qb : null
          }
        })),
        chatRemoved: fb.o
      },
      ib = {
        sendChatMessage(bb) {
          var Lb, Qb;
          let {
            Nm: Yb,
            channelName: Vb
          } = bb;
          return null !== (Lb = null === (Qb = (0, Sb.e)()) || void 0 === Qb ? void 0 : Qb.clientApi.sendChat(Yb, Vb)) && void 0 !== Lb && Lb
        }
      };
    var ab = Qb(901),
      lb = Qb(2454),
      Nb = Qb(44771),
      sb = Qb(43498);
    const xb = [0, 0, 0],
      zb = {
        codeBlockClickable(bb) {
          var Lb;
          const Qb = (0, Sb.e)();
          if (null === Qb || void 0 === Qb || !Qb.isSessionLive) return !1;
          const Yb = Qb.api;
          if (0 !== (Nb.s.playerFlags(Yb.apiView, 0) & Nb.Kd.Crouching)) return !1;
          const Vb = Yb.queries.directorEntity(Yb.localId) >= Nb.sb.BYTES ? Yb.memoryData(Yb.scratch(), Nb.sb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === Vb) return !1;
          for (let Hb = 0; Hb < 3; Hb++) xb[Hb] = Nb.sb.feet(Vb, 0, Hb);
          return xb[1] += Nb.sb.eyeHeight(Vb, 0), (0, sb.e)(xb, bb, null !== (Lb = lb.b.get("blockReach")) && void 0 !== Lb ? Lb : ab.f.Ti)
        }
      },
      Pb = {
        clickCodeBlock(bb) {
          var Lb;
          null === (Lb = (0, Sb.e)()) || void 0 === Lb || Lb.clickCodeBlock(bb)
        }
      };
    var gb = Qb(44791),
      Jb = Qb(44988),
      eb = Qb(760),
      Kb = Qb(42714),
      pb = Qb(6799),
      Mb = Qb(44797),
      ob = Qb(44786),
      jb = Qb(44801);

    function Ib(bb) {
      if (null === bb) return null;
      const Lb = [];
      for (const Qb of bb) {
        const bb = Object.keys(Qb)[0];
        if ("yb" === bb) {
          const {
            str: bb,
            style: Yb,
            clickableUrl: Vb
          } = Qb.yb, Hb = Object.keys(bb)[0], Sb = bb[Hb];
          "string" !== Hb && "styledEntityName" !== Hb && "styledTranslatedText" !== Hb || Lb.push({
            str: Sb,
            style: Yb,
            clickableUrl: Vb
          })
        } else Lb.push(Qb[bb])
      }
      return Lb
    }
    const Eb = {
      screenPos(bb) {
        var Lb, Qb;
        return null !== (Lb = null === (Qb = (0, Sb.e)()) || void 0 === Qb ? void 0 : Qb.renderFrame.projectWorldPosToScreenPos(bb)) && void 0 !== Lb ? Lb : {
          x: 0,
          y: 0
        }
      }
    };
    let Ob = !1;

    function Bb() {
      Ob || (Ob = !0, (0, Tb.l)(Ab.$b.ProgressBarUpdate, (bb => {
        const Lb = (0, jb.j)(bb);
        (0, jb.e)(Lb) && mb.i.YF("progressBarUpdate", Lb, !0)
      })), (0, Tb.l)(Mb.x, (bb => {
        const Lb = (0, jb.g)(Mb.x, bb);
        Lb && mb.i.YF("middleScreenBarInitiate", {
          duration: Lb.xV,
          zV: Lb.zV,
          horizBarRemOffset: Lb.PV
        }, !0)
      })), (0, Tb.l)(Ab.$b.RemoveMiddleScreenBar, (() => {
        mb.i.YF("middleScreenBarRemove")
      })), (0, Tb.l)(Mb.bb, (bb => {
        const Lb = (0, jb.g)(Mb.bb, bb);
        if (Lb) {
          var Qb;
          const bb = Lb.jb ? null === (Qb = (0, Sb.e)()) || void 0 === Qb ? void 0 : Qb.renderFrame.projectDirectionToScreenPos(Lb.jb) : void 0;
          mb.i.YF("sendHitmarker", {
            wL: Lb.wL,
            screenPos: bb
          }, !0)
        }
      })), (0, Tb.l)(Mb.gb, (bb => {
        const Lb = (0, jb.g)(Mb.gb, bb);
        if (Lb) {
          const {
            id: bb,
            position: Qb,
            style: Yb,
            cb: Vb,
            Ub: Hb
          } = Lb;
          mb.i.YF("setDirectionArrow", {
            id: bb,
            position: Qb,
            style: Yb,
            text: Ib(Vb),
            Ub: Hb
          }, !0)
        }
      })), (0, Tb.l)(Mb.h, (bb => {
        const Lb = (0, jb.g)(Mb.h, bb);
        Lb && mb.i.YF("clearDirectionArrow", {
          id: Lb.id
        }, !0)
      })), (0, Tb.l)(Mb.q, (bb => {
        const Lb = (0, jb.g)(Mb.q, bb);
        Lb && mb.i.YF("flyingMiddleMessage", {
          content: Ib(Lb.qY),
          uY: Lb.uY,
          cY: Lb.cY
        }, !0)
      })), (0, Tb.l)(Ab.$b.WorldVariation, (bb => {
        const Lb = (0, jb.j)(bb);
        if ("string" === typeof Lb) {
          const bb = Lb === eb.d ? null : {
            message: `Currently loaded as variation: ${Lb}`,
            type: "Warning"
          };
          mb.i.YF("showPermanentBottomMessage", bb, !0)
        }
      })), (0, Tb.l)(Mb.H, (bb => {
        const Lb = (0, jb.g)(Mb.H, bb);
        Lb && function(bb, Lb) {
          const {
            type: Qb,
            params: Yb
          } = (0, Kb.d)(Lb), Vb = {
            ...Yb
          };
          for (const Hb of Kb.b) Vb[Hb] && (Vb[Hb] = Ib(Vb[Hb]));
          pb.b.queueQTE(bb, Qb, Vb).getResult().then((Lb => {
            var Qb;
            "boolean" === typeof Lb && (null === (Qb = (0, Sb.e)()) || void 0 === Qb || Qb.send(ob.e.QteResponse, {
              qteId: bb,
              qteResponse: Lb
            }))
          }))
        }(Lb.id, Lb.dL)
      })), (0, Tb.l)(Mb.X, (bb => {
        const Lb = (0, jb.g)(Mb.X, bb);
        "number" === typeof Lb && pb.b.cancelQTE(Lb)
      })), (0, Tb.f)((() => {
        pb.b.reset()
      })), (0, Tb.h)((() => {
        pb.b.reset()
      })), (0, Tb.l)(Ab.$b.EditItemCraftingRecipes, (bb => {
        const Lb = (0, jb.j)(bb);
        (0, jb.e)(Lb) && mb.i.YF("craftingRecipesEdited", {
          itemName: Lb.craftingRecipeItemName,
          recipesForItem: Lb.recipesForItem
        })
      })), (0, Tb.l)(Mb.V, (bb => {
        const Lb = (0, jb.g)(Mb.V, bb);
        Lb && mb.i.YF("craftingRecipesEdited", {
          itemName: Lb.MV,
          recipesForItem: []
        })
      })))
    }
    var hb = Qb(23);
    const tb = [{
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

    function Cb(bb) {
      return Nb.s.playerFlags(bb.api.apiView, 0)
    }
    const qb = {
        freeCamera: (0, Xb.b)((bb => () => {
          const Lb = bb.isSessionLive && 0 !== (Cb(bb) & Nb.Kd.FreeCamMoves),
            Qb = bb.freeCameraAllowed() && null === hb.c.get("scriptedCameraFacing");
          return tb[(Qb ? 2 : 0) + (Lb ? 1 : 0)]
        }), tb[0], (bb => (0, Hb.s)(bb)))
      },
      ub = {
        setFreeCameraMovesFly: bb => {
          var Lb;
          null === (Lb = (0, Sb.e)()) || void 0 === Lb || Lb.setFreeCameraMovesFly(bb)
        }
      },
      cb = {
        freeCameraPos: () => {
          const bb = (0, Sb.e)();
          return null !== bb && void 0 !== bb && bb.isSessionLive && bb.renderFrame.hasView && 0 !== (Cb(bb) & Nb.Kd.FreeCam) ? bb.renderFrame.cameraPosition : null
        }
      };
    var yb = Qb(42876);
    let Wb = !1,
      Db = !1;

    function Ub() {
      const bb = (0, Sb.e)();
      if (null === bb || void 0 === bb || !bb.isSessionLive) return void(Wb = !1);
      const Lb = 0 !== (Nb.s.playerFlags(bb.api.apiView, 0) & Nb.Kd.FreeCam);
      Lb !== Wb && (Wb = Lb, (0, yb.d)(Lb))
    }
    var Zb = Qb(445),
      nb = Qb(40555),
      vb = Qb(2464);
    var Rb = Qb(41959),
      db = Qb(44996),
      bL = Qb(44816);
    const LL = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let QL = "off";

    function YL(bb) {
      var Lb;
      return null === bb ? null : {
        label: null !== (Lb = (0, db.e)(bb, "interactionPrompt")) && void 0 !== Lb ? Lb : null
      }
    }
    const VL = new Map([
      [Nb.Cc.Open, {
        label: fb.g.open
      }],
      [Nb.Cc.Close, {
        label: fb.g.close
      }],
      [Nb.Cc.Milk, {
        label: fb.g.milk
      }],
      [Nb.Cc.Shear, {
        label: fb.g.shear
      }],
      [Nb.Cc.Tame, {
        label: fb.g.tame
      }],
      [Nb.Cc.Feed, {
        label: fb.g.feed
      }],
      [Nb.Cc.Ride, {
        label: fb.g.ride
      }]
    ]);
    class HL {
      constructor() {
        this.target = LL, this.wA = Nb.md, this.optionName = null, this.pickaxe = new fb.c
      }
      read(bb) {
        var Lb;
        const Qb = Nb.s.targetBlockId(bb.api.apiView, 0);
        Qb !== this.wA && (this.wA = Qb, this.optionName = Qb === Nb.md ? null : `${bb.tables.getMetaInfo(Qb).rootName}CrosshairText`);
        const Yb = null === this.optionName ? null : null !== (Lb = bb.tables.getClientOption(this.optionName)) && void 0 !== Lb ? Lb : null;
        this.pickaxe.update(function(bb, Lb) {
          var Qb, Yb, Vb;
          if (0 === (Nb.s.playerFlags(bb.api.apiView, 0) & Nb.Kd.Breaking) || Lb === Nb.md || 0 === Lb) return null;
          const {
            tables: Hb
          } = bb;
          if (!0 === Hb.getClientOption("creative")) return null;
          const Sb = Hb.nameOfId(Lb),
            rb = null === (Qb = bb.items.zA()) || void 0 === Qb ? void 0 : Qb.name,
            fb = null !== (Yb = Hb.getItemStat(Sb, "harvestLevel")) && void 0 !== Yb ? Yb : 0;
          return (0, Zb.Kc)({
            blockHarvestType: Hb.getDefaultItemStat(Sb, "harvestType"),
            blockHarvestLevel: Hb.getDefaultItemStat(Sb, "harvestLevel"),
            harvestLevel: fb,
            heldToolType: void 0 === rb ? void 0 : Hb.getDefaultItemStat(rb, "harvests"),
            heldToolLevel: void 0 === rb ? void 0 : Hb.getDefaultItemStat(rb, "level")
          }) && null !== (Vb = nb.r[fb]) && void 0 !== Vb ? Vb : null
        }(bb, Qb)), bb.watchPromptPick(QL);
        const Vb = "touch" === QL ? function(bb) {
          var Lb;
          const Qb = bb.interactLabel;
          return Qb === Nb.Cc.Entity ? YL(bb.promptEntity) : Qb === Nb.Cc.TameWith ? {
            label: (0, fb.B)(bb.tables.nameOfId(bb.interactIcon))
          } : null !== (Lb = VL.get(Qb)) && void 0 !== Lb ? Lb : null
        }(bb) : YL(bb.promptEntity);
        return this.target = (0, vb.r)(this.target, {
          interactPrompt: Vb,
          blockText: Yb,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let SL = null;
    const rL = {
        current: () => {
          var bb, Lb;
          return null !== (bb = null === (Lb = SL) || void 0 === Lb ? void 0 : Lb.target) && void 0 !== bb ? bb : LL
        },
        watch: bb => {
          const Lb = new HL;
          SL = Lb;
          const Qb = (0, Xb.j)((Qb => {
            let Yb = Lb.read(Qb);
            bb(Yb);
            const Vb = (0, Hb.w)((() => {
              const Vb = Lb.read(Qb);
              Vb !== Yb && (Yb = Vb, bb(Vb))
            }));
            return () => {
              Vb(), Qb.watchPromptPick("off")
            }
          }));
          return () => {
            Qb(), SL === Lb && (SL = null)
          }
        }
      },
      fL = new Rb.f(Rb.e);
    const mL = {
        health: fb.t,
        aura: fb.i,
        hotbar: bL.b.states.hotbar,
        heldItemAim: bL.b.states.heldItemAim,
        crouching: (0, Xb.b)((bb => function(bb) {
          const Lb = () => 0 !== (Nb.s.playerFlags(bb.apiView, 0) & Nb.Kd.Crouching);
          return {
            current: Lb,
            watch(bb) {
              let Qb = Lb();
              return (0, Hb.s)((() => {
                const Yb = Lb();
                Yb !== Qb && (Qb = Yb, bb(Yb))
              }))
            }
          }
        }(bb.api).current), !1, (bb => (0, Hb.s)(bb))),
        flight: (0, Xb.b)((bb => () => function(bb) {
          const Lb = Nb.s.playerFlags(bb.apiView, 0);
          return (0, fb.q)(0 !== (Lb & Nb.Kd.CanFly), 0 !== (Lb & Nb.Kd.Flying))
        }(bb.api)), (0, fb.q)(!1, !1), (bb => (0, Hb.s)(bb))),
        gliderBoostFuel: (0, Xb.b)((bb => () => Nb.s.gliderBoostFuel(bb.api.apiView, 0)), 0, (bb => (0, Hb.s)(bb))),
        crosshairTarget: rL
      },
      AL = {
        hotbarSlotRequested: bL.b.events.hotbarSlotRequested,
        hotbarScrolled: bL.b.events.hotbarScrolled,
        numberKeyPressed: bL.b.events.numberKeyPressed,
        shotDamageToShow: (0, fb.x)((bb => !0 === (0, db.e)(bb, "showDamageAmounts")))
      },
      FL = {
        selectHotbarSlot: bL.b.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: bb => {
          QL = bb
        }
      },
      wL = {
        momentumFrac: function() {
          var bb, Lb, Qb;
          const Yb = (0, Sb.e)(),
            Vb = null === Yb || void 0 === Yb || null === (bb = Yb.items.zA()) || void 0 === bb || null === (Lb = bb.attributes) || void 0 === Lb || null === (Qb = Lb.customAttributes) || void 0 === Qb ? void 0 : Qb.enchantments;
          if (null === Yb || null === Vb || void 0 === Vb || !Vb.Momentum) return fL.reset(), 0;
          const Hb = Yb.api.apiView,
            rb = 0 !== (Nb.s.playerFlags(Hb, 0) & Nb.Kd.Breaking);
          return fL.read(performance.now(), rb, Nb.s.momentumFrac(Hb, 0))
        }
      };
    var XL = Qb(44780);
    const GL = {
      lobbyManage(bb) {
        var Lb;
        null === (Lb = (0, Sb.e)()) || void 0 === Lb || Lb.send(ob.e.LobbyManage, bb)
      }
    };
    var TL = Qb(773),
      kL = Qb(39945),
      iL = Qb(10996),
      aL = Qb(2025),
      lL = Qb(3789),
      NL = Qb(6824);
    let sL = !1;

    function xL(bb) {
      sL = bb
    }

    function zL() {
      "inGame" !== hb.c.get("gameState") || (0, aL.p)() || mb.i.YF("ctrlCrouchWithoutFullscreen")
    }
    let PL = !1;
    const gL = {
        OpenEmoteWheel: () => {
          xL(!0), PL = !0, queueMicrotask((() => {
            PL && (PL = !1, mb.i.YF("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          mb.i.YF("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, kL.e)() || mb.i.YF("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, kL.e)() || mb.i.YF("XKeyPressed")
        },
        CtrlCrouch: zL,
        "primary-fire": () => {
          mb.i.YF("mouseState", {
            XS: TL.d.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          mb.i.YF("mouseState", {
            XS: TL.d.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          mb.i.YF("mouseState", {
            XS: TL.d.TouchDownLong,
            isDown: !0
          })
        }
      },
      JL = {
        OpenEmoteWheel: () => {
          xL(!1), PL ? (PL = !1, (0, iL.b)() || mb.i.YF("requestEmoteWheelHoldOpen")) : mb.i.YF("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: zL,
        "primary-fire": () => {
          mb.i.YF("mouseState", {
            XS: TL.d.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          mb.i.YF("mouseState", {
            XS: TL.d.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          mb.i.YF("mouseState", {
            XS: TL.d.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let eL = !1;

    function KL() {
      eL || (eL = !0, (0, NL.k)((bb => {
        if ((0, Vb.c)()) return;
        const Lb = (0, NL.i)(bb) ? "primary-fire" : bb.action;
        var Qb;
        if (bb.down) {
          if (0 === (bb.flags & lL.b.Synthetic)) {
            var Yb;
            null === (Yb = gL[Lb]) || void 0 === Yb || Yb.call(gL)
          }
        } else null === (Qb = JL[Lb]) || void 0 === Qb || Qb.call(JL)
      })))
    }
    var pL = Qb(430),
      ML = Qb(111),
      oL = Qb(3863),
      jL = Qb(40),
      IL = Qb(44890),
      EL = Qb(1676),
      OL = Qb(3806);
    let BL = !1;
    const hL = {
      sendCodeCollab(bb) {
        var Lb;
        null === (Lb = (0, Sb.e)()) || void 0 === Lb || Lb.send(ob.e.CodeCollab, (0, ob.o)(bb), (0, OL.f)(bb))
      }
    };
    var tL = Qb(42789),
      CL = Qb(10911);
    let qL = null,
      uL = !1,
      cL = null;

    function yL() {
      return "inGame" === hb.c.get("gameState") && !(0, kL.e)()
    }
    const WL = {
        OpenInventory: bb => {
          (0, aL.F)(bb, "inventory", (0, XL.r)())
        },
        OpenShop: bb => {
          qL && yL() && (0, aL.D)(bb, pL.p.SHOP, !qL.shopIsEmpty(lb.b.get("shopInfo")))
        },
        OpenLobbyLeaderboard: bb => {
          var Lb, Qb;
          yL() && (0, aL.J)(bb, (0, tL.d)({
            lobbyLeaderboardInfo: lb.b.get("lobbyLeaderboardInfo"),
            lobbyManage: lb.b.get("lobbyManage")
          }), null !== (Lb = null === (Qb = qL) || void 0 === Qb ? void 0 : Qb.getClientGameLeaderboardKey()) && void 0 !== Lb ? Lb : null)
        },
        OpenTasksAndLeaderboard: bb => {
          var Lb;
          const Qb = null === (Lb = qL) || void 0 === Lb ? void 0 : Lb.getClientGameMapKey();
          Qb ? (0, aL.L)(bb, !0, Qb) : (0, aL.F)(bb, "retentionFeatures", !(!lb.b.get("_tasks") && !lb.b.get("_availableLeaderboards")))
        },
        OpenInviteLink: oL.e,
        OpenCodeEditor: bb => {
          yL() && function(bb) {
            const Lb = (0, Sb.e)(),
              Qb = null !== Lb && void 0 !== Lb && Lb.isSessionLive ? Lb.api : null,
              Yb = Qb ? Qb.KJ(Qb.localId) : null;
            (0, aL.L)(bb, null !== Yb && (0, OL.c)((0, EL.e)()), (() => {
              (0, OL.g)(Yb, "key")
            }))
          }(bb)
        },
        HideUi: () => {
          mb.i.YF("showUi", !1)
        }
      },
      DL = {
        HideUi: () => {
          mb.i.YF("showUi", !0)
        }
      };

    function UL() {
      uL || (uL = !0, Qb.e(188).then((() => Qb(67996))).then((bb => {
        qL = bb
      }), (bb => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", bb)
      })), (0, IL.y)((bb => {
        bb || !(0, IL.g)() || (0, ML.isMobile)() || !jL.j.getItem("disableFullscreen") || (0, aL.o)() || hb.c.set({
          openEverythingMenuName: pL.p.SETTINGS
        })
      })), (0, NL.k)((bb => {
        let {
          action: Lb,
          down: Qb,
          press: Yb
        } = bb;
        var Hb, Sb;
        (0, Vb.c)() || (Qb ? null === (Hb = WL[Lb]) || void 0 === Hb || Hb.call(WL, function(bb) {
          var Lb;
          if (0 === bb || (null === (Lb = cL) || void 0 === Lb ? void 0 : Lb.press) !== bb) {
            const Lb = {
              press: bb,
              event: (0, CL.c)("inputAction")
            };
            cL = Lb, queueMicrotask((() => {
              cL === Lb && (cL = null)
            }))
          }
          return cL.event
        }(Yb)) : null === (Sb = DL[Lb]) || void 0 === Sb || Sb.call(DL))
      })))
    }
    var ZL = Qb(42710),
      nL = Qb(42699),
      vL = Qb(42692);
    const RL = {
      completeTask(bb) {
        var Lb;
        null === (Lb = (0, Sb.e)()) || void 0 === Lb || Lb.send(ob.e.CompleteTask, (0, ob.r)(bb))
      },
      setServerCookie(bb) {
        var Lb;
        let {
          key: Qb,
          value: Yb
        } = bb;
        null === (Lb = (0, Sb.e)()) || void 0 === Lb || Lb.send(ob.e.GeneralCookieSet, (0, ob.z)({
          JA: Qb,
          eA: Yb
        }))
      },
      achievementRequest(bb) {
        var Lb;
        null === (Lb = (0, Sb.e)()) || void 0 === Lb || Lb.send(ob.e.AchievementRequest, (0, ob.h)(JSON.stringify(bb)))
      },
      answerUiRequest(bb) {
        var Lb;
        let {
          id: Qb,
          sA: Yb
        } = bb;
        null === (Lb = (0, Sb.e)()) || void 0 === Lb || Lb.send(ob.e.UiRequestResp, (0, ob.$)({
          vS: Qb,
          RS: Yb,
          dS: 5
        }))
      },
      chooseRewardedAd(bb) {
        var Lb;
        let {
          id: Qb,
          sA: Yb
        } = bb;
        null === (Lb = (0, Sb.e)()) || void 0 === Lb || Lb.send(ob.e.UiRequestResponded, (0, ob.Y)({
          id: Qb,
          sA: Yb
        }))
      },
      requestLeaderboard(bb) {
        var Lb;
        let {
          category: Qb,
          timeframe: Yb,
          seeTop: Vb
        } = bb;
        null === (Lb = (0, Sb.e)()) || void 0 === Lb || Lb.send(ob.e.LeaderboardRequest, {
          category: Qb,
          timeframe: Yb,
          seeTop: Vb
        })
      }
    };
    let dL = !1;
    const bQ = ab.f.wi / 2,
      LQ = [bQ, -bQ, -bQ, -bQ, bQ, bQ, -bQ, bQ],
      QQ = [0, 0, 0];

    function YQ(bb, Lb, Qb) {
      for (let Yb = 0; Yb < bb.length; Yb += 2)
        if (bb[Yb] === Lb && bb[Yb + 1] === Qb) return !0;
      return !1
    }
    const VQ = {
      blocksStandingOn: function() {
        const bb = (0, Sb.e)();
        if (null === bb) return [];
        const {
          api: Lb,
          chunks: Qb,
          tables: Yb
        } = bb;
        if (!Lb.readPosition(Lb.localId, QQ)) return [];
        const [Vb, Hb, rb] = QQ, fb = Math.ceil(Hb) - 1, mb = [], Ab = [];
        for (let Sb = 0; Sb < LQ.length; Sb += 2) {
          const bb = Vb + LQ[Sb],
            Lb = rb + LQ[Sb + 1];
          if (Number.isInteger(bb) || Number.isInteger(Lb)) continue;
          const Hb = Math.floor(bb),
            Fb = Math.floor(Lb);
          if (YQ(Ab, Hb, Fb)) continue;
          const wb = Qb.wA(Hb, fb, Fb);
          Yb.isSolidBlockId(wb) && (Ab.push(Hb, Fb), mb.push(Yb.nameOfId(wb)))
        }
        return mb
      },
      dropAhead: function() {
        const bb = (0, Sb.e)();
        return null !== bb && 0 !== (Nb.s.playerFlags(bb.api.apiView, 0) & Nb.Kd.DropAhead)
      }
    };
    var HQ = Qb(40468),
      SQ = Qb(42765),
      rQ = Qb(36990),
      fQ = Qb(1694),
      mQ = Qb(44828);
    const AQ = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      FQ = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function wQ() {
      const bb = new Set;
      return {
        add: Lb => (bb.add(Lb), () => {
          bb.delete(Lb)
        }),
        fire() {
          for (const Lb of bb) Lb()
        }
      }
    }
    const XQ = Object.freeze([]);

    function GQ(bb, Lb) {
      let Qb, {
        rereads: Yb,
        followLocalId: Vb
      } = Lb;
      const Sb = () => (Qb = (0, vb.r)(Qb, bb()), Qb);
      return {
        current: Sb,
        watch(bb) {
          const Lb = (0, Gb.d)((Lb => {
            Yb(Lb) && bb(Sb())
          }));
          if (!Vb) return Lb;
          let Qb = (0, Xb.f)();
          const rb = (0, Hb.w)((() => {
            const Lb = (0, Xb.f)();
            Lb !== Qb && (Qb = Lb, bb(Sb()))
          }));
          return () => {
            Lb(), rb()
          }
        }
      }
    }
    const TQ = {
        players: GQ((function() {
          const bb = Gb.e.ids(),
            Lb = {};
          for (const Hb of bb) {
            var Qb, Yb, Vb;
            Lb[Hb] = {
              name: null !== (Qb = Gb.e.getName(Hb)) && void 0 !== Qb ? Qb : null,
              ranks: null !== (Yb = Gb.e.getSetting(Hb, "ranks")) && void 0 !== Yb ? Yb : XQ,
              cosmetics: null !== (Vb = (0, Gb.i)(Hb)) && void 0 !== Vb ? Vb : null
            }
          }
          return {
            ids: bb,
            byId: Lb,
            localId: (0, Xb.f)()
          }
        }), {
          rereads: bb => "roster" !== bb.kind || bb.members || bb.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: GQ((function() {
          const bb = {};
          for (const Vb of Gb.e.ids()) {
            var Lb, Qb, Yb;
            bb[Vb] = {
              colour: null !== (Lb = Gb.e.getSetting(Vb, "colorInLobbyLeaderboard")) && void 0 !== Lb ? Lb : null,
              values: null !== (Qb = Gb.e.getSetting(Vb, "lobbyLeaderboardValues")) && void 0 !== Qb ? Qb : null,
              tags: null !== (Yb = Gb.e.getSetting(Vb, "lobbyLeaderboardTags")) && void 0 !== Yb ? Yb : null
            }
          }
          return bb
        }), {
          rereads: function(bb) {
            if ("roster" !== bb.kind) return "reset" === bb.kind;
            const {
              members: Lb,
              settings: Qb
            } = bb;
            return Lb || Qb.has("colorInLobbyLeaderboard") || Qb.has("lobbyLeaderboardValues") || Qb.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      kQ = {
        cosmeticsUpdated: {
          watch: bb => (0, Gb.d)((Lb => {
            if ("cosmetics" !== Lb.kind) return;
            const Qb = (0, Xb.f)();
            bb(Lb.updates.map((bb => {
              let {
                CV: Lb,
                qV: Yb,
                uV: Vb
              } = bb;
              return {
                local: Lb === Qb,
                qV: Yb,
                uV: Vb
              }
            })))
          }))
        }
      };
    var iQ = Qb(5003),
      aQ = Qb(2169),
      lQ = Qb(1066),
      NQ = Qb(44923);
    let sQ = !1,
      xQ = null;
    var zQ = Qb(36843);
    const PQ = {
      setShopOpen(bb) {
        var Lb;
        null === (Lb = (0, Sb.e)()) || void 0 === Lb || Lb.send(ob.e.ShopMenuChanged, (0, ob.T)(bb))
      },
      buyShopItem(bb) {
        var Lb;
        let {
          categoryKey: Qb,
          itemKey: Yb,
          userInput: Vb
        } = bb;
        null === (Lb = (0, Sb.e)()) || void 0 === Lb || Lb.send(ob.e.ItemBought, {
          categoryKey: Qb,
          itemKey: Yb,
          shopVersion: lb.b.get("_shopVersion"),
          userInput: Vb
        })
      },
      saveBedwarsQuickBuy(bb) {
        var Lb;
        let {
          pins: Qb
        } = bb;
        null === (Lb = (0, Sb.e)()) || void 0 === Lb || Lb.clientApi.sendMessageToServer(zQ.d, {
          bedwarsQuickBuyPins: Qb
        })
      }
    };
    let gQ = !1;
    var JQ = Qb(6832);
    const eQ = lL.t.LookFrozen | lL.t.ClicksSuppressed;

    function KQ(bb, Lb) {
      var Qb;
      null !== (Qb = (0, Sb.e)()) && void 0 !== Qb && Qb.send(bb, Lb) || console.warn(`[bloxd-wasm-client] message ${bb} not sent: no live game or the core's command ring is full`)
    }(0, Tb.l)(Mb.ib, (bb => {
      const Lb = (0, jb.g)(Mb.ib, bb);
      void 0 !== Lb && mb.i.YF("setDiscordReportKey", Lb)
    }));
    const pQ = {
      ignorePlayer(bb) {
        KQ(ob.e.IgnoreUser, (0, ob.C)({
          ir: bb
        }))
      },
      reportPlayer(bb) {
        let {
          playerId: Lb,
          chatMsgId: Qb,
          contextChatMsgIds: Yb,
          policy: Vb,
          details: Hb
        } = bb;
        KQ(ob.e.UserReport, (0, ob.jb)({
          xm: Lb,
          zm: Qb,
          policy: Vb,
          Pm: Hb,
          gm: Yb
        }))
      },
      reportWorldCodeChat(bb) {
        let {
          chatMsgId: Lb,
          policy: Qb,
          details: Yb
        } = bb;
        KQ(ob.e.UserReport, (0, ob.jb)({
          xm: "",
          zm: Lb,
          policy: Qb,
          Pm: Yb,
          gm: []
        }))
      },
      requestDiscordReportKey(bb) {
        KQ(ob.e.ReqDiscordReportKey, (0, ob.O)(bb))
      },
      reportLobbyOrGame(bb) {
        let {
          target: Lb,
          policy: Qb,
          details: Yb
        } = bb;
        "customGame" === Lb ? KQ(ob.e.CustomGameReport, (0, ob.t)({
          policy: Qb,
          Pm: Yb
        })) : KQ(ob.e.LobbyReport, (0, ob.E)({
          policy: Qb,
          Pm: Yb
        }))
      },
      updateMyCosmetic(bb) {
        KQ(ob.e.UpdateMyCosmetic, (0, ob.ib)(bb))
      },
      holdEmoteWheel(bb) {
        !bb || sL ? (0, JQ.i)(eQ, bb ? eQ : 0) : mb.i.YF("requestEmoteWheelHoldRelease")
      }
    };
    var MQ = Qb(45e3),
      oQ = Qb(11506),
      jQ = Qb(43527);
    const IQ = [0, 0, 0],
      EQ = [0, 0, 0],
      OQ = [0, 0, 0],
      BQ = {
        blockAtViewPoint(bb) {
          let {
            x: Lb,
            y: Qb
          } = bb;
          const Yb = (0, Sb.e)();
          if (null === Yb || void 0 === Yb || !Yb.renderFrame.hasView) return null;
          const {
            renderFrame: Vb,
            clientApi: Hb,
            api: rb
          } = Yb;
          let fb = 0;
          return (0, jQ.g)(((bb, Lb, Qb) => (fb = Hb.getBlockId(bb, Lb, Qb), 0 !== fb)), Vb.cameraPosition, (0, jQ.k)((bb => Nb.s.viewProj(rb.apiView, 0, bb)), Lb, Qb, IQ), jQ.d, EQ, OQ) ? {
            pos: [EQ[0], EQ[1], EQ[2]],
            normal: [OQ[0], OQ[1], OQ[2]],
            name: (0, oQ.c)(fb)
          } : null
        }
      },
      hQ = {
        setBlockHighlight(bb) {
          var Lb;
          null === (Lb = (0, Sb.e)()) || void 0 === Lb || Lb.setBlockHighlight(bb)
        }
      };
    var tQ = Qb(2429),
      CQ = Qb(39845),
      qQ = Qb(44911),
      uQ = Qb(45008),
      cQ = Qb(2565),
      yQ = Qb(941);
    const WQ = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      DQ = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * WQ.fallbackRem,
        asked: new Set
      },
      UQ = 2e3,
      ZQ = 4;
    let nQ = [],
      vQ = !1,
      RQ = !1,
      dQ = !1;
    const bY = new Set,
      LY = [];
    let QY = 0,
      YY = null;

    function VY() {
      return vQ && (0, CQ.j)()
    }

    function HY() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yb.gameBridge.latest("inventory");
      if (dQ && !RQ) {
        for (const Qb of bb.player) {
          var Lb;
          if (null !== Qb) SY(null !== (Lb = Qb.icon) && void 0 !== Lb ? Lb : Qb.name, WQ)
        }
        for (const bb of [...Nb.F, ...nQ]) SY(bb, DQ);
        fY()
      }
    }

    function SY(bb, Lb) {
      Lb.asked.has(bb) || bY.has(bb) || ("model" === Yb.gameBridge.lookup("itemIcon", bb).kind ? (Lb.asked.add(bb), LY.push({
        name: bb,
        slot: Lb
      })) : bY.add(bb))
    }

    function rY(bb) {
      nQ = bb, HY()
    }

    function fY() {
      !dQ || RQ || null !== YY || 0 === LY.length || QY >= ZQ || (YY = (0, yQ.c)((() => {
        YY = null;
        const bb = LY.shift();
        void 0 !== bb && dQ && (QY++, async function(bb, Lb) {
          var Qb, Vb;
          if (await (0, CQ.l)(), !dQ) return void Lb.asked.delete(bb);
          if (!(0, CQ.j)()) return void(RQ = !0);
          const Hb = window.devicePixelRatio,
            Sb = null !== (Qb = null === (Vb = document.querySelector(Lb.icon)) || void 0 === Vb ? void 0 : Vb.getBoundingClientRect().width) && void 0 !== Qb ? Qb : 0,
            rb = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            fb = Math.round((Sb > 0 ? Sb : Lb.fallbackRem * rb) * Hb);
          try {
            await Yb.gameBridge.query("blockIcon", {
              name: bb,
              size: fb,
              lineWidth: (0, cQ.b)(Hb)
            }) || Lb.asked.delete(bb)
          } catch {
            Lb.asked.delete(bb)
          }
        }(bb.name, bb.slot).finally((() => {
          QY--, fY()
        })), fY())
      }), {
        timeoutMs: UQ
      }))
    }
    var mY = Qb(6059),
      AY = Qb(6033),
      FY = Qb(45015),
      wY = Qb(5354),
      XY = Qb(5363);
    let GY = null,
      TY = null;

    function kY(bb) {
      const Lb = bb.startsWith(XY.f),
        [Qb, Yb = Qb, Vb = Qb] = (Lb ? bb.slice(XY.f.length) : bb).split(XY.e);
      return {
        top: Qb,
        left: Yb,
        right: Vb,
        half: Lb
      }
    }

    function iY(bb) {
      const Lb = null === GY ? void 0 : (0, wY.c)(bb),
        Qb = void 0 === Lb ? 0 : GY.codes[Lb];
      return 0 === Qb ? void 0 : GY.pool[Qb - 1]
    }
    var aY = Qb(5348),
      lY = Qb(6020),
      NY = Qb(6057),
      sY = Qb(39298),
      xY = Qb(39323);
    const zY = "item:";
    let PY = null,
      gY = null,
      JY = null,
      eY = null,
      KY = !1,
      pY = !1;

    function MY() {
      return pY || (pY = !0, (0, NY.l)().then((bb => {
        bb && (0, tQ.c)()
      }))), JY ??= Promise.all([(0, aY.f)(), (TY ??= Qb.e(1).then((() => Qb(68016))).then((bb => {
        let {
          BLOCK_FACE_RUNS: Lb,
          BLOCK_FACES: Qb,
          MAX_FACE_ITEM_ID: Yb
        } = bb;
        GY = {
          codes: (0, XY.y)(Lb, Yb + 1),
          pool: Qb.split(XY.o).map(kY)
        }
      }), (bb => {
        throw TY = null, bb
      })), TY), (0, xY.f)(), Qb.e(245).then((() => Qb(36829)))]).then((bb => {
        let [, , Lb, Qb] = bb;
        Lb.followBundledTextures(), PY = Lb, gY = Qb, (0, tQ.c)()
      }), (bb => {
        JY = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", bb)
      })), JY
    }

    function oY(bb) {
      var Lb, Qb;
      return null !== (Lb = null === (Qb = (0, sY.j)()) || void 0 === Qb ? void 0 : Qb.textureUrl(bb)) && void 0 !== Lb ? Lb : PY.itemSpriteUrl(bb)
    }

    function jY(bb) {
      var Lb, Qb;
      return null !== (Lb = null === (Qb = (0, sY.j)()) || void 0 === Qb ? void 0 : Qb.textureUrl(bb)) && void 0 !== Lb ? Lb : PY.blockTextureUrl(bb)
    }

    function IY(bb) {
      var Lb;
      return null !== (Lb = (0, aY.d)(bb)) && void 0 !== Lb ? Lb : bb
    }

    function EY(bb, Lb) {
      var Qb, Yb, Vb;
      return null !== (Qb = null !== (Yb = null !== (Vb = jY(bb)) && void 0 !== Vb ? Vb : null === Lb || void 0 === Lb ? void 0 : Lb.rotated[bb]) && void 0 !== Yb ? Yb : null === Lb || void 0 === Lb ? void 0 : Lb.animated[bb]) && void 0 !== Qb ? Qb : PY.notFoundUrl()
    }

    function OY(bb) {
      return void 0 !== (0, wY.c)(bb) ? bb : /^[1-9][0-9]*$/.test(bb) ? (0, wY.d)(Number(bb)) : void 0
    }

    function BY(bb) {
      var Lb;
      if (bb.startsWith(zY)) {
        var Qb;
        const Lb = (0, aY.d)(bb.slice(5));
        return null !== (Qb = void 0 === Lb ? null : oY(Lb)) && void 0 !== Qb ? Qb : PY.notFoundUrl()
      }
      return null !== (Lb = PY.particleUrl(bb)) && void 0 !== Lb ? Lb : PY.notFoundUrl()
    }

    function hY(bb, Lb) {
      return "StairsBlock" === bb ? bb : Lb ? "SlabBlock" : "CubeBlock"
    }
    const tY = {
        async blockIcon(bb) {
          var Lb;
          let {
            name: Yb,
            size: Vb,
            lineWidth: Hb
          } = bb;
          await MY();
          const Sb = null !== (Lb = OY(Yb)) && void 0 !== Lb ? Lb : Yb,
            rb = (0, NY.h)(Sb, Vb, Hb);
          if (null !== rb) return rb;
          const fb = iY(Sb),
            mb = (0, wY.c)(Sb),
            Ab = void 0 === mb || null === gY ? void 0 : gY.itemTypeNameOf(mb);
          if (null === PY || void 0 === fb) return "";
          const Fb = [fb.top, fb.left, fb.right].some((bb => null === jY(bb))),
            wb = Fb ? await (eY ??= Qb.e(262).then((() => Qb(37066))).then((bb => (KY && (KY = !1, (0, tQ.c)()), {
              rotated: bb.rotatedBlockTextures,
              animated: bb.animatedBlockTextures
            })), (bb => (eY = null, KY = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", bb), null))), eY) : null;
          if (Fb && null === wb) return "";
          const Xb = {
              top: EY(fb.top, wb),
              left: EY(fb.left, wb),
              right: EY(fb.right, wb),
              itemType: hY(Ab, fb.half)
            },
            Gb = (0, sY.f)(),
            Tb = 0 === Gb ? Sb : `${Sb}#${Gb}`;
          return (await (0, lY.c)()).drawBlockIconUrl(Tb, Vb, Hb, (() => Xb))
        }
      },
      CY = {
        itemIcon: function(bb) {
          var Lb, Qb, Vb, Hb;
          if (null === PY) return MY(), Yb.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(bb);
          if ((0, AY.h)(bb)) return {
            kind: "icon",
            url: null !== (Qb = null !== (Vb = null === (Hb = (0, sY.j)()) || void 0 === Hb ? void 0 : Hb.textureUrl(bb)) && void 0 !== Vb ? Vb : PY.ingameIconUrl(bb)) && void 0 !== Qb ? Qb : PY.notFoundUrl()
          };
          if (bb.startsWith(AY.b)) return {
            kind: "icon",
            url: BY(bb.slice(AY.b.length))
          };
          if (0 === (0, wY.e)()) return (0, FY.c)(), Yb.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(bb);
          const Sb = null !== (Lb = OY(bb)) && void 0 !== Lb ? Lb : bb,
            rb = (0, wY.c)(Sb),
            fb = void 0 === rb ? void 0 : gY.itemTypeNameOf(rb);
          if (void 0 !== iY(Sb)) return {
            kind: "drawnBlock"
          };
          const mb = function(bb) {
            var Lb;
            return null !== (Lb = oY(IY(bb))) && void 0 !== Lb ? Lb : PY.notFoundUrl()
          }(Sb);
          if ((0, NY.k)(Sb) && ! function(bb) {
              const Lb = (0, sY.j)();
              return null !== Lb && (null !== Lb.textureUrl(IY(bb)) || (0, NY.d)(bb).some((bb => null !== Lb.modelUrl(bb))))
            }(Sb)) return {
            kind: "model",
            url: mb,
            drawn: (0, NY.j)(Sb)
          };
          if ("Gun" === fb) return {
            kind: "gun",
            url: mb
          };
          if (void 0 !== rb && "GrayscaleArmour" === gY.itemTypeOf(rb) || Object.hasOwn(mY.e, Sb)) {
            var Ab;
            const Lb = null !== (Ab = (0, mY.f)(bb)) && void 0 !== Ab ? Ab : (0, mY.f)(Sb);
            if (Lb) return {
              kind: "item",
              url: mb,
              tint: Lb
            }
          }
          return {
            kind: "item",
            url: mb
          }
        },
        hasIcon: function(bb) {
          return void 0 !== OY(bb) || (0, AY.h)(bb) || bb.startsWith(AY.b)
        },
        isItemName: function(bb) {
          return void 0 !== OY(bb)
        }
      };

    function qY() {
      (0, Yb.installPageSources)({
        commands: {
          ...Yb.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: qQ.p,
          prewarmCreativeIcons: rY
        },
        queries: tY,
        lookups: {
          ...Yb.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...CY,
          RJ: qQ.h,
          drawCallStats: uQ.k,
          iconsDrawAhead: VY
        }
      }), (0, tQ.c)(), MY(), (0, ML.isWebKit)() || (0, CQ.l)(), vQ || (vQ = !0, mb.i.subscribe("gameJoined", (() => {
        var bb;
        dQ = !1, null === (bb = YY) || void 0 === bb || bb(), YY = null;
        for (const {
            name: Lb,
            slot: Qb
          }
          of LY.splice(0)) Qb.asked.delete(Lb)
      })), mb.i.subscribe("gamePlayable", (() => {
        dQ = !0, HY()
      })), Yb.gameBridge.subscribe("inventory", HY), Yb.gameBridge.subscribe("itemIconsVersion", (() => {
        bY.clear(), HY()
      })))
    }
    var uY = Qb(734),
      cY = Qb(43529);

    function yY(bb) {
      if (null === bb || void 0 === bb || !bb.isCoreRunning) return null;
      const {
        api: Lb,
        chunks: Qb,
        items: Yb,
        tables: Vb
      } = bb;
      return {
        playerFeet() {
          const bb = Lb.KJ(Lb.localId);
          return null !== bb && void 0 !== bb && bb.every(Number.isFinite) ? bb : null
        },
        chunkBlocks: bb => Qb.isLoaded(bb[0], bb[1], bb[2]) ? (bb, Lb, Yb) => Qb.wA(bb, Lb, Yb) : null,
        blockName: bb => Vb.nameOfId(bb),
        inventory: () => ({
          slots: Yb.playerItems().map((bb => bb ? {
            name: bb.name,
            amount: bb.amount
          } : null)),
          heldSlot: Yb.selectedSlot
        }),
        nearby() {
          const Qb = [];
          for (let Vb = 0; Vb < Lb.idStr.length; Vb++) {
            var Yb;
            const Hb = Lb.idStr[Vb],
              Sb = Lb.serverIds[Vb],
              rb = Lb.kinds[Vb];
            if (null === Hb || Lb.isLocal(Sb) || rb >>> Nb.e !== Nb.r.Lifeform) continue;
            const fb = Lb.KJ(Sb),
              mb = uY.l[rb & Nb.g];
            fb && void 0 !== mb && Qb.push({
              kind: "Player" === mb ? "player" : mb,
              name: null !== (Yb = bb.clientApi.getEntityName(Hb)) && void 0 !== Yb ? Yb : null,
              position: fb
            })
          }
          return Qb
        },
        droppedItems() {
          let bb = 0;
          for (let Qb = 0; Qb < Lb.idStr.length; Qb++) null !== Lb.idStr[Qb] && Lb.kinds[Qb] >>> Nb.e === Nb.r.Item && bb++;
          return bb
        }
      }
    }
    const WY = {
        worldCodeAiChunk: bb => Promise.resolve((0, cY.c)(yY((0, Sb.e)()), bb)),
        worldCodeAiGameState: () => Promise.resolve((0, cY.g)(yY((0, Sb.e)())))
      },
      DY = function(bb) {
        const Lb = wQ(),
          Yb = wQ(),
          Vb = new Set,
          Hb = new Set,
          Sb = () => {
            var Lb, Qb;
            return null !== (Lb = null === (Qb = bb.runtime()) || void 0 === Qb ? void 0 : Qb.currentViewer) && void 0 !== Lb ? Lb : null
          };
        let rb = null,
          fb = null;
        const Ab = (bb, Lb) => ({
            current: bb,
            watch(Qb) {
              let Yb = bb();
              return Lb.add((() => {
                const Lb = bb();
                Lb !== Yb && (Yb = Lb, Qb(Lb))
              }))
            }
          }),
          wb = bb => ({
            watch: Lb => (bb.add(Lb), () => {
              bb.delete(Lb)
            })
          }),
          Xb = bb => {
            const Lb = Sb(),
              Qb = null === Lb || void 0 === Lb ? void 0 : Lb.view;
            Lb && Qb && Lb.seek(Math.max(0, Math.min(Qb.totalTicks - 1, Qb.pF + bb * Fb.Gd)))
          },
          Gb = {
            replay: Ab((() => {
              var bb;
              const Lb = Sb(),
                Qb = null !== (bb = null === Lb || void 0 === Lb ? void 0 : Lb.view) && void 0 !== bb ? bb : null;
              return null === Lb || null === Qb || Qb.state === Fb.rd.None ? (rb = null, null) : (rb = (0, vb.r)(rb, {
                id: Lb.id,
                pF: Qb.pF,
                totalTicks: Qb.totalTicks,
                Uk: Fb.Gd,
                playing: Qb.state === Fb.rd.Playing,
                speed: Qb.speed,
                cameraMode: Qb.cameraMode,
                freecam: "freecam" === Qb.cameraMode
              }), rb)
            }), Lb),
            replayEdits: Ab((() => {
              var bb;
              const Lb = Sb(),
                Qb = null !== (bb = null === Lb || void 0 === Lb ? void 0 : Lb.view) && void 0 !== bb ? bb : null;
              return null === Lb || null === Qb || Qb.state === Fb.rd.None ? (fb = null, null) : (fb = (0, vb.r)(fb, {
                cameraKeyframes: [...Lb.keyframes],
                playbackMark: Qb.mark,
                fileName: Lb.fileName,
                unsavedChanges: Lb.unsavedChanges,
                suggestSaveAs: Lb.suggestSaveAs
              }), fb)
            }), Lb),
            replayRecorder: Ab((() => {
              var Lb, Qb;
              return null !== (Lb = null === (Qb = bb.runtime()) || void 0 === Qb ? void 0 : Qb.recorder.current) && void 0 !== Lb ? Lb : mQ.d.states.replayRecorder.current()
            }), Yb),
            replayVideoExporting: {
              current: SQ.e,
              watch: bb => (0, mb.j)("replayViewer|videoExportChanged", (() => {
                bb((0, SQ.e)())
              }))
            }
          },
          Tb = {
            replayUiActionRequested: wb(Hb),
            replayViewerRequested: wb(Vb)
          },
          kb = bb => {
            for (const Lb of Vb) Lb(bb)
          },
          ib = () => {
            var Yb;
            !0 === (null === (Yb = Sb()) || void 0 === Yb ? void 0 : Yb.isOpen) && Promise.all([Qb.e(126), Qb.e(87)]).then((() => Qb(68004))).then((Qb => {
              let {
                startWasmReplayVideoExport: Yb
              } = Qb;
              return Yb({
                viewer: Sb,
                canvas: () => {
                  var Lb, Qb;
                  return null !== (Lb = null === (Qb = bb.canvas) || void 0 === Qb ? void 0 : Qb.call(bb)) && void 0 !== Lb ? Lb : null
                },
                watchViewer: Lb.add,
                requestViewer: kb
              })
            }), (bb => {
              console.error("Couldn't load the video export", bb), fQ.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((bb => {
              console.error("The video export failed", bb)
            }))
          },
          ab = {
            replayAction(bb) {
              if ((0, SQ.e)()) return;
              const Lb = Sb();
              switch (bb) {
                case "replaySkipBack":
                  Xb(-1);
                  break;
                case "replaySkipForward":
                  Xb(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== Lb && void 0 !== Lb && Lb.view && Lb.setSpeed((0, HQ.i)(Lb.view.speed, "replaySpeedUp" === bb ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === Lb || void 0 === Lb || Lb.addKeyframe()
              }
            },
            setReplayPlaying(bb) {
              var Lb, Qb;
              (0, SQ.e)() || (bb ? null === (Lb = Sb()) || void 0 === Lb || Lb.play() : null === (Qb = Sb()) || void 0 === Qb || Qb.pause())
            },
            seekReplay(bb) {
              var Lb;
              let {
                pF: Qb,
                ignorePlaybackMark: Yb
              } = bb;
              null === (Lb = Sb()) || void 0 === Lb || Lb.seek(Qb, null !== Yb && void 0 !== Yb && Yb)
            },
            setReplayCameraMode(bb) {
              var Lb;
              null === (Lb = Sb()) || void 0 === Lb || Lb.setCameraMode(bb)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(bb) {
              var Lb;
              null === (Lb = Sb()) || void 0 === Lb || Lb.setKeyframe(bb)
            },
            moveReplayCameraKeyframe(bb) {
              var Lb;
              let {
                from: Qb,
                to: Yb
              } = bb;
              null === (Lb = Sb()) || void 0 === Lb || Lb.moveKeyframe(Qb, Yb)
            },
            deleteReplayCameraKeyframes(bb) {
              var Lb;
              let {
                start: Qb,
                end: Yb
              } = bb;
              null === (Lb = Sb()) || void 0 === Lb || Lb.deleteKeyframes(Qb, Yb)
            },
            setReplayPlaybackMark(bb) {
              var Lb;
              null === (Lb = Sb()) || void 0 === Lb || Lb.setMark(bb)
            },
            cropReplay(bb) {
              var Lb, Qb;
              let {
                start: Yb,
                end: Vb
              } = bb;
              return !(0, SQ.e)() && (null !== (Lb = null === (Qb = Sb()) || void 0 === Qb ? void 0 : Qb.crop(Yb, Vb)) && void 0 !== Lb && Lb)
            },
            holdReplayForShaderPackFailure(bb) {
              const Lb = Sb();
              Lb && (Lb.holdForShaderPackFailure(), function(bb) {
                Promise.resolve().then((() => Qb(4848))).then((Lb => {
                  let {
                    shaderPackPage: Qb
                  } = Lb;
                  Qb.block(bb)
                })).catch((bb => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", bb)
                }))
              }(bb))
            },
            exportReplayVideo() {
              ib()
            },
            toggleRecording() {
              var Lb;
              null === (Lb = bb.runtime()) || void 0 === Lb || Lb.recorder.toggleRecording()
            },
            saveClip() {
              var Lb;
              null === (Lb = bb.runtime()) || void 0 === Lb || Lb.recorder.saveClip()
            },
            setRecorderPrefs(Lb) {
              var Qb;
              let {
                clipping: Yb,
                clipSeconds: Vb
              } = Lb;
              null === (Qb = bb.runtime()) || void 0 === Qb || Qb.recorder.setPrefs(Yb, Vb)
            },
            setReplayViewerOpen(Lb) {
              var Qb;
              (0, kL.g)(Lb) && (null === (Qb = bb.runtime()) || void 0 === Qb || Qb.recorder.viewerShown(Lb))
            },
            recordFlyingMiddleText(Lb) {
              var Qb;
              let {
                content: Yb,
                uY: Vb,
                angle: Hb,
                cY: Sb
              } = Lb;
              null === (Qb = bb.runtime()) || void 0 === Qb || Qb.recorder.recordFlyingText(JSON.stringify(Yb), Vb, Hb, Sb)
            },
            dragReplayCamera(Lb) {
              var Qb;
              let {
                dx: Yb,
                dy: Vb
              } = Lb;
              null === (Qb = bb.freecam()) || void 0 === Qb || Qb.drag(Yb, Vb)
            },
            moveReplayFreecam(Lb) {
              var Qb;
              null === (Qb = bb.freecam()) || void 0 === Qb || Qb.move(Lb)
            },
            holdReplayFreecamVertical(Lb) {
              var Qb;
              let {
                action: Yb,
                zA: Vb
              } = Lb;
              null === (Qb = bb.freecam()) || void 0 === Qb || Qb.holdVertical(Yb, Vb)
            }
          },
          lb = bb => {
            var Lb;
            const Qb = Sb(),
              Yb = null !== (Lb = null === Qb || void 0 === Qb ? void 0 : Qb.view) && void 0 !== Lb ? Lb : null;
            AQ.has(bb) ? (bb => {
              for (const Lb of Hb) Lb(bb)
            })(bb) : FQ.has(bb) ? ab.replayAction(bb) : "replayPlayPause" === bb ? Qb && Yb && Yb.state !== Fb.rd.None && ab.setReplayPlaying(Yb.state !== Fb.rd.Playing) : "replayChangeCameraMode" === bb ? null === Qb || void 0 === Qb || Qb.cycleCameraMode() : "replayExit" === bb ? !0 === (null === Qb || void 0 === Qb ? void 0 : Qb.inPlayback) && (0, EL.m)((0, rQ.g)()) : "replayExportVideo" === bb && ib()
          };
        let Nb = !1;
        return {
          states: Gb,
          events: Tb,
          commands: ab,
          lookups: {
            replayCamera() {
              var Lb, Qb, Yb;
              return !0 !== (null === (Lb = Sb()) || void 0 === Lb ? void 0 : Lb.isOpen) ? null : null !== (Qb = null === (Yb = bb.cameraView) || void 0 === Yb ? void 0 : Yb.call(bb)) && void 0 !== Qb ? Qb : null
            },
            leaveGameReloadsPage() {
              var bb;
              return !0 === (null === (bb = Sb()) || void 0 === bb ? void 0 : bb.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var bb;
              const Qb = !0 === (null === (bb = Sb()) || void 0 === bb ? void 0 : bb.inPlayback);
              Qb !== Nb && (Nb = Qb, mb.i.YF("connectedGameChanged")), Lb.fire()
            },
            recorderChanged: Yb.fire,
            keyDown: bb => {
              var Lb;
              switch (bb) {
                case "recordGame":
                  return void ab.toggleRecording();
                case "recordClip":
                  return void((0, kL.e)() || ab.saveClip())
              }(0, SQ.e)() || ("replayViewerOpen" !== bb ? bb.startsWith("replay") && ((0, kL.e)() || !0 === (null === (Lb = Sb()) || void 0 === Lb ? void 0 : Lb.inPlayback)) && lb(bb) : kb("toggle"))
            }
          }
        }
      }({
        runtime: Vb.g,
        cameraView: () => {
          var bb;
          const Lb = null === (bb = (0, Sb.e)()) || void 0 === bb ? void 0 : bb.renderFrame;
          if (!Lb) return null;
          const [Qb, Yb, Vb] = Lb.cameraPosition, [Hb, rb, fb] = Lb.cameraDirection;
          return {
            position: [Qb, Yb, Vb],
            direction: [Hb, rb, fb]
          }
        },
        canvas: () => {
          var bb, Lb, Qb;
          return null !== (bb = null === (Lb = (Qb = (0, Hb.K)()).canvas) || void 0 === Lb ? void 0 : Lb.call(Qb)) && void 0 !== bb ? bb : null
        },
        freecam: Vb.e
      }),
      UY = {
        states: {
          ...mL,
          ...XL.o,
          ...DY.states,
          ...TQ,
          ...qb
        },
        events: {
          ...AL,
          ...kb,
          ...XL.i,
          ...Jb.b,
          ...MQ.g,
          ...DY.events,
          ...kQ,
          ...gb.g
        },
        commands: {
          ...Pb,
          ...FL,
          ...ib,
          ...XL.e,
          ...RL,
          ...pQ,
          ...gb.d,
          ...hL,
          ...DY.commands,
          ...PQ,
          ...ub,
          ...hQ,
          ...GL
        },
        queries: {
          ...XL.l,
          ...WY
        },
        lookups: {
          ...wL,
          ...Eb,
          ...MQ.h,
          ...DY.lookups,
          ...zb,
          ...VQ,
          ...BQ,
          ...cb
        }
      };

    function ZY() {
      (0, rb.h)(Tb.n), (0, Vb.h)(DY.feed), (0, Jb.e)(), dL || (dL = !0, (0, Tb.l)(Mb.m, (bb => {
        const Lb = (0, jb.g)(Mb.m, bb);
        "string" === typeof Lb && Promise.resolve().then((() => Qb(5690))).then((bb => {
          let {
            onCosmeticPackGranted: Qb
          } = bb;
          Qb(Lb)
        }))
      })), (0, Tb.l)(Mb.eb, (bb => {
        const Lb = (0, jb.g)(Mb.eb, bb);
        "number" === typeof Lb && mb.i.YF("serverUpdating", Date.now() + Lb, !0)
      })), (0, Tb.l)(Mb.G, (bb => {
        const Lb = (0, jb.g)(Mb.G, bb);
        if ((0, jb.e)(Lb)) {
          const {
            pH: bb,
            oH: Qb
          } = Lb;
          (0, nL.c)({
            pH: "string" === typeof bb ? bb : null,
            oH: "string" === typeof Qb ? Qb : null
          })
        }
      })), (0, Tb.l)(Ab.$b.NewUiRequest, (bb => {
        const Lb = (0, jb.j)(bb);
        (0, jb.e)(Lb) && "number" === typeof Lb.id && (0, jb.e)(Lb.clientParameters) && (0, vL.f)(Lb.id, Lb.clientParameters)
      })), (0, Tb.l)(Mb.Y, (bb => {
        const Lb = (0, jb.g)(Mb.Y, bb);
        "number" === typeof Lb && (0, vL.h)(Lb)
      })), (0, Tb.h)(vL.e), (0, Tb.l)(Ab.$b.UiRequestPopup, (bb => {
        const Lb = (0, jb.j)(bb);
        if ((0, jb.e)(Lb) && "number" === typeof Lb.id && ("string" === typeof Lb.text || (0, jb.e)(Lb.text) && "string" === typeof Lb.text.translationKey)) {
          const bb = Lb.id;
          (0, vL.l)(bb, Lb.text, !0 === Lb.destructive, (Lb => {
            RL.answerUiRequest({
              id: bb,
              sA: Lb
            })
          }))
        }
      })), (0, Tb.l)(Ab.$b.TopRightHelper, (bb => {
        const Lb = (0, jb.j)(bb);
        void 0 !== Lb && mb.i.YF("TopRightHelper", Lb, !0)
      })), (0, Tb.l)(Ab.$b.TaskProgress, (bb => {
        const Lb = (0, jb.j)(bb);
        (0, jb.e)(Lb) && "string" === typeof Lb.taskId && "number" === typeof Lb.progress && (0, ZL.d)({
          taskId: Lb.taskId,
          progress: Lb.progress
        })
      }))), gQ || (gQ = !0, (0, Tb.l)(Mb.t, (bb => {
        const Lb = (0, jb.g)(Mb.t, bb);
        (0, jb.e)(Lb) && mb.i.YF("showShopFromServer", {
          toggle: Lb.OH,
          BH: Lb.BH
        }, !0)
      })), (0, Tb.l)(Ab.$b.OverShopInfo, (bb => {
        const Lb = (0, jb.j)(bb);
        (0, jb.e)(Lb) && mb.i.YF("overShopInfo", Lb.info, !0)
      })), (0, Tb.l)(Ab.$b.ShowShopTutorial, (() => {
        mb.i.YF("showShopTutorial", null, !0)
      }))), sQ || (sQ = !0, (0, Tb.f)((() => {
        var bb;
        (0, iQ.resetLeaveEvents)(), null === (bb = xQ) || void 0 === bb || bb(), xQ = (0, Tb.d)() ? (0, lQ.onVisitSessionGameServerConnected)(Tb.d) : null, (0, Tb.d)() || mb.i.yN()
      })), (0, Tb.l)(Ab.$b.SetCookie, (bb => {
        const Lb = (0, jb.j)(bb),
          Qb = (0, EL.e)().gameNameWithVariation;
        (0, jb.e)(Lb) && "string" === typeof Lb.key && null !== Qb && (0, aQ.setCookie)(Qb, Lb.key, Lb.value)
      })), (0, Tb.l)(Ab.$b.LeaveValues, (bb => {
        const Lb = (0, jb.j)(bb);
        if ((0, jb.e)(Lb) && "string" === typeof Lb.leaveEventType) {
          const {
            leaveEventType: bb,
            category: Qb,
            subCategory: Yb,
            value: Vb
          } = Lb;
          (0, iQ.updateLeaveValue)({
            leaveEventType: bb,
            category: Qb,
            subCategory: Yb,
            value: Vb
          })
        }
      })), (0, Tb.l)(Ab.$b.CustomAnalyticsEvent, (bb => {
        const Lb = (0, jb.j)(bb);
        if ((0, jb.e)(Lb) && "string" === typeof Lb.cat1) {
          const {
            cat1: bb,
            cat2: Qb,
            cat3: Yb,
            value: Vb
          } = Lb;
          (0, iQ.logCustomAnalyticsEvent)({
            cat1: bb,
            cat2: Qb,
            cat3: Yb,
            value: Vb
          })
        }
      })), (0, Tb.l)(Ab.$b.ProgressionEvent, (bb => {
        const Lb = (0, jb.j)(bb);
        if ((0, jb.e)(Lb)) {
          const {
            type: bb,
            location1: Qb,
            location2: Yb,
            location3: Vb,
            score: Hb
          } = Lb;
          (0, iQ.logProgressionEvent)({
            type: bb,
            location1: Qb,
            location2: Yb,
            location3: Vb,
            score: Hb
          })
        }
      })), (0, Tb.l)(Ab.$b.ResourceEvent, (bb => {
        const Lb = (0, jb.j)(bb);
        if ((0, jb.e)(Lb)) {
          const {
            type: bb,
            resourceType: Qb,
            amount: Yb,
            category: Vb,
            itemName: Hb
          } = Lb;
          (0, iQ.logResourceEvent)({
            type: bb,
            resourceType: Qb,
            amount: Yb,
            category: Vb,
            itemName: Hb
          })
        }
      })), (0, Tb.l)(Ab.$b.LeaderboardResponse, (bb => {
        const Lb = (0, jb.j)(bb);
        if ((0, jb.e)(Lb)) {
          const {
            category: bb,
            timeframe: Qb,
            data: Yb
          } = Lb;
          mb.i.YF("leaderboardResponse", {
            category: bb,
            timeframe: Qb,
            data: Yb
          })
        }
      })), (0, Tb.l)(Mb.z, (bb => {
        const Lb = (0, jb.g)(Mb.z, bb);
        "string" === typeof Lb && (0, NQ.c)(bb.conn, Lb)
      })), (0, Tb.l)(Mb.B, (bb => {
        const Lb = (0, jb.g)(Mb.B, bb);
        "string" === typeof Lb && console.error(`[logErrorToConsole]: ${Lb}`)
      }))), Bb(), (0, MQ.b)(), BL || (BL = !0, (0, Tb.l)(Mb.j, (bb => {
        const Lb = (0, jb.g)(Mb.j, bb);
        void 0 !== Lb && (0, OL.j)(Lb)
      }))), UL(), KL(), Db || (Db = !0, (0, Hb.s)(Ub)), Yb.gameBridge.attach(UY), qY()
    }
  },
  39323: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb,
      f: () => rb
    });
    var Yb = Qb(39327);
    let Vb = null,
      Hb = null;

    function Sb() {
      return Vb ??= Qb.e(82).then((() => Qb(45308))).catch((bb => {
        throw Vb = null, bb
      })), Vb
    }

    function rb() {
      return Hb ??= Promise.all([Sb(), (0, Yb.e)()]).then((bb => {
        let [Lb] = bb;
        return Lb
      }), (bb => {
        throw Hb = null, bb
      })), Hb
    }
  },
  39168: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb
    });
    const Yb = {
      wait: function(bb) {
        return new Promise((Lb => {
          setTimeout(Lb, bb)
        }))
      },
      stallMs: 2e4
    };
    class Vb {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Yb;
        this.url = bb, this.options = Lb, this.timing = Qb, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = bb
      }
      ready() {
        if (null === this.fetched) {
          const bb = new AbortController;
          this.fetchAbort = bb, this.fetched = this.fetchWithRetries(bb.signal).then((Lb => (this.fetchAbort === bb && (this.fetchAbort = null), Lb)))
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
      async fetchWithRetries(bb) {
        for (let Lb = 0;; Lb++) {
          const Qb = new URL(this.url);
          if (Lb > 0 && Qb.searchParams.set("cache-bust", `${Date.now()}-${Lb}`), await this.fetchWhole(Qb, bb)) return this.scriptUrl = Qb, !0;
          if (Lb >= 3 || bb.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Lb), bb.aborted) return !1
        }
      }
      async fetchWhole(bb, Lb) {
        const Qb = new AbortController;
        let Yb;
        const Vb = () => {
            clearTimeout(Yb), Yb = setTimeout((() => {
              Qb.abort()
            }), this.timing.stallMs)
          },
          Hb = () => {
            Qb.abort()
          };
        Lb.addEventListener("abort", Hb, {
          once: !0
        }), Vb();
        try {
          var Sb;
          const Lb = await fetch(bb, {
            signal: Qb.signal
          });
          if (!Lb.ok) return !1;
          const Yb = null === (Sb = Lb.body) || void 0 === Sb ? void 0 : Sb.getReader();
          if (!Yb) return !1;
          for (;;) {
            const {
              done: bb
            } = await Yb.read();
            if (bb) return !0;
            Vb()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Yb), Lb.removeEventListener("abort", Hb)
        }
      }
    }
  },
  40584: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb
    });
    const Yb = {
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
  36843: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb,
      h: () => Vb
    });
    const Yb = "bedwarsQuickBuy",
      Vb = ["damage", "protection", "generator"]
  },
  42714: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb,
      d: () => Vb
    });
    const Yb = ["description", "label"];

    function Vb(bb) {
      const Lb = bb.type;
      return {
        type: Lb,
        params: bb[Lb]
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);