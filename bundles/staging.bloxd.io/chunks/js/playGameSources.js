export const id = 55;
export const ids = [55];
export const modules = {
  41205: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Qt,
      g: () => Kt,
      i: () => qt
    });
    const dt = 6e3;

    function qt(tt, jt) {
      return [Math.floor(tt[0] / jt) * jt, Math.floor(tt[1] / jt) * jt, Math.floor(tt[2] / jt) * jt]
    }

    function Kt(tt) {
      const jt = (null !== tt && void 0 !== tt ? tt : "").match(/-?\d+(?:\.\d+)?/g);
      return jt && jt.length >= 3 ? [Number(jt[0]), Number(jt[1]), Number(jt[2])] : null
    }

    function Wt(tt, jt) {
      return tt === jt ? String(tt) : `${tt}-${jt}`
    }

    function Dt(tt, jt, bt, dt) {
      const qt = [];
      let Kt = new Map;
      for (let Wt = tt[2]; Wt < tt[2] + jt; Wt++) {
        const Dt = new Map;
        let Qt = tt[0];
        for (; Qt < tt[0] + jt;) {
          const qt = dt(Qt, bt, Wt);
          let Ct = Qt;
          for (; Ct + 1 < tt[0] + jt && dt(Ct + 1, bt, Wt) === qt;) Ct++;
          if (null !== qt) {
            const tt = `${Qt} ${Ct} ${qt}`,
              jt = Kt.get(tt);
            jt ? (jt.z1 = Wt, Kt.delete(tt), Dt.set(tt, jt)) : Dt.set(tt, {
              x0: Qt,
              x1: Ct,
              z0: Wt,
              z1: Wt,
              name: qt
            })
          }
          Qt = Ct + 1
        }
        qt.push(...Kt.values()), Kt = Dt
      }
      return qt.push(...Kt.values()), qt.sort(((tt, jt) => tt.z0 - jt.z0 || tt.x0 - jt.x0)).map((tt => `x${Wt(tt.x0,tt.x1)} z${Wt(tt.z0,tt.z1)} ${tt.name}`))
    }

    function Qt(tt, jt, bt, qt) {
      let Kt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : dt;
      const Qt = [tt[0] + jt - 1, tt[1] + jt - 1, tt[2] + jt - 1],
        Ct = null !== qt && qt.every(((jt, bt) => Math.floor(jt) >= tt[bt] && Math.floor(jt) <= Qt[bt])),
        Jt = [`The chunk from ${tt.join(" ")} to ${Qt.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== qt && Jt.push(`The player's feet are at ${qt.map(Math.floor).join(" ")}, ${Ct?"in this chunk":"outside this chunk"}.`);
      const Vt = [];
      for (let dt = tt[1]; dt <= Qt[1]; dt++) {
        const qt = Dt(tt, jt, dt, bt).join("; "),
          Kt = Vt[Vt.length - 1];
        (null === Kt || void 0 === Kt ? void 0 : Kt.boxes) === qt ? Kt.to = dt : Vt.push({
          from: dt,
          to: dt,
          boxes: qt
        })
      }
      const pt = Vt.filter((tt => "" !== tt.boxes));
      0 === pt.length && Jt.push("It is all air.");
      let It = Jt.join("\n").length;
      for (const dt of pt) {
        const tt = `y${Wt(dt.from,dt.to)}: ${dt.boxes}`;
        if (It += tt.length + 1, It > Kt) {
          Jt.push(`Cut short: the layers from y${dt.from} up aren't shown, as there are too many blocks.`);
          break
        }
        Jt.push(tt)
      }
      return Jt.join("\n")
    }
  },
  9954: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => qt
    });
    var dt = bt(16);

    function qt() {
      return !dt.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  38413: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt,
      d: () => Kt,
      h: () => qt
    });
    const dt = [.25, .5, 1, 2, 4, 8, 16];

    function qt(tt, jt) {
      const bt = dt;
      let qt = bt.indexOf(tt);
      return -1 === qt && (qt = bt.findIndex((jt => jt >= tt)), -1 === qt && (qt = bt.length - 1)), "up" === jt ? bt[Math.min(qt + 1, bt.length - 1)] : bt[Math.max(qt - 1, 0)]
    }

    function Kt(tt) {
      return tt <= dt[0]
    }

    function Wt(tt) {
      return tt >= dt[dt.length - 1]
    }
  },
  38003: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt,
      g: () => Kt
    });
    let dt = !1;

    function qt() {
      return dt
    }

    function Kt(tt) {
      return dt !== tt && (dt = tt, !0)
    }
  },
  40508: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt
    });
    var dt = bt(19),
      qt = bt(2085);

    function Kt(tt) {
      let {
        taskId: jt,
        progress: bt
      } = tt;
      const dt = qt.e.get("_tasks");
      null !== dt && void 0 !== dt && dt[jt] && qt.e.apply({
        _tasks: {
          ...dt,
          [jt]: {
            ...dt[jt],
            progress: bt
          }
        }
      })
    }
    dt.k.subscribe("clientTaskProgress", (tt => {
      Kt(tt)
    }))
  },
  41179: (tt, jt, bt) => {
    bt.d(jt, {
      A: () => Jt,
      C: () => ot,
      e: () => It,
      i: () => nt,
      m: () => Ct,
      q: () => Vt,
      u: () => pt,
      v: () => Qt,
      x: () => Wt
    });
    var dt = bt(2085),
      qt = bt(19),
      Kt = bt(2089);
    const Wt = (0, Kt.m)((function() {
        var tt, jt, bt, qt;
        return {
          health: null !== (tt = dt.e.get("_health")) && void 0 !== tt ? tt : null,
          maxHealth: null !== (jt = dt.e.get("_totalMaxHealth")) && void 0 !== jt ? jt : null,
          shield: null !== (bt = dt.e.get("_shield")) && void 0 !== bt ? bt : null,
          maxShield: null !== (qt = dt.e.get("maxShield")) && void 0 !== qt ? qt : null
        }
      }), [], (0, Kt.l)("_health", "_totalMaxHealth", "_shield", "maxShield")),
      Dt = [{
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

    function Qt(tt, jt) {
      return Dt[(tt ? 2 : 0) + (jt ? 1 : 0)]
    }
    const Ct = (0, Kt.m)((function() {
      var tt;
      return null !== (tt = dt.e.get("_aura")) && void 0 !== tt ? tt : null
    }), [], (0, Kt.l)("_aura"));

    function Jt(tt) {
      return {
        watch: jt => (0, qt.o)("shotPlayer", (bt => {
          let {
            playerId: dt,
            damage: qt,
            wasCrit: Kt,
            distance: Wt
          } = bt;
          tt(dt) && jt({
            damage: qt,
            wasCrit: Kt,
            distance: Wt
          })
        }))
      }
    }

    function Vt(tt) {
      return (0, Kt.c)("chat", (jt => {
        let {
          serverChatMsgId: bt,
          worldCodeLineId: dt,
          content: qt,
          chatterEId: Kt,
          chatterObjectsToReplay: Wt
        } = jt;
        return {
          serverChatMsgId: null !== bt && void 0 !== bt ? bt : null,
          worldCodeLineId: null !== dt && void 0 !== dt ? dt : null,
          content: qt,
          author: Kt ? tt(Kt) : null,
          hiddenFromReplay: !0 === Wt
        }
      }))
    }
    const pt = (0, Kt.c)("chatRemoved");
    class It {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const bt = this.shown;
        return tt !== this.needed && (this.needed = tt, this.neededSince = jt, null === tt && (this.shown = null)), this.shown !== this.needed && jt - this.neededSince > 200 && (this.shown = this.needed), this.shown !== bt
      }
    }

    function Tt(tt) {
      return [{
        translationKey: `touchKeys:${tt}`
      }]
    }
    const nt = {
      open: Tt("open"),
      close: Tt("close"),
      milk: Tt("milk"),
      shear: Tt("shear"),
      tame: Tt("tame"),
      feed: Tt("feed"),
      ride: Tt("ride")
    };

    function ot(tt) {
      return [{
        translationKey: "touchKeys:tameWith"
      }, " ", {
        icon: tt
      }]
    }
  },
  37710: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt,
      f: () => Wt
    });
    var dt = bt(4512);
    let qt = null,
      Kt = null;

    function Wt() {
      return Kt ??= bt.e(242).then((() => bt(37589))).then((tt => {
        let {
          ITEM_SPRITES: jt,
          ITEM_SPRITES_WITHOUT_FILE: bt,
          ITEM_FILES_WITHOUT_SPRITE: Kt
        } = tt;
        qt = function(tt, jt, bt) {
          const qt = new Set,
            Kt = (0, dt.w)(jt);
          let Wt = 0;
          for (const [dt, Dt] of tt.entries()) dt === Kt[Wt] ? Wt++ : qt.add(Dt);
          if ("" !== bt)
            for (const Dt of bt.split(dt.t)) qt.add(Dt);
          return qt
        }(jt.split(dt.t), bt, Kt)
      }), (tt => {
        throw Kt = null, tt
      })), Kt
    }

    function Dt(tt) {
      var jt, bt;
      return null !== (jt = null === (bt = qt) || void 0 === bt ? void 0 : bt.has(tt)) && void 0 !== jt && jt
    }
  },
  41196: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => dt,
      c: () => Kt,
      f: () => qt
    });
    const dt = 128;

    function qt(tt, jt, bt, dt) {
      const qt = 2 * jt - 1,
        Kt = 1 - 2 * bt,
        Wt = tt(0) - qt * tt(3),
        Dt = tt(4) - qt * tt(7),
        Qt = tt(8) - qt * tt(11),
        Ct = tt(1) - Kt * tt(3),
        Jt = tt(5) - Kt * tt(7),
        Vt = tt(9) - Kt * tt(11);
      dt[0] = Dt * Vt - Qt * Jt, dt[1] = Qt * Ct - Wt * Vt, dt[2] = Wt * Jt - Dt * Ct;
      const pt = dt[0] * tt(3) + dt[1] * tt(7) + dt[2] * tt(11) < 0 ? -1 : 1,
        It = Math.hypot(dt[0], dt[1], dt[2]) * pt;
      return dt[0] /= It, dt[1] /= It, dt[2] /= It, dt
    }

    function Kt(tt, jt, bt, dt, qt, Kt) {
      const Wt = [Math.floor(jt[0]), Math.floor(jt[1]), Math.floor(jt[2])],
        Dt = [0, 0, 0],
        Qt = [1 / 0, 1 / 0, 1 / 0],
        Ct = [1 / 0, 1 / 0, 1 / 0];
      for (let pt = 0; pt < 3; pt++) Dt[pt] = Math.sign(bt[pt]), 0 !== Dt[pt] && (Ct[pt] = Math.abs(1 / bt[pt]), Qt[pt] = (Wt[pt] + (Dt[pt] > 0 ? 1 : 0) - jt[pt]) / bt[pt]);
      let Jt = 0,
        Vt = Math.abs(bt[0]) > Math.abs(bt[1]) ? 0 : 1;
      for (Math.abs(bt[2]) > Math.abs(bt[Vt]) && (Vt = 2); Jt <= dt;) {
        if (tt(Wt[0], Wt[1], Wt[2])) return qt[0] = Wt[0], qt[1] = Wt[1], qt[2] = Wt[2], Kt[0] = 0, Kt[1] = 0, Kt[2] = 0, Kt[Vt] = -Dt[Vt], !0;
        Vt = Qt[0] < Qt[1] ? 0 : 1, Qt[2] < Qt[Vt] && (Vt = 2), Jt = Qt[Vt], Wt[Vt] += Dt[Vt], Qt[Vt] += Ct[Vt]
      }
      return !1
    }
  },
  37885: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => St,
      g: () => Mt,
      k: () => lt,
      o: () => Rt,
      r: () => Bt
    });
    var dt = bt(269),
      qt = bt(75);
    const Kt = new(bt(37888).d)(new URL(bt.p + bt.u(3), bt.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Wt = bt(1775),
      Dt = bt(2299);
    const Qt = 1e4,
      Ct = 3e4;
    let Jt = null,
      Vt = null,
      pt = null,
      It = !1,
      Tt = 0;
    const nt = new Map;
    let ot = null;
    const rt = new Map,
      it = new Map;

    function Rt(tt) {
      const jt = new Promise(((jt, bt) => {
        const dt = new Image;
        dt.crossOrigin = "anonymous", dt.fetchPriority = "high", dt.onload = () => {
          jt(dt)
        }, dt.onerror = () => {
          bt(new Error(`A block icon's texture did not load: ${tt.slice(0,100)}`))
        }, dt.src = tt
      }));
      return (0, Dt.g)(jt)
    }

    function zt(tt) {
      var jt, bt;
      It || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${tt}`), It = !0, null === (jt = Jt) || void 0 === jt || jt.terminate(), Jt = null, Vt = null, rt.clear(), it.clear();
      for (const dt of nt.values()) dt(null);
      nt.clear(), null === (bt = ot) || void 0 === bt || bt()
    }

    function lt() {
      return null !== Vt
    }

    function Bt() {
      return pt ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === dt.e.ios_icon_worker_v1 && (0, qt.isWebKit)()) return;
        try {
          Jt = await async function() {
            return await Kt.ready(), Kt.start()
          }()
        } catch (Dt) {
          return void zt(`did not start (${String(Dt)})`)
        }
        let tt = () => {};
        const jt = new Promise((jt => {
          tt = jt
        }));
        Jt.onmessage = jt => {
          let {
            data: bt
          } = jt;
          if ("started" === bt.type) Vt = Jt, tt();
          else if ("failed" === bt.type) zt(`failed a draw (${bt.message})`);
          else {
            var dt, qt;
            null === (dt = nt.get(bt.id)) || void 0 === dt || dt(bt.url), nt.delete(bt.id), null === (qt = ot) || void 0 === qt || qt()
          }
        }, Jt.onerror = jt => {
          jt.preventDefault(), zt(`stopped (${jt.message||"its script did not load or run"})`), tt()
        };
        const bt = `did not start in ${Ct/1e3} s`;
        await (0, Wt.h)(jt, Ct, bt).catch((() => {
          zt(bt)
        }))
      }(), pt
    }

    function Yt() {
      if (null !== ot || 0 === nt.size) return;
      const tt = new Promise((tt => {
          ot = tt
        })),
        jt = `did not answer in ${Qt/1e3} s`;
      (0, Wt.h)(tt, Qt, jt).then((() => {
        ot = null, Yt()
      }), (() => {
        ot = null, zt(jt)
      }))
    }

    function Nt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      tt.postMessage(jt, bt)
    }

    function vt(tt, jt, bt, dt) {
      let qt = jt.get(bt);
      return void 0 === qt && (qt = dt().then((async jt => {
        let {
          image: bt,
          request: dt
        } = jt;
        try {
          const jt = await createImageBitmap(bt);
          Nt(tt, dt(jt), [jt])
        } catch (qt) {
          zt(`could not take an image (${String(qt)})`)
        }
      })), qt.catch((() => {
        jt.get(bt) === qt && jt.delete(bt)
      })), jt.set(bt, qt)), qt
    }
    async function Ot(tt, jt) {
      Bt();
      const bt = Vt;
      if (null === bt) return null;
      if (await tt(bt), Vt !== bt) return null;
      const dt = ++Tt;
      return new Promise((tt => {
        nt.set(dt, tt), Nt(bt, jt(dt)), Yt()
      }))
    }

    function St(tt, jt, bt) {
      return Ot((jt => Promise.all([tt.top, tt.left, tt.right].map((tt => function(tt, jt) {
        return vt(tt, rt, jt, (async () => ({
          image: await Rt(jt),
          request: tt => ({
            type: "texture",
            url: jt,
            bitmap: tt
          })
        })))
      }(jt, tt))))), (dt => ({
        type: "draw",
        id: dt,
        ...tt,
        size: jt,
        outlineWidth: bt
      })))
    }

    function Mt(tt, jt, bt, dt) {
      return Ot((bt => function(tt, jt, bt) {
        return vt(tt, it, jt, (async () => {
          const {
            texture: tt,
            ...dt
          } = await bt();
          return {
            image: await Rt(tt),
            request: tt => ({
              type: "model",
              name: jt,
              bitmap: tt,
              geometry: dt
            })
          }
        }))
      }(bt, tt, jt)), (jt => ({
        type: "drawModel",
        id: jt,
        name: tt,
        size: bt,
        outlineWidth: dt
      })))
    }
  },
  41175: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt
    });
    var dt = bt(2031);

    function qt(tt, jt, bt) {
      return (0, dt.m)(tt, jt) < bt
    }
  },
  9870: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt
    });
    var dt = bt(1283);

    function qt(tt, jt) {
      var bt, qt;
      try {
        const bt = (0, dt.d)();
        if ("function" === typeof bt) {
          const dt = new bt(tt, jt);
          if (dt.type === tt) return dt
        }
      } catch {}
      const Kt = document.createEvent("Event");
      return Kt.initEvent(tt, null !== (bt = null === jt || void 0 === jt ? void 0 : jt.bubbles) && void 0 !== bt && bt, null !== (qt = null === jt || void 0 === jt ? void 0 : jt.cancelable) && void 0 !== qt && qt), Kt
    }
  },
  40496: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Jt
    });
    var dt = bt(1246),
      qt = bt(1412),
      Kt = bt(16),
      Wt = bt(1390),
      Dt = bt(1403),
      Qt = bt(1600),
      Ct = bt(37959);

    function Jt(tt) {
      let {
        CK: jt,
        JK: bt
      } = tt;
      const Jt = null !== jt && void 0 !== jt ? jt : (0, Dt.e)().gameNameWithVariation;
      (0, dt.E)(Jt) && ((0, Ct.j)(), (0, Wt.Z)((() => {
        console.log("Received matchmaking order from game server to game", jt), (0, Kt.j)("inGameReplay"), (0, Qt.navigatePreserveSearch)((0, qt.e)(Jt, null !== bt && void 0 !== bt ? bt : void 0))
      }), "video_start"))
    }
  },
  40675: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt
    });
    var dt = bt(19),
      qt = bt(2116);

    function Kt(tt) {
      var jt, bt;
      const Kt = (0, qt.p)(null !== (jt = null === (bt = qt.y.toggleFreeCam) || void 0 === bt ? void 0 : bt[0]) && void 0 !== jt ? jt : null);
      dt.k.kC("showBottomMessage", {
        message: `Free Camera ${tt?"Enabled":"Disabled"}${Kt?` - Press ${Kt} to toggle`:""}`,
        timeoutLength: 2e3,
        type: "Warning"
      })
    }
  },
  40493: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Jt,
      h: () => Qt,
      k: () => Ct,
      l: () => Vt
    });
    var dt = bt(2063),
      qt = bt(19),
      Kt = bt(1461),
      Wt = bt(1290);
    const Dt = new Map;

    function Qt(tt, jt) {
      qt.k.kC("newUiRequest", {
        id: tt,
        clientParameters: jt
      }, !0)
    }

    function Ct(tt) {
      qt.k.kC("removeUiRequest", tt, !0);
      const jt = Dt.get(tt);
      jt && (jt.tearDownNotification(), Dt.delete(tt))
    }

    function Jt() {
      qt.k.kC("clearUiRequests");
      for (const tt of Dt.values()) tt.tearDownNotification();
      Dt.clear()
    }

    function Vt(tt, jt, bt, qt) {
      const Qt = "string" === typeof jt ? {
          translationKey: jt
        } : jt,
        Ct = Kt.NotificationProvider.showPromptPopup({
          title: Qt.translationKey,
          textOpts: {
            title: (0, Wt.h)(Qt.params, dt.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: bt,
          unlockPointerKey: "uiRequestPopup"
        });
      Dt.set(tt, Ct), Ct.getResult().then((jt => {
        Dt.delete(tt), "notificationTornDown" !== jt && qt(jt)
      }))
    }
  },
  41198: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Vt,
      g: () => pt
    });
    var dt = bt(182),
      qt = bt(41205);
    const Kt = 20;

    function Wt(tt) {
      return tt.map(Math.floor).join(" ")
    }

    function Dt(tt) {
      return null === tt.amount || 1 === tt.amount ? tt.name : `${tt.amount} ${tt.name}`
    }
    var Qt = bt(41211),
      Ct = bt(2085),
      Jt = bt(1403);

    function Vt(tt, jt) {
      if (!tt) return Qt.c;
      const bt = tt.playerFeet();
      if (!bt) return "The player isn't in the world yet, so no blocks can be seen.";
      const Kt = dt.e.VJ,
        Wt = (0, qt.i)(null !== jt && void 0 !== jt ? jt : bt, Kt),
        Dt = tt.chunkBlocks(Wt);
      return Dt ? (0, qt.d)(Wt, Kt, ((jt, bt, dt) => {
        const qt = Dt(jt, bt, dt);
        return 0 === qt ? null : tt.blockName(qt).split("|")[0]
      }), bt) : `The chunk from ${Wt.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${bt.map(Math.floor).join(" ")}.`
    }

    function pt(tt) {
      var jt, bt, dt;
      if (!tt) return Qt.f;
      const qt = tt.playerFeet();
      if (!qt) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: Vt,
        heldSlot: pt
      } = tt.inventory();
      return function(tt) {
        const jt = [];
        null !== tt.game && jt.push(`Game: ${tt.game}.`);
        const bt = null === tt.health ? "" : `, health ${Math.round(tt.health)}${null===tt.maxHealth?"":` of ${Math.round(tt.maxHealth)}`}`;
        jt.push(`The player (the creator) stands at ${Wt(tt.position)}${bt}, ${tt.creative?"in":"not in"} creative mode.`);
        const dt = tt.slots[tt.heldSlot];
        jt.push(dt ? `Holding (slot ${tt.heldSlot}): ${Dt(dt)}.` : `Holding nothing (slot ${tt.heldSlot} is empty).`);
        const qt = tt.slots.flatMap(((tt, jt) => tt ? [`slot ${jt}: ${Dt(tt)}`] : []));
        jt.push(qt.length > 0 ? `Inventory: ${qt.join(", ")}.` : "Inventory: empty.");
        const Qt = jt => Math.hypot(jt.position[0] - tt.position[0], jt.position[1] - tt.position[1], jt.position[2] - tt.position[2]),
          Ct = [...tt.nearby].sort(((tt, jt) => Qt(tt) - Qt(jt)));
        if (0 === Ct.length) jt.push("No other players or mobs are near enough to see.");
        else {
          jt.push("Near them, nearest first:");
          for (const tt of Ct.slice(0, Kt)) {
            const bt = "player" === tt.kind ? `player "${tt.name||"?"}"` : tt.name && tt.name !== tt.kind ? `${tt.kind} "${tt.name}"` : tt.kind,
              dt = Math.round(Qt(tt));
            jt.push(`- ${bt} at ${Wt(tt.position)}, ${dt} block${1===dt?"":"s"} away`)
          }
          Ct.length > Kt && jt.push(`- and ${Ct.length-Kt} more further away`)
        }
        return tt.droppedItems > 0 && jt.push(`${tt.droppedItems} dropped item${1===tt.droppedItems?" is":"s are"} on the ground nearby.`), jt.join("\n")
      }({
        game: null !== (jt = (0, Jt.e)().gameNameWithVariation) && void 0 !== jt ? jt : null,
        position: qt,
        health: null !== (bt = Ct.e.get("_health")) && void 0 !== bt ? bt : null,
        maxHealth: null !== (dt = Ct.e.get("_totalMaxHealth")) && void 0 !== dt ? dt : null,
        creative: !0 === Ct.e.get("creative"),
        heldSlot: pt,
        slots: Vt,
        nearby: tt.nearby(),
        droppedItems: tt.droppedItems()
      })
    }
  },
  42835: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      attachPlayGameSources: () => Ld,
      playGameSources: () => yd
    });
    var dt = bt(2063),
      qt = bt(42702),
      Kt = bt(5581),
      Wt = bt(42435),
      Dt = bt(42819),
      Qt = bt(41179),
      Ct = bt(19),
      Jt = bt(5593),
      Vt = bt(5589),
      pt = bt(42472),
      It = bt(42496),
      Tt = bt(42839),
      nt = bt(42483);
    (0, nt.m)(Jt.kc.Chat, (tt => {
      if (tt.payloadKind !== Vt.xc.Msgpack) return;
      const jt = function(tt) {
        if (null === tt || "object" !== typeof tt || !("content" in tt)) return null;
        const {
          chatMsgId: jt,
          worldCodeLineId: bt,
          content: dt,
          chatterEId: qt,
          chatterObjectsToReplay: Kt
        } = tt;
        return {
          serverChatMsgId: null !== jt && void 0 !== jt ? jt : void 0,
          worldCodeLineId: null !== bt && void 0 !== bt ? bt : void 0,
          content: dt,
          chatterEId: void 0 === qt || null === qt ? void 0 : String(qt),
          chatterObjectsToReplay: Kt
        }
      }((0, pt.b)(tt.payload));
      null !== jt && Ct.k.kC("chat", jt, !0)
    })), (0, nt.m)(Jt.kc.ChatRemoved, (tt => {
      if (tt.payloadKind === Vt.xc.Msgpack) {
        const {
          chatMsgId: jt
        } = (0, pt.b)(tt.payload);
        Ct.k.kC("chatRemoved", jt, !0)
      }
    }));
    const ot = {
        chatReceived: (0, Qt.q)((function(tt) {
          var jt, bt, dt;
          return {
            id: tt,
            name: null !== (jt = Tt.d.getName(tt)) && void 0 !== jt ? jt : null,
            local: (0, It.c)() === tt,
            profileEffect: null !== (bt = null === (dt = (0, Tt.g)(tt)) || void 0 === dt ? void 0 : dt.profileEffect) && void 0 !== bt ? bt : null
          }
        })),
        chatRemoved: Qt.u
      },
      rt = {
        sendChatMessage(tt) {
          var jt, bt;
          let {
            VW: dt,
            channelName: qt
          } = tt;
          return null !== (jt = null === (bt = (0, Wt.k)()) || void 0 === bt ? void 0 : bt.clientApi.sendChat(dt, qt)) && void 0 !== jt && jt
        }
      };
    var it = bt(182),
      Rt = bt(2085),
      zt = bt(42419),
      lt = bt(41175);
    const Bt = [0, 0, 0],
      Yt = {
        codeBlockClickable(tt) {
          var jt;
          const bt = (0, Wt.k)();
          if (null === bt || void 0 === bt || !bt.isSessionLive) return !1;
          const dt = bt.api;
          if (0 !== (zt.u.playerFlags(dt.apiView, 0) & zt.Nd.Crouching)) return !1;
          const qt = dt.queries.directorEntity(dt.localId) >= zt.zb.BYTES ? dt.memoryData(dt.scratch(), zt.zb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === qt) return !1;
          for (let Kt = 0; Kt < 3; Kt++) Bt[Kt] = zt.zb.feet(qt, 0, Kt);
          return Bt[1] += zt.zb.eyeHeight(qt, 0), (0, lt.d)(Bt, tt, null !== (jt = Rt.e.get("blockReach")) && void 0 !== jt ? jt : it.e.Co)
        }
      },
      Nt = {
        clickCodeBlock(tt) {
          var jt;
          null === (jt = (0, Wt.k)()) || void 0 === jt || jt.clickCodeBlock(tt)
        }
      };
    var vt = bt(42448),
      Ot = bt(42844),
      St = bt(1076),
      Mt = bt(40520),
      Ht = bt(5577),
      ct = bt(42456),
      st = bt(42442),
      mt = bt(42463);

    function et(tt) {
      if (null === tt) return null;
      const jt = [];
      for (const bt of tt) {
        const tt = Object.keys(bt)[0];
        if ("kj" === tt) {
          const {
            str: tt,
            style: dt,
            clickableUrl: qt
          } = bt.kj, Kt = Object.keys(tt)[0], Wt = tt[Kt];
          "string" !== Kt && "styledEntityName" !== Kt && "styledTranslatedText" !== Kt || jt.push({
            str: Wt,
            style: dt,
            clickableUrl: qt
          })
        } else jt.push(bt[tt])
      }
      return jt
    }
    const Ut = {
      screenPos(tt) {
        var jt, bt;
        return null !== (jt = null === (bt = (0, Wt.k)()) || void 0 === bt ? void 0 : bt.renderFrame.projectWorldPosToScreenPos(tt)) && void 0 !== jt ? jt : {
          x: 0,
          y: 0
        }
      }
    };
    let Gt = !1;

    function xt() {
      Gt || (Gt = !0, (0, nt.m)(Jt.kc.ProgressBarUpdate, (tt => {
        const jt = (0, mt.i)(tt);
        (0, mt.d)(jt) && Ct.k.kC("progressBarUpdate", jt, !0)
      })), (0, nt.m)(ct.z, (tt => {
        const jt = (0, mt.f)(ct.z, tt);
        jt && Ct.k.kC("middleScreenBarInitiate", {
          duration: jt.IK,
          TK: jt.TK,
          horizBarRemOffset: jt.nK
        }, !0)
      })), (0, nt.m)(Jt.kc.RemoveMiddleScreenBar, (() => {
        Ct.k.kC("middleScreenBarRemove")
      })), (0, nt.m)(ct.db, (tt => {
        const jt = (0, mt.f)(ct.db, tt);
        if (jt) {
          var bt;
          const tt = jt.Gj ? null === (bt = (0, Wt.k)()) || void 0 === bt ? void 0 : bt.renderFrame.projectDirectionToScreenPos(jt.Gj) : void 0;
          Ct.k.kC("sendHitmarker", {
            Uj: jt.Uj,
            screenPos: tt
          }, !0)
        }
      })), (0, nt.m)(ct.hb, (tt => {
        const jt = (0, mt.f)(ct.hb, tt);
        if (jt) {
          const {
            id: tt,
            position: bt,
            style: dt,
            Lj: qt,
            Aj: Kt
          } = jt;
          Ct.k.kC("setDirectionArrow", {
            id: tt,
            position: bt,
            style: dt,
            text: et(qt),
            Aj: Kt
          }, !0)
        }
      })), (0, nt.m)(ct.h, (tt => {
        const jt = (0, mt.f)(ct.h, tt);
        jt && Ct.k.kC("clearDirectionArrow", {
          id: jt.id
        }, !0)
      })), (0, nt.m)(ct.q, (tt => {
        const jt = (0, mt.f)(ct.q, tt);
        jt && Ct.k.kC("flyingMiddleMessage", {
          content: et(jt.FK),
          yK: jt.yK,
          LK: jt.LK
        }, !0)
      })), (0, nt.m)(Jt.kc.WorldVariation, (tt => {
        const jt = (0, mt.i)(tt);
        if ("string" === typeof jt) {
          const tt = jt === St.g ? null : {
            message: `Currently loaded as variation: ${jt}`,
            type: "Warning"
          };
          Ct.k.kC("showPermanentBottomMessage", tt, !0)
        }
      })), (0, nt.m)(ct.L, (tt => {
        const jt = (0, mt.f)(ct.L, tt);
        jt && function(tt, jt) {
          const {
            type: bt,
            params: dt
          } = (0, Mt.c)(jt), qt = {
            ...dt
          };
          for (const Kt of Mt.b) qt[Kt] && (qt[Kt] = et(qt[Kt]));
          Ht.e.queueQTE(tt, bt, qt).getResult().then((jt => {
            var bt;
            "boolean" === typeof jt && (null === (bt = (0, Wt.k)()) || void 0 === bt || bt.send(st.c.QteResponse, {
              qteId: tt,
              qteResponse: jt
            }))
          }))
        }(jt.id, jt.oK)
      })), (0, nt.m)(ct.Y, (tt => {
        const jt = (0, mt.f)(ct.Y, tt);
        "number" === typeof jt && Ht.e.cancelQTE(jt)
      })), (0, nt.g)((() => {
        Ht.e.reset()
      })), (0, nt.i)((() => {
        Ht.e.reset()
      })), (0, nt.m)(Jt.kc.EditItemCraftingRecipes, (tt => {
        const jt = (0, mt.i)(tt);
        (0, mt.d)(jt) && Ct.k.kC("craftingRecipesEdited", {
          itemName: jt.craftingRecipeItemName,
          recipesForItem: jt.recipesForItem
        })
      })), (0, nt.m)(ct.U, (tt => {
        const jt = (0, mt.f)(ct.U, tt);
        jt && Ct.k.kC("craftingRecipesEdited", {
          itemName: jt.aj,
          recipesForItem: []
        })
      })))
    }
    var ht = bt(16);
    const Zt = [{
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

    function Pt(tt) {
      return zt.u.playerFlags(tt.api.apiView, 0)
    }
    const ut = {
        freeCamera: (0, It.b)((tt => () => {
          const jt = tt.isSessionLive && 0 !== (Pt(tt) & zt.Nd.FreeCamMoves),
            bt = tt.freeCameraAllowed() && null === ht.e.get("scriptedCameraFacing");
          return Zt[(bt ? 2 : 0) + (jt ? 1 : 0)]
        }), Zt[0], (tt => (0, Kt.o)(tt)))
      },
      gt = {
        setFreeCameraMovesFly: tt => {
          var jt;
          null === (jt = (0, Wt.k)()) || void 0 === jt || jt.setFreeCameraMovesFly(tt)
        }
      },
      Xt = {
        freeCameraPos: () => {
          const tt = (0, Wt.k)();
          return null !== tt && void 0 !== tt && tt.isSessionLive && tt.renderFrame.hasView && 0 !== (Pt(tt) & zt.Nd.FreeCam) ? tt.renderFrame.cameraPosition : null
        }
      };
    var Et = bt(40675);
    let Ft = !1,
      yt = !1;

    function Lt() {
      const tt = (0, Wt.k)();
      if (null === tt || void 0 === tt || !tt.isSessionLive) return void(Ft = !1);
      const jt = 0 !== (zt.u.playerFlags(tt.api.apiView, 0) & zt.Nd.FreeCam);
      jt !== Ft && (Ft = jt, (0, Et.b)(jt))
    }
    var kt = bt(348),
      ft = bt(38485),
      wt = bt(2089);
    var At = bt(42849),
      tj = bt(42489);
    const jj = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let bj = "off";

    function dj(tt) {
      var jt;
      return null === tt ? null : {
        label: null !== (jt = (0, At.c)(tt, "interactionPrompt")) && void 0 !== jt ? jt : null
      }
    }
    const qj = new Map([
      [zt.Dc.Open, {
        label: Qt.i.open
      }],
      [zt.Dc.Close, {
        label: Qt.i.close
      }],
      [zt.Dc.Milk, {
        label: Qt.i.milk
      }],
      [zt.Dc.Shear, {
        label: Qt.i.shear
      }],
      [zt.Dc.Tame, {
        label: Qt.i.tame
      }],
      [zt.Dc.Feed, {
        label: Qt.i.feed
      }],
      [zt.Dc.Ride, {
        label: Qt.i.ride
      }]
    ]);
    class Kj {
      constructor() {
        this.target = jj, this.WD = zt.kd, this.optionName = null, this.pickaxe = new Qt.e
      }
      read(tt) {
        var jt;
        const bt = zt.u.targetBlockId(tt.api.apiView, 0);
        bt !== this.WD && (this.WD = bt, this.optionName = bt === zt.kd ? null : `${tt.tables.getMetaInfo(bt).rootName}CrosshairText`);
        const dt = null === this.optionName ? null : null !== (jt = tt.tables.getClientOption(this.optionName)) && void 0 !== jt ? jt : null;
        this.pickaxe.update(function(tt, jt) {
          var bt, dt, qt;
          if (0 === (zt.u.playerFlags(tt.api.apiView, 0) & zt.Nd.Breaking) || jt === zt.kd || 0 === jt) return null;
          const {
            tables: Kt
          } = tt;
          if (!0 === Kt.getClientOption("creative")) return null;
          const Wt = Kt.nameOfId(jt),
            Dt = null === (bt = tt.items.ED()) || void 0 === bt ? void 0 : bt.name,
            Qt = null !== (dt = Kt.getItemStat(Wt, "harvestLevel")) && void 0 !== dt ? dt : 0;
          return (0, kt.Jc)({
            blockHarvestType: Kt.getDefaultItemStat(Wt, "harvestType"),
            blockHarvestLevel: Kt.getDefaultItemStat(Wt, "harvestLevel"),
            harvestLevel: Qt,
            heldToolType: void 0 === Dt ? void 0 : Kt.getDefaultItemStat(Dt, "harvests"),
            heldToolLevel: void 0 === Dt ? void 0 : Kt.getDefaultItemStat(Dt, "level")
          }) && null !== (qt = ft.s[Qt]) && void 0 !== qt ? qt : null
        }(tt, bt)), tt.watchPromptPick(bj);
        const qt = "touch" === bj ? function(tt) {
          var jt;
          const bt = tt.interactLabel;
          return bt === zt.Dc.Entity ? dj(tt.promptEntity) : bt === zt.Dc.TameWith ? {
            label: (0, Qt.C)(tt.tables.nameOfId(tt.interactIcon))
          } : null !== (jt = qj.get(bt)) && void 0 !== jt ? jt : null
        }(tt) : dj(tt.promptEntity);
        return this.target = (0, wt.n)(this.target, {
          interactPrompt: qt,
          blockText: dt,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let Wj = null;
    const Dj = {
      current: () => {
        var tt, jt;
        return null !== (tt = null === (jt = Wj) || void 0 === jt ? void 0 : jt.target) && void 0 !== tt ? tt : jj
      },
      watch: tt => {
        const jt = new Kj;
        Wj = jt;
        const bt = (0, It.d)((bt => {
          let dt = jt.read(bt);
          tt(dt);
          const qt = (0, Kt.s)((() => {
            const qt = jt.read(bt);
            qt !== dt && (dt = qt, tt(qt))
          }));
          return () => {
            qt(), bt.watchPromptPick("off")
          }
        }));
        return () => {
          bt(), Wj === jt && (Wj = null)
        }
      }
    };
    let aj = 0,
      Qj = 0;
    const Cj = {
        health: Qt.x,
        aura: Qt.m,
        hotbar: tj.c.states.hotbar,
        heldItemAim: tj.c.states.heldItemAim,
        crouching: (0, It.b)((tt => function(tt) {
          const jt = () => 0 !== (zt.u.playerFlags(tt.apiView, 0) & zt.Nd.Crouching);
          return {
            current: jt,
            watch(tt) {
              let bt = jt();
              return (0, Kt.o)((() => {
                const dt = jt();
                dt !== bt && (bt = dt, tt(dt))
              }))
            }
          }
        }(tt.api).current), !1, (tt => (0, Kt.o)(tt))),
        flight: (0, It.b)((tt => () => function(tt) {
          const jt = zt.u.playerFlags(tt.apiView, 0);
          return (0, Qt.v)(0 !== (jt & zt.Nd.CanFly), 0 !== (jt & zt.Nd.Flying))
        }(tt.api)), (0, Qt.v)(!1, !1), (tt => (0, Kt.o)(tt))),
        gliderBoostFuel: (0, It.b)((tt => () => zt.u.gliderBoostFuel(tt.api.apiView, 0)), 0, (tt => (0, Kt.o)(tt))),
        crosshairTarget: Dj
      },
      Jj = {
        hotbarSlotRequested: tj.c.events.hotbarSlotRequested,
        hotbarScrolled: tj.c.events.hotbarScrolled,
        numberKeyPressed: tj.c.events.numberKeyPressed,
        shotDamageToShow: (0, Qt.A)((tt => !0 === (0, At.c)(tt, "showDamageAmounts")))
      },
      Vj = {
        selectHotbarSlot: tj.c.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: tt => {
          bj = tt
        }
      },
      pj = {
        momentumFrac: function() {
          var tt, jt, bt;
          const dt = (0, Wt.k)(),
            qt = performance.now(),
            Kt = null === dt || void 0 === dt || null === (tt = dt.items.ED()) || void 0 === tt || null === (jt = tt.attributes) || void 0 === jt || null === (bt = jt.customAttributes) || void 0 === bt ? void 0 : bt.enchantments;
          return aj = null !== dt && null !== Kt && void 0 !== Kt && Kt.Momentum ? 0 !== (zt.u.playerFlags(dt.api.apiView, 0) & zt.Nd.Breaking) ? Math.max(0, zt.u.momentumFrac(dt.api.apiView, 0)) : Math.max(0, aj - (qt - Qj) / 1500) : 0, Qj = qt, aj
        }
      };
    var Ij = bt(42426);
    const Tj = {
      lobbyManage(tt) {
        var jt;
        null === (jt = (0, Wt.k)()) || void 0 === jt || jt.send(st.c.LobbyManage, tt)
      }
    };
    var nj = bt(1261),
      oj = bt(38003),
      rj = bt(9954),
      ij = bt(1745),
      Rj = bt(3329),
      zj = bt(5596);
    let lj = !1;

    function Bj(tt) {
      lj = tt
    }

    function Yj() {
      "inGame" !== ht.e.get("gameState") || (0, ij.v)() || Ct.k.kC("ctrlCrouchWithoutFullscreen")
    }
    let Nj = !1;
    const vj = {
        OpenEmoteWheel: () => {
          Bj(!0), Nj = !0, queueMicrotask((() => {
            Nj && (Nj = !1, Ct.k.kC("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          Ct.k.kC("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, oj.d)() || Ct.k.kC("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, oj.d)() || Ct.k.kC("XKeyPressed")
        },
        CtrlCrouch: Yj,
        "primary-fire": () => {
          Ct.k.kC("mouseState", {
            fD: nj.c.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          Ct.k.kC("mouseState", {
            fD: nj.c.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          Ct.k.kC("mouseState", {
            fD: nj.c.TouchDownLong,
            isDown: !0
          })
        }
      },
      Oj = {
        OpenEmoteWheel: () => {
          Bj(!1), Nj ? (Nj = !1, (0, rj.b)() || Ct.k.kC("requestEmoteWheelHoldOpen")) : Ct.k.kC("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: Yj,
        "primary-fire": () => {
          Ct.k.kC("mouseState", {
            fD: nj.c.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          Ct.k.kC("mouseState", {
            fD: nj.c.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          Ct.k.kC("mouseState", {
            fD: nj.c.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let Sj = !1;

    function Mj() {
      Sj || (Sj = !0, (0, zj.k)((tt => {
        if ((0, qt.b)()) return;
        const jt = (0, zj.h)(tt) ? "primary-fire" : tt.action;
        var bt;
        if (tt.down) {
          if (0 === (tt.flags & Rj.b.Synthetic)) {
            var dt;
            null === (dt = vj[jt]) || void 0 === dt || dt.call(vj)
          }
        } else null === (bt = Oj[jt]) || void 0 === bt || bt.call(Oj)
      })))
    }
    var Hj = bt(331),
      cj = bt(75),
      sj = bt(27),
      mj = bt(42724),
      ej = bt(1403),
      Uj = bt(3356);
    let Gj = !1;
    const xj = {
      sendCodeCollab(tt) {
        var jt;
        null === (jt = (0, Wt.k)()) || void 0 === jt || jt.send(st.c.CodeCollab, (0, st.m)(tt), (0, Uj.g)(tt))
      }
    };
    var hj = bt(40580),
      Zj = bt(9870);
    let Pj = null,
      uj = !1,
      gj = null;

    function Xj() {
      return "inGame" === ht.e.get("gameState") && !(0, oj.d)()
    }
    const Ej = {
        OpenInventory: tt => {
          (0, ij.B)(tt, "inventory", (0, Ij.o)())
        },
        OpenShop: tt => {
          Pj && Xj() && (0, ij.z)(tt, Hj.t.SHOP, !Pj.shopIsEmpty(Rt.e.get("shopInfo")))
        },
        OpenLobbyLeaderboard: tt => {
          var jt, bt;
          Xj() && (0, ij.E)(tt, (0, hj.b)({
            lobbyLeaderboardInfo: Rt.e.get("lobbyLeaderboardInfo"),
            lobbyManage: Rt.e.get("lobbyManage")
          }), null !== (jt = null === (bt = Pj) || void 0 === bt ? void 0 : bt.getClientGameLeaderboardKey()) && void 0 !== jt ? jt : null)
        },
        OpenTasksAndLeaderboard: tt => {
          var jt;
          const bt = null === (jt = Pj) || void 0 === jt ? void 0 : jt.getClientGameMapKey();
          bt ? (0, ij.F)(tt, !0, bt) : (0, ij.B)(tt, "retentionFeatures", !(!Rt.e.get("_tasks") && !Rt.e.get("_availableLeaderboards")))
        },
        OpenInviteLink: tt => {
          (0, ij.B)(tt, "inviteLink", cj.featureFlags.canUseInviteLinks)
        },
        OpenCodeEditor: tt => {
          Xj() && function(tt) {
            const jt = (0, Wt.k)(),
              bt = null !== jt && void 0 !== jt && jt.isSessionLive ? jt.api : null,
              dt = bt ? bt.zB(bt.localId) : null;
            (0, ij.F)(tt, null !== dt && (0, Uj.d)((0, ej.e)()), (() => {
              (0, Uj.h)(dt)
            }))
          }(tt)
        },
        HideUi: () => {
          Ct.k.kC("showUi", !1)
        }
      },
      Fj = {
        HideUi: () => {
          Ct.k.kC("showUi", !0)
        }
      };

    function yj() {
      uj || (uj = !0, bt.e(183).then((() => bt(64626))).then((tt => {
        Pj = tt
      }), (tt => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", tt)
      })), (0, mj.B)((tt => {
        tt || !(0, mj.l)() || (0, cj.isMobile)() || !sj.f.getItem("disableFullscreen") || (0, ij.u)() || ht.e.set({
          openEverythingMenuName: Hj.t.SETTINGS
        })
      })), (0, zj.k)((tt => {
        let {
          action: jt,
          down: bt,
          press: dt
        } = tt;
        var Kt, Wt;
        (0, qt.b)() || (bt ? null === (Kt = Ej[jt]) || void 0 === Kt || Kt.call(Ej, function(tt) {
          var jt;
          if (0 === tt || (null === (jt = gj) || void 0 === jt ? void 0 : jt.press) !== tt) {
            const jt = {
              press: tt,
              event: (0, Zj.e)("inputAction")
            };
            gj = jt, queueMicrotask((() => {
              gj === jt && (gj = null)
            }))
          }
          return gj.event
        }(dt)) : null === (Wt = Fj[jt]) || void 0 === Wt || Wt.call(Fj))
      })))
    }
    var Lj = bt(40508),
      kj = bt(40496),
      fj = bt(40493);
    const wj = {
      completeTask(tt) {
        var jt;
        null === (jt = (0, Wt.k)()) || void 0 === jt || jt.send(st.c.CompleteTask, (0, st.n)(tt))
      },
      setServerCookie(tt) {
        var jt;
        let {
          key: bt,
          value: dt
        } = tt;
        null === (jt = (0, Wt.k)()) || void 0 === jt || jt.send(st.c.GeneralCookieSet, (0, st.u)({
          JC: bt,
          VC: dt
        }))
      },
      answerUiRequest(tt) {
        var jt;
        let {
          id: bt,
          KC: dt
        } = tt;
        null === (jt = (0, Wt.k)()) || void 0 === jt || jt.send(st.c.UiRequestResp, (0, st.S)({
          rW: bt,
          iW: dt,
          RW: 5
        }))
      },
      chooseRewardedAd(tt) {
        var jt;
        let {
          id: bt,
          KC: dt
        } = tt;
        null === (jt = (0, Wt.k)()) || void 0 === jt || jt.send(st.c.UiRequestResponded, (0, st.P)({
          id: bt,
          KC: dt
        }))
      },
      requestLeaderboard(tt) {
        var jt;
        let {
          category: bt,
          timeframe: dt,
          seeTop: qt
        } = tt;
        null === (jt = (0, Wt.k)()) || void 0 === jt || jt.send(st.c.LeaderboardRequest, {
          category: bt,
          timeframe: dt,
          seeTop: qt
        })
      }
    };
    let Aj = !1;
    const tb = it.e.Do / 2,
      jb = [tb, -tb, -tb, -tb, tb, tb, -tb, tb],
      bb = [0, 0, 0];

    function db(tt, jt, bt) {
      for (let dt = 0; dt < tt.length; dt += 2)
        if (tt[dt] === jt && tt[dt + 1] === bt) return !0;
      return !1
    }
    const qb = {
      blocksStandingOn: function() {
        const tt = (0, Wt.k)();
        if (null === tt) return [];
        const {
          api: jt,
          chunks: bt,
          tables: dt
        } = tt;
        if (!jt.readPosition(jt.localId, bb)) return [];
        const [qt, Kt, Dt] = bb, Qt = Math.ceil(Kt) - 1, Ct = [], Jt = [];
        for (let Wt = 0; Wt < jb.length; Wt += 2) {
          const tt = qt + jb[Wt],
            jt = Dt + jb[Wt + 1];
          if (Number.isInteger(tt) || Number.isInteger(jt)) continue;
          const Kt = Math.floor(tt),
            Vt = Math.floor(jt);
          if (db(Jt, Kt, Vt)) continue;
          const pt = bt.WD(Kt, Qt, Vt);
          dt.isSolidBlockId(pt) && (Jt.push(Kt, Vt), Ct.push(dt.nameOfId(pt)))
        }
        return Ct
      },
      dropAhead: function() {
        const tt = (0, Wt.k)();
        return null !== tt && 0 !== (zt.u.playerFlags(tt.api.apiView, 0) & zt.Nd.DropAhead)
      }
    };
    var Kb = bt(38413),
      Wb = bt(40563),
      Db = bt(1461),
      ab = bt(42503);
    const Qb = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      Cb = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function Jb() {
      const tt = new Set;
      return {
        add: jt => (tt.add(jt), () => {
          tt.delete(jt)
        }),
        fire() {
          for (const jt of tt) jt()
        }
      }
    }
    const Vb = Object.freeze([]);

    function pb(tt, jt) {
      let bt, {
        rereads: dt,
        followLocalId: qt
      } = jt;
      const Wt = () => (bt = (0, wt.n)(bt, tt()), bt);
      return {
        current: Wt,
        watch(tt) {
          const jt = (0, Tt.b)((jt => {
            dt(jt) && tt(Wt())
          }));
          if (!qt) return jt;
          let bt = (0, It.c)();
          const Dt = (0, Kt.s)((() => {
            const jt = (0, It.c)();
            jt !== bt && (bt = jt, tt(Wt()))
          }));
          return () => {
            jt(), Dt()
          }
        }
      }
    }
    const Ib = {
        players: pb((function() {
          const tt = Tt.d.ids(),
            jt = {};
          for (const Kt of tt) {
            var bt, dt, qt;
            jt[Kt] = {
              name: null !== (bt = Tt.d.getName(Kt)) && void 0 !== bt ? bt : null,
              ranks: null !== (dt = Tt.d.getSetting(Kt, "ranks")) && void 0 !== dt ? dt : Vb,
              cosmetics: null !== (qt = (0, Tt.g)(Kt)) && void 0 !== qt ? qt : null
            }
          }
          return {
            ids: tt,
            byId: jt,
            localId: (0, It.c)()
          }
        }), {
          rereads: tt => "roster" !== tt.kind || tt.members || tt.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: pb((function() {
          const tt = {};
          for (const qt of Tt.d.ids()) {
            var jt, bt, dt;
            tt[qt] = {
              colour: null !== (jt = Tt.d.getSetting(qt, "colorInLobbyLeaderboard")) && void 0 !== jt ? jt : null,
              values: null !== (bt = Tt.d.getSetting(qt, "lobbyLeaderboardValues")) && void 0 !== bt ? bt : null,
              tags: null !== (dt = Tt.d.getSetting(qt, "lobbyLeaderboardTags")) && void 0 !== dt ? dt : null
            }
          }
          return tt
        }), {
          rereads: function(tt) {
            if ("roster" !== tt.kind) return "reset" === tt.kind;
            const {
              members: jt,
              settings: bt
            } = tt;
            return jt || bt.has("colorInLobbyLeaderboard") || bt.has("lobbyLeaderboardValues") || bt.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      Tb = {
        cosmeticsUpdated: {
          watch: tt => (0, Tt.b)((jt => {
            if ("cosmetics" !== jt.kind) return;
            const bt = (0, It.c)();
            tt(jt.updates.map((tt => {
              let {
                Dq: jt,
                aq: dt,
                Qq: qt
              } = tt;
              return {
                local: jt === bt,
                aq: dt,
                Qq: qt
              }
            })))
          }))
        }
      };
    var nb = bt(4024),
      ob = bt(1880),
      rb = bt(684),
      ib = bt(42777);
    let Rb = !1,
      zb = null;
    const lb = {
      setShopOpen(tt) {
        var jt;
        null === (jt = (0, Wt.k)()) || void 0 === jt || jt.send(st.c.ShopMenuChanged, (0, st.K)(tt))
      },
      buyShopItem(tt) {
        var jt;
        let {
          categoryKey: bt,
          itemKey: dt,
          userInput: qt
        } = tt;
        null === (jt = (0, Wt.k)()) || void 0 === jt || jt.send(st.c.ItemBought, {
          categoryKey: bt,
          itemKey: dt,
          shopVersion: Rt.e.get("_shopVersion"),
          userInput: qt
        })
      }
    };
    let Bb = !1;
    var Yb = bt(5609);
    const Nb = Rj.s.LookFrozen | Rj.s.ClicksSuppressed;

    function vb(tt, jt) {
      var bt;
      null !== (bt = (0, Wt.k)()) && void 0 !== bt && bt.send(tt, jt) || console.warn(`[bloxd-wasm-client] message ${tt} not sent: no live game or the core's command ring is full`)
    }(0, nt.m)(ct.ib, (tt => {
      const jt = (0, mt.f)(ct.ib, tt);
      void 0 !== jt && Ct.k.kC("setDiscordReportKey", jt)
    }));
    const Ob = {
      ignorePlayer(tt) {
        vb(st.c.IgnoreUser, (0, st.w)({
          bC: tt
        }))
      },
      reportPlayer(tt) {
        let {
          playerId: jt,
          chatMsgId: bt,
          contextChatMsgIds: dt,
          policy: qt,
          details: Kt
        } = tt;
        vb(st.c.UserReport, (0, st._)({
          MC: jt,
          HC: bt,
          policy: qt,
          DD: Kt,
          cC: dt
        }))
      },
      reportWorldCodeChat(tt) {
        let {
          chatMsgId: jt,
          policy: bt,
          details: dt
        } = tt;
        vb(st.c.UserReport, (0, st._)({
          MC: "",
          HC: jt,
          policy: bt,
          DD: dt,
          cC: []
        }))
      },
      requestDiscordReportKey(tt) {
        vb(st.c.ReqDiscordReportKey, (0, st.F)(tt))
      },
      reportLobbyOrGame(tt) {
        let {
          target: jt,
          policy: bt,
          details: dt
        } = tt;
        "customGame" === jt ? vb(st.c.CustomGameReport, (0, st.q)({
          policy: bt,
          DD: dt
        })) : vb(st.c.LobbyReport, (0, st.x)({
          policy: bt,
          DD: dt
        }))
      },
      updateMyCosmetic(tt) {
        vb(st.c.UpdateMyCosmetic, (0, st.Y)(tt))
      },
      holdEmoteWheel(tt) {
        !tt || lj ? (0, Yb.i)(Nb, tt ? Nb : 0) : Ct.k.kC("requestEmoteWheelHoldRelease")
      }
    };
    var Sb = bt(42856),
      Mb = bt(5751),
      Hb = bt(41196);
    const cb = [0, 0, 0],
      sb = [0, 0, 0],
      mb = [0, 0, 0],
      eb = {
        blockAtViewPoint(tt) {
          let {
            x: jt,
            y: bt
          } = tt;
          const dt = (0, Wt.k)();
          if (null === dt || void 0 === dt || !dt.renderFrame.hasView) return null;
          const {
            renderFrame: qt,
            clientApi: Kt,
            api: Dt
          } = dt;
          let Qt = 0;
          return (0, Hb.c)(((tt, jt, bt) => (Qt = Kt.getBlockId(tt, jt, bt), 0 !== Qt)), qt.cameraPosition, (0, Hb.f)((tt => zt.u.viewProj(Dt.apiView, 0, tt)), jt, bt, cb), Hb.b, sb, mb) ? {
            pos: [sb[0], sb[1], sb[2]],
            normal: [mb[0], mb[1], mb[2]],
            name: (0, Mb.e)(Qt)
          } : null
        }
      },
      Ub = {
        setBlockHighlight(tt) {
          var jt;
          null === (jt = (0, Wt.k)()) || void 0 === jt || jt.setBlockHighlight(tt)
        }
      };
    var Gb = bt(2067),
      xb = bt(42759),
      hb = bt(42864),
      Zb = bt(2103),
      Pb = bt(37885),
      ub = bt(242);
    const gb = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      Xb = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * gb.fallbackRem,
        asked: new Set
      },
      Eb = 2e3,
      Fb = 4;
    let yb = [],
      Lb = !1,
      kb = !1,
      fb = !1;
    const wb = new Set,
      Ab = [];
    let td = 0,
      jd = null;

    function bd() {
      return Lb && (0, Pb.k)()
    }

    function dd() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dt.gameBridge.latest("inventory");
      if (fb && !kb) {
        for (const bt of tt.player) {
          var jt;
          if (null !== bt) qd(null !== (jt = bt.icon) && void 0 !== jt ? jt : bt.name, gb)
        }
        for (const tt of [...zt.J, ...yb]) qd(tt, Xb);
        Wd()
      }
    }

    function qd(tt, jt) {
      jt.asked.has(tt) || wb.has(tt) || ("model" === dt.gameBridge.lookup("itemIcon", tt).kind ? (jt.asked.add(tt), Ab.push({
        name: tt,
        slot: jt
      })) : wb.add(tt))
    }

    function Kd(tt) {
      yb = tt, dd()
    }

    function Wd() {
      !fb || kb || null !== jd || 0 === Ab.length || td >= Fb || (jd = (0, ub.c)((() => {
        jd = null;
        const tt = Ab.shift();
        void 0 !== tt && fb && (td++, async function(tt, jt) {
          var bt, qt;
          if (await (0, Pb.r)(), !fb) return void jt.asked.delete(tt);
          if (!(0, Pb.k)()) return void(kb = !0);
          const Kt = window.devicePixelRatio,
            Wt = null !== (bt = null === (qt = document.querySelector(jt.icon)) || void 0 === qt ? void 0 : qt.getBoundingClientRect().width) && void 0 !== bt ? bt : 0,
            Dt = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            Qt = Math.round((Wt > 0 ? Wt : jt.fallbackRem * Dt) * Kt);
          try {
            await dt.gameBridge.query("blockIcon", {
              name: tt,
              size: Qt,
              lineWidth: (0, Zb.c)(Kt)
            }) || jt.asked.delete(tt)
          } catch {
            jt.asked.delete(tt)
          }
        }(tt.name, tt.slot).finally((() => {
          td--, Wd()
        })), Wd())
      }), {
        timeoutMs: Eb
      }))
    }
    var Dd = bt(5251),
      Qd = bt(5217),
      Cd = bt(42869),
      Jd = bt(4507),
      Vd = bt(4512);
    let pd = null,
      Id = null;

    function Td(tt) {
      const jt = tt.startsWith(Vd.h),
        [bt, dt = bt, qt = bt] = (jt ? tt.slice(Vd.h.length) : tt).split(Vd.g);
      return {
        top: bt,
        left: dt,
        right: qt,
        half: jt
      }
    }

    function nd(tt) {
      const jt = null === pd ? void 0 : (0, Jd.b)(tt),
        bt = void 0 === jt ? 0 : pd.codes[jt];
      return 0 === bt ? void 0 : pd.pool[bt - 1]
    }
    var od = bt(4504),
      rd = bt(5204),
      Rd = bt(5246),
      zd = bt(37701),
      ld = bt(37707);
    const Bd = "item:";
    let Yd = null,
      Nd = null,
      vd = null,
      Od = null,
      Sd = !1,
      Md = !1;

    function Hd() {
      return Md || (Md = !0, (0, Rd.l)().then((tt => {
        tt && (0, Gb.b)()
      }))), vd ??= Promise.all([(0, od.e)(), (Id ??= bt.e(1).then((() => bt(64637))).then((tt => {
        let {
          BLOCK_FACE_RUNS: jt,
          BLOCK_FACES: bt,
          MAX_FACE_ITEM_ID: dt
        } = tt;
        pd = {
          codes: (0, Vd.y)(jt, dt + 1),
          pool: bt.split(Vd.t).map(Td)
        }
      }), (tt => {
        throw Id = null, tt
      })), Id), (0, ld.d)(), bt.e(225).then((() => bt(35472)))]).then((tt => {
        let [, , jt, bt] = tt;
        jt.followBundledTextures(), Yd = jt, Nd = bt, (0, Gb.b)()
      }), (tt => {
        vd = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", tt)
      })), vd
    }

    function cd(tt) {
      var jt, bt;
      return null !== (jt = null === (bt = (0, zd.e)()) || void 0 === bt ? void 0 : bt.textureUrl(tt)) && void 0 !== jt ? jt : Yd.itemSpriteUrl(tt)
    }

    function sd(tt) {
      var jt, bt;
      return null !== (jt = null === (bt = (0, zd.e)()) || void 0 === bt ? void 0 : bt.textureUrl(tt)) && void 0 !== jt ? jt : Yd.blockTextureUrl(tt)
    }

    function md(tt) {
      var jt;
      return null !== (jt = (0, od.b)(tt)) && void 0 !== jt ? jt : tt
    }

    function ed(tt, jt) {
      var bt, dt, qt;
      return null !== (bt = null !== (dt = null !== (qt = sd(tt)) && void 0 !== qt ? qt : null === jt || void 0 === jt ? void 0 : jt.rotated[tt]) && void 0 !== dt ? dt : null === jt || void 0 === jt ? void 0 : jt.animated[tt]) && void 0 !== bt ? bt : Yd.notFoundUrl()
    }

    function Ud(tt) {
      return void 0 !== (0, Jd.b)(tt) ? tt : /^[1-9][0-9]*$/.test(tt) ? (0, Jd.c)(Number(tt)) : void 0
    }

    function Gd(tt) {
      var jt;
      if (tt.startsWith(Bd)) {
        var bt;
        const jt = (0, od.b)(tt.slice(5));
        return null !== (bt = void 0 === jt ? null : cd(jt)) && void 0 !== bt ? bt : Yd.notFoundUrl()
      }
      return null !== (jt = Yd.particleUrl(tt)) && void 0 !== jt ? jt : Yd.notFoundUrl()
    }

    function xd(tt, jt) {
      return "StairsBlock" === tt ? tt : jt ? "SlabBlock" : "CubeBlock"
    }
    const hd = {
        async blockIcon(tt) {
          var jt;
          let {
            name: dt,
            size: qt,
            lineWidth: Kt
          } = tt;
          await Hd();
          const Wt = null !== (jt = Ud(dt)) && void 0 !== jt ? jt : dt,
            Dt = (0, Rd.c)(Wt, qt, Kt);
          if (null !== Dt) return Dt;
          const Qt = nd(Wt),
            Ct = (0, Jd.b)(Wt),
            Jt = void 0 === Ct || null === Nd ? void 0 : Nd.itemTypeNameOf(Ct);
          if (null === Yd || void 0 === Qt) return "";
          const Vt = [Qt.top, Qt.left, Qt.right].some((tt => null === sd(tt))),
            pt = Vt ? await (Od ??= bt.e(235).then((() => bt(35575))).then((tt => (Sd && (Sd = !1, (0, Gb.b)()), {
              rotated: tt.rotatedBlockTextures,
              animated: tt.animatedBlockTextures
            })), (tt => (Od = null, Sd = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", tt), null))), Od) : null;
          if (Vt && null === pt) return "";
          const It = {
              top: ed(Qt.top, pt),
              left: ed(Qt.left, pt),
              right: ed(Qt.right, pt),
              itemType: xd(Jt, Qt.half)
            },
            Tt = (0, zd.d)(),
            nt = 0 === Tt ? Wt : `${Wt}#${Tt}`;
          return (await (0, rd.d)()).drawBlockIconUrl(nt, qt, Kt, (() => It))
        }
      },
      Zd = {
        itemIcon: function(tt) {
          var jt, bt, qt, Kt;
          if (null === Yd) return Hd(), dt.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(tt);
          if ((0, Qd.g)(tt)) return {
            kind: "icon",
            url: null !== (bt = null !== (qt = null === (Kt = (0, zd.e)()) || void 0 === Kt ? void 0 : Kt.textureUrl(tt)) && void 0 !== qt ? qt : Yd.ingameIconUrl(tt)) && void 0 !== bt ? bt : Yd.notFoundUrl()
          };
          if (tt.startsWith(Qd.d)) return {
            kind: "icon",
            url: Gd(tt.slice(Qd.d.length))
          };
          if (0 === (0, Jd.d)()) return (0, Cd.b)(), dt.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(tt);
          const Wt = null !== (jt = Ud(tt)) && void 0 !== jt ? jt : tt,
            Dt = (0, Jd.b)(Wt),
            Qt = void 0 === Dt ? void 0 : Nd.itemTypeNameOf(Dt);
          if (void 0 !== nd(Wt)) return {
            kind: "drawnBlock"
          };
          const Ct = function(tt) {
            var jt;
            return null !== (jt = cd(md(tt))) && void 0 !== jt ? jt : Yd.notFoundUrl()
          }(Wt);
          if ((0, Rd.h)(Wt) && ! function(tt) {
              const jt = (0, zd.e)();
              return null !== jt && (null !== jt.textureUrl(md(tt)) || (0, Rd.b)(tt).some((tt => null !== jt.modelUrl(tt))))
            }(Wt)) return {
            kind: "model",
            url: Ct,
            drawn: (0, Rd.d)(Wt)
          };
          if ("Gun" === Qt) return {
            kind: "gun",
            url: Ct
          };
          if (void 0 !== Dt && "GrayscaleArmour" === Nd.itemTypeOf(Dt) || Object.hasOwn(Dd.e, Wt)) {
            var Jt;
            const jt = null !== (Jt = (0, Dd.f)(tt)) && void 0 !== Jt ? Jt : (0, Dd.f)(Wt);
            if (jt) return {
              kind: "item",
              url: Ct,
              tint: jt
            }
          }
          return {
            kind: "item",
            url: Ct
          }
        },
        hasIcon: function(tt) {
          return void 0 !== Ud(tt) || (0, Qd.g)(tt) || tt.startsWith(Qd.d)
        },
        isItemName: function(tt) {
          return void 0 !== Ud(tt)
        }
      };

    function Pd() {
      (0, dt.installPageSources)({
        commands: {
          ...dt.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: xb.m,
          prewarmCreativeIcons: Kd
        },
        queries: hd,
        lookups: {
          ...dt.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...Zd,
          bY: xb.e,
          drawCallStats: hb.f,
          iconsDrawAhead: bd
        }
      }), (0, Gb.b)(), Hd(), Lb || (Lb = !0, Ct.k.subscribe("gameJoined", (() => {
        var tt;
        fb = !1, null === (tt = jd) || void 0 === tt || tt(), jd = null;
        for (const {
            name: jt,
            slot: bt
          }
          of Ab.splice(0)) bt.asked.delete(jt)
      })), Ct.k.subscribe("gamePlayable", (() => {
        fb = !0, dd()
      })), dt.gameBridge.subscribe("inventory", dd), dt.gameBridge.subscribe("itemIconsVersion", (() => {
        wb.clear(), dd()
      })))
    }
    var ud = bt(635),
      gd = bt(41198);

    function Xd(tt) {
      if (null === tt || void 0 === tt || !tt.isCoreRunning) return null;
      const {
        api: jt,
        chunks: bt,
        items: dt,
        tables: qt
      } = tt;
      return {
        playerFeet() {
          const tt = jt.zB(jt.localId);
          return null !== tt && void 0 !== tt && tt.every(Number.isFinite) ? tt : null
        },
        chunkBlocks: tt => bt.isLoaded(tt[0], tt[1], tt[2]) ? (tt, jt, dt) => bt.WD(tt, jt, dt) : null,
        blockName: tt => qt.nameOfId(tt),
        inventory: () => ({
          slots: dt.playerItems().map((tt => tt ? {
            name: tt.name,
            amount: tt.amount
          } : null)),
          heldSlot: dt.selectedSlot
        }),
        nearby() {
          const bt = [];
          for (let qt = 0; qt < jt.idStr.length; qt++) {
            var dt;
            const Kt = jt.idStr[qt],
              Wt = jt.serverIds[qt],
              Dt = jt.kinds[qt];
            if (null === Kt || jt.isLocal(Wt) || Dt >>> zt.e !== zt.t.Lifeform) continue;
            const Qt = jt.zB(Wt),
              Ct = ud.l[Dt & zt.g];
            Qt && void 0 !== Ct && bt.push({
              kind: "Player" === Ct ? "player" : Ct,
              name: null !== (dt = tt.clientApi.getEntityName(Kt)) && void 0 !== dt ? dt : null,
              position: Qt
            })
          }
          return bt
        },
        droppedItems() {
          let tt = 0;
          for (let bt = 0; bt < jt.idStr.length; bt++) null !== jt.idStr[bt] && jt.kinds[bt] >>> zt.e === zt.t.Item && tt++;
          return tt
        }
      }
    }
    const Ed = {
        worldCodeAiChunk: tt => Promise.resolve((0, gd.e)(Xd((0, Wt.k)()), tt)),
        worldCodeAiGameState: () => Promise.resolve((0, gd.g)(Xd((0, Wt.k)())))
      },
      Fd = function(tt) {
        const jt = Jb(),
          dt = Jb(),
          qt = new Set,
          Kt = new Set,
          Wt = () => {
            var jt, bt;
            return null !== (jt = null === (bt = tt.runtime()) || void 0 === bt ? void 0 : bt.currentViewer) && void 0 !== jt ? jt : null
          };
        let Dt = null,
          Qt = null;
        const Jt = (tt, jt) => ({
            current: tt,
            watch(bt) {
              let dt = tt();
              return jt.add((() => {
                const jt = tt();
                jt !== dt && (dt = jt, bt(jt))
              }))
            }
          }),
          pt = tt => ({
            watch: jt => (tt.add(jt), () => {
              tt.delete(jt)
            })
          }),
          It = tt => {
            const jt = Wt(),
              bt = null === jt || void 0 === jt ? void 0 : jt.view;
            jt && bt && jt.seek(Math.max(0, Math.min(bt.totalTicks - 1, bt.BJ + tt * Vt.Kd)))
          },
          Tt = {
            replay: Jt((() => {
              var tt;
              const jt = Wt(),
                bt = null !== (tt = null === jt || void 0 === jt ? void 0 : jt.view) && void 0 !== tt ? tt : null;
              return null === jt || null === bt || bt.state === Vt.ud.None ? (Dt = null, null) : (Dt = (0, wt.n)(Dt, {
                id: jt.id,
                BJ: bt.BJ,
                totalTicks: bt.totalTicks,
                hG: Vt.Kd,
                playing: bt.state === Vt.ud.Playing,
                speed: bt.speed,
                cameraMode: bt.cameraMode,
                freecam: "freecam" === bt.cameraMode
              }), Dt)
            }), jt),
            replayEdits: Jt((() => {
              var tt;
              const jt = Wt(),
                bt = null !== (tt = null === jt || void 0 === jt ? void 0 : jt.view) && void 0 !== tt ? tt : null;
              return null === jt || null === bt || bt.state === Vt.ud.None ? (Qt = null, null) : (Qt = (0, wt.n)(Qt, {
                cameraKeyframes: [...jt.keyframes],
                playbackMark: bt.mark,
                fileName: jt.fileName,
                unsavedChanges: jt.unsavedChanges,
                suggestSaveAs: jt.suggestSaveAs
              }), Qt)
            }), jt),
            replayRecorder: Jt((() => {
              var jt, bt;
              return null !== (jt = null === (bt = tt.runtime()) || void 0 === bt ? void 0 : bt.recorder.current) && void 0 !== jt ? jt : ab.b.states.replayRecorder.current()
            }), dt),
            replayVideoExporting: {
              current: Wb.e,
              watch: tt => (0, Ct.o)("replayViewer|videoExportChanged", (() => {
                tt((0, Wb.e)())
              }))
            }
          },
          nt = {
            replayUiActionRequested: pt(Kt),
            replayViewerRequested: pt(qt)
          },
          ot = tt => {
            for (const jt of qt) jt(tt)
          },
          rt = () => {
            var dt;
            !0 === (null === (dt = Wt()) || void 0 === dt ? void 0 : dt.isOpen) && Promise.all([bt.e(113), bt.e(79)]).then((() => bt(64632))).then((bt => {
              let {
                startWasmReplayVideoExport: dt
              } = bt;
              return dt({
                viewer: Wt,
                canvas: () => {
                  var jt, bt;
                  return null !== (jt = null === (bt = tt.canvas) || void 0 === bt ? void 0 : bt.call(tt)) && void 0 !== jt ? jt : null
                },
                watchViewer: jt.add,
                requestViewer: ot
              })
            }), (tt => {
              console.error("Couldn't load the video export", tt), Db.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((tt => {
              console.error("The video export failed", tt)
            }))
          },
          it = {
            replayAction(tt) {
              if ((0, Wb.e)()) return;
              const jt = Wt();
              switch (tt) {
                case "replaySkipBack":
                  It(-1);
                  break;
                case "replaySkipForward":
                  It(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== jt && void 0 !== jt && jt.view && jt.setSpeed((0, Kb.h)(jt.view.speed, "replaySpeedUp" === tt ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === jt || void 0 === jt || jt.addKeyframe()
              }
            },
            setReplayPlaying(tt) {
              var jt, bt;
              (0, Wb.e)() || (tt ? null === (jt = Wt()) || void 0 === jt || jt.play() : null === (bt = Wt()) || void 0 === bt || bt.pause())
            },
            seekReplay(tt) {
              var jt;
              let {
                BJ: bt,
                ignorePlaybackMark: dt
              } = tt;
              null === (jt = Wt()) || void 0 === jt || jt.seek(bt, null !== dt && void 0 !== dt && dt)
            },
            setReplayCameraMode(tt) {
              var jt;
              null === (jt = Wt()) || void 0 === jt || jt.setCameraMode(tt)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(tt) {
              var jt;
              null === (jt = Wt()) || void 0 === jt || jt.setKeyframe(tt)
            },
            moveReplayCameraKeyframe(tt) {
              var jt;
              let {
                from: bt,
                to: dt
              } = tt;
              null === (jt = Wt()) || void 0 === jt || jt.moveKeyframe(bt, dt)
            },
            deleteReplayCameraKeyframes(tt) {
              var jt;
              let {
                start: bt,
                end: dt
              } = tt;
              null === (jt = Wt()) || void 0 === jt || jt.deleteKeyframes(bt, dt)
            },
            setReplayPlaybackMark(tt) {
              var jt;
              null === (jt = Wt()) || void 0 === jt || jt.setMark(tt)
            },
            cropReplay(tt) {
              var jt, bt;
              let {
                start: dt,
                end: qt
              } = tt;
              return !(0, Wb.e)() && (null !== (jt = null === (bt = Wt()) || void 0 === bt ? void 0 : bt.crop(dt, qt)) && void 0 !== jt && jt)
            },
            holdReplayForShaderPackFailure(tt) {
              const jt = Wt();
              jt && (jt.holdForShaderPackFailure(), function(tt) {
                bt.e(138).then((() => bt(40710))).then((jt => {
                  let {
                    shaderPackPage: bt
                  } = jt;
                  bt.block(tt)
                })).catch((tt => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", tt)
                }))
              }(tt))
            },
            exportReplayVideo() {
              rt()
            },
            toggleRecording() {
              var jt;
              null === (jt = tt.runtime()) || void 0 === jt || jt.recorder.toggleRecording()
            },
            saveClip() {
              var jt;
              null === (jt = tt.runtime()) || void 0 === jt || jt.recorder.saveClip()
            },
            setRecorderPrefs(jt) {
              var bt;
              let {
                clipping: dt,
                clipSeconds: qt
              } = jt;
              null === (bt = tt.runtime()) || void 0 === bt || bt.recorder.setPrefs(dt, qt)
            },
            setReplayViewerOpen(jt) {
              var bt;
              (0, oj.g)(jt) && (null === (bt = tt.runtime()) || void 0 === bt || bt.recorder.viewerShown(jt))
            },
            recordFlyingMiddleText(jt) {
              var bt;
              let {
                content: dt,
                yK: qt,
                angle: Kt,
                LK: Wt
              } = jt;
              null === (bt = tt.runtime()) || void 0 === bt || bt.recorder.recordFlyingText(JSON.stringify(dt), qt, Kt, Wt)
            },
            dragReplayCamera(jt) {
              var bt;
              let {
                dx: dt,
                dy: qt
              } = jt;
              null === (bt = tt.freecam()) || void 0 === bt || bt.drag(dt, qt)
            },
            moveReplayFreecam(jt) {
              var bt;
              null === (bt = tt.freecam()) || void 0 === bt || bt.move(jt)
            },
            holdReplayFreecamVertical(jt) {
              var bt;
              let {
                action: dt,
                ED: qt
              } = jt;
              null === (bt = tt.freecam()) || void 0 === bt || bt.holdVertical(dt, qt)
            }
          },
          Rt = tt => {
            var jt;
            const bt = Wt(),
              dt = null !== (jt = null === bt || void 0 === bt ? void 0 : bt.view) && void 0 !== jt ? jt : null;
            Qb.has(tt) ? (tt => {
              for (const jt of Kt) jt(tt)
            })(tt) : Cb.has(tt) ? it.replayAction(tt) : "replayPlayPause" === tt ? bt && dt && dt.state !== Vt.ud.None && it.setReplayPlaying(dt.state !== Vt.ud.Playing) : "replayChangeCameraMode" === tt ? null === bt || void 0 === bt || bt.cycleCameraMode() : "replayExit" === tt ? !0 === (null === bt || void 0 === bt ? void 0 : bt.inPlayback) && (0, ej.o)("/") : "replayExportVideo" === tt && rt()
          };
        let zt = !1;
        return {
          states: Tt,
          events: nt,
          commands: it,
          lookups: {
            replayCamera() {
              var jt, bt, dt;
              return !0 !== (null === (jt = Wt()) || void 0 === jt ? void 0 : jt.isOpen) ? null : null !== (bt = null === (dt = tt.cameraView) || void 0 === dt ? void 0 : dt.call(tt)) && void 0 !== bt ? bt : null
            },
            leaveGameReloadsPage() {
              var tt;
              return !0 === (null === (tt = Wt()) || void 0 === tt ? void 0 : tt.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var tt;
              const bt = !0 === (null === (tt = Wt()) || void 0 === tt ? void 0 : tt.inPlayback);
              bt !== zt && (zt = bt, Ct.k.kC("connectedGameChanged")), jt.fire()
            },
            recorderChanged: dt.fire,
            keyDown: tt => {
              var jt;
              switch (tt) {
                case "recordGame":
                  return void it.toggleRecording();
                case "recordClip":
                  return void((0, oj.d)() || it.saveClip())
              }(0, Wb.e)() || ("replayViewerOpen" !== tt ? tt.startsWith("replay") && ((0, oj.d)() || !0 === (null === (jt = Wt()) || void 0 === jt ? void 0 : jt.inPlayback)) && Rt(tt) : ot("toggle"))
            }
          }
        }
      }({
        runtime: qt.k,
        cameraView: () => {
          var tt;
          const jt = null === (tt = (0, Wt.k)()) || void 0 === tt ? void 0 : tt.renderFrame;
          if (!jt) return null;
          const [bt, dt, qt] = jt.cameraPosition, [Kt, Dt, Qt] = jt.cameraDirection;
          return {
            position: [bt, dt, qt],
            direction: [Kt, Dt, Qt]
          }
        },
        canvas: () => {
          var tt, jt, bt;
          return null !== (tt = null === (jt = (bt = (0, Kt.H)()).canvas) || void 0 === jt ? void 0 : jt.call(bt)) && void 0 !== tt ? tt : null
        },
        freecam: qt.g
      }),
      yd = {
        states: {
          ...Cj,
          ...Ij.k,
          ...Fd.states,
          ...Ib,
          ...ut
        },
        events: {
          ...Jj,
          ...ot,
          ...Ij.d,
          ...Ot.e,
          ...Sb.i,
          ...Fd.events,
          ...Tb,
          ...vt.f
        },
        commands: {
          ...Nt,
          ...Vj,
          ...rt,
          ...Ij.b,
          ...wj,
          ...Ob,
          ...vt.e,
          ...xj,
          ...Fd.commands,
          ...lb,
          ...gt,
          ...Ub,
          ...Tj
        },
        queries: {
          ...Ij.g,
          ...Ed
        },
        lookups: {
          ...pj,
          ...Ut,
          ...Sb.k,
          ...Fd.lookups,
          ...Yt,
          ...qb,
          ...eb,
          ...Xt
        }
      };

    function Ld() {
      (0, Dt.c)(nt.q), (0, qt.n)(Fd.feed), (0, Ot.h)(), Aj || (Aj = !0, (0, nt.m)(ct.m, (tt => {
        const jt = (0, mt.f)(ct.m, tt);
        "string" === typeof jt && Promise.resolve().then((() => bt(4902))).then((tt => {
          let {
            onCosmeticPackGranted: bt
          } = tt;
          bt(jt)
        }))
      })), (0, nt.m)(ct.eb, (tt => {
        const jt = (0, mt.f)(ct.eb, tt);
        "number" === typeof jt && Ct.k.kC("serverUpdating", Date.now() + jt, !0)
      })), (0, nt.m)(ct.K, (tt => {
        const jt = (0, mt.f)(ct.K, tt);
        if ((0, mt.d)(jt)) {
          const {
            CK: tt,
            JK: bt
          } = jt;
          (0, kj.b)({
            CK: "string" === typeof tt ? tt : null,
            JK: "string" === typeof bt ? bt : null
          })
        }
      })), (0, nt.m)(Jt.kc.NewUiRequest, (tt => {
        const jt = (0, mt.i)(tt);
        (0, mt.d)(jt) && "number" === typeof jt.id && (0, mt.d)(jt.clientParameters) && (0, fj.h)(jt.id, jt.clientParameters)
      })), (0, nt.m)(ct.$, (tt => {
        const jt = (0, mt.f)(ct.$, tt);
        "number" === typeof jt && (0, fj.k)(jt)
      })), (0, nt.i)(fj.e), (0, nt.m)(Jt.kc.UiRequestPopup, (tt => {
        const jt = (0, mt.i)(tt);
        if ((0, mt.d)(jt) && "number" === typeof jt.id && ("string" === typeof jt.text || (0, mt.d)(jt.text) && "string" === typeof jt.text.translationKey)) {
          const tt = jt.id;
          (0, fj.l)(tt, jt.text, !0 === jt.destructive, (jt => {
            wj.answerUiRequest({
              id: tt,
              KC: jt
            })
          }))
        }
      })), (0, nt.m)(Jt.kc.TopRightHelper, (tt => {
        const jt = (0, mt.i)(tt);
        void 0 !== jt && Ct.k.kC("TopRightHelper", jt, !0)
      })), (0, nt.m)(Jt.kc.TaskProgress, (tt => {
        const jt = (0, mt.i)(tt);
        (0, mt.d)(jt) && "string" === typeof jt.taskId && "number" === typeof jt.progress && (0, Lj.d)({
          taskId: jt.taskId,
          progress: jt.progress
        })
      }))), Bb || (Bb = !0, (0, nt.m)(ct.u, (tt => {
        const jt = (0, mt.f)(ct.u, tt);
        (0, mt.d)(jt) && Ct.k.kC("showShopFromServer", {
          toggle: jt.mj,
          ej: jt.ej
        }, !0)
      })), (0, nt.m)(Jt.kc.OverShopInfo, (tt => {
        const jt = (0, mt.i)(tt);
        (0, mt.d)(jt) && Ct.k.kC("overShopInfo", jt.info, !0)
      })), (0, nt.m)(Jt.kc.ShowShopTutorial, (() => {
        Ct.k.kC("showShopTutorial", null, !0)
      }))), Rb || (Rb = !0, (0, nt.g)((() => {
        var tt;
        (0, nb.resetLeaveEvents)(), null === (tt = zb) || void 0 === tt || tt(), zb = (0, nt.e)() ? (0, rb.onVisitSessionGameServerConnected)(nt.e) : null, (0, nt.e)() || Ct.k.uR()
      })), (0, nt.m)(Jt.kc.SetCookie, (tt => {
        const jt = (0, mt.i)(tt),
          bt = (0, ej.e)().gameNameWithVariation;
        (0, mt.d)(jt) && "string" === typeof jt.key && null !== bt && (0, ob.setCookie)(bt, jt.key, jt.value)
      })), (0, nt.m)(Jt.kc.LeaveValues, (tt => {
        const jt = (0, mt.i)(tt);
        if ((0, mt.d)(jt) && "string" === typeof jt.leaveEventType) {
          const {
            leaveEventType: tt,
            category: bt,
            subCategory: dt,
            value: qt
          } = jt;
          (0, nb.updateLeaveValue)({
            leaveEventType: tt,
            category: bt,
            subCategory: dt,
            value: qt
          })
        }
      })), (0, nt.m)(Jt.kc.CustomAnalyticsEvent, (tt => {
        const jt = (0, mt.i)(tt);
        if ((0, mt.d)(jt) && "string" === typeof jt.cat1) {
          const {
            cat1: tt,
            cat2: bt,
            cat3: dt,
            value: qt
          } = jt;
          (0, nb.logCustomAnalyticsEvent)({
            cat1: tt,
            cat2: bt,
            cat3: dt,
            value: qt
          })
        }
      })), (0, nt.m)(Jt.kc.ProgressionEvent, (tt => {
        const jt = (0, mt.i)(tt);
        if ((0, mt.d)(jt)) {
          const {
            type: tt,
            location1: bt,
            location2: dt,
            location3: qt,
            score: Kt
          } = jt;
          (0, nb.logProgressionEvent)({
            type: tt,
            location1: bt,
            location2: dt,
            location3: qt,
            score: Kt
          })
        }
      })), (0, nt.m)(Jt.kc.ResourceEvent, (tt => {
        const jt = (0, mt.i)(tt);
        if ((0, mt.d)(jt)) {
          const {
            type: tt,
            resourceType: bt,
            amount: dt,
            category: qt,
            itemName: Kt
          } = jt;
          (0, nb.logResourceEvent)({
            type: tt,
            resourceType: bt,
            amount: dt,
            category: qt,
            itemName: Kt
          })
        }
      })), (0, nt.m)(Jt.kc.LeaderboardResponse, (tt => {
        const jt = (0, mt.i)(tt);
        if ((0, mt.d)(jt)) {
          const {
            category: tt,
            timeframe: bt,
            data: dt
          } = jt;
          Ct.k.kC("leaderboardResponse", {
            category: tt,
            timeframe: bt,
            data: dt
          })
        }
      })), (0, nt.m)(ct.D, (tt => {
        const jt = (0, mt.f)(ct.D, tt);
        "string" === typeof jt && (0, ib.c)(tt.conn, jt)
      })), (0, nt.m)(ct.G, (tt => {
        const jt = (0, mt.f)(ct.G, tt);
        "string" === typeof jt && console.error(`[logErrorToConsole]: ${jt}`)
      }))), xt(), (0, Sb.c)(), Gj || (Gj = !0, (0, nt.m)(ct.k, (tt => {
        const jt = (0, mt.f)(ct.k, tt);
        void 0 !== jt && (0, Uj.k)(jt)
      }))), yj(), Mj(), yt || (yt = !0, (0, Kt.o)(Lt)), dt.gameBridge.attach(yd), Pd()
    }
  },
  37707: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt,
      d: () => Dt
    });
    var dt = bt(37710);
    let qt = null,
      Kt = null;

    function Wt() {
      return qt ??= bt.e(74).then((() => bt(43018))).catch((tt => {
        throw qt = null, tt
      })), qt
    }

    function Dt() {
      return Kt ??= Promise.all([Wt(), (0, dt.f)()]).then((tt => {
        let [jt] = tt;
        return jt
      }), (tt => {
        throw Kt = null, tt
      })), Kt
    }
  },
  37888: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt
    });
    const dt = {
      wait: function(tt) {
        return new Promise((jt => {
          setTimeout(jt, tt)
        }))
      },
      stallMs: 2e4
    };
    class qt {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dt;
        this.url = tt, this.options = jt, this.timing = bt, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = tt
      }
      ready() {
        if (null === this.fetched) {
          const tt = new AbortController;
          this.fetchAbort = tt, this.fetched = this.fetchWithRetries(tt.signal).then((jt => (this.fetchAbort === tt && (this.fetchAbort = null), jt)))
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
        for (let jt = 0;; jt++) {
          const bt = new URL(this.url);
          if (jt > 0 && bt.searchParams.set("cache-bust", `${Date.now()}-${jt}`), await this.fetchWhole(bt, tt)) return this.scriptUrl = bt, !0;
          if (jt >= 3 || tt.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** jt), tt.aborted) return !1
        }
      }
      async fetchWhole(tt, jt) {
        const bt = new AbortController;
        let dt;
        const qt = () => {
            clearTimeout(dt), dt = setTimeout((() => {
              bt.abort()
            }), this.timing.stallMs)
          },
          Kt = () => {
            bt.abort()
          };
        jt.addEventListener("abort", Kt, {
          once: !0
        }), qt();
        try {
          var Wt;
          const jt = await fetch(tt, {
            signal: bt.signal
          });
          if (!jt.ok) return !1;
          const dt = null === (Wt = jt.body) || void 0 === Wt ? void 0 : Wt.getReader();
          if (!dt) return !1;
          for (;;) {
            const {
              done: tt
            } = await dt.read();
            if (tt) return !0;
            qt()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(dt), jt.removeEventListener("abort", Kt)
        }
      }
    }
  },
  38511: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt
    });
    const dt = {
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
  40520: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => dt,
      c: () => qt
    });
    const dt = ["description", "label"];

    function qt(tt) {
      const jt = tt.type;
      return {
        type: jt,
        params: tt[jt]
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);