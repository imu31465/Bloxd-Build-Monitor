export const id = 58;
export const ids = [58];
export const modules = {
  42414: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Fe,
      e: () => Ee,
      h: () => fe
    });
    const Be = 6e3;

    function fe(ee, Me) {
      return [Math.floor(ee[0] / Me) * Me, Math.floor(ee[1] / Me) * Me, Math.floor(ee[2] / Me) * Me]
    }

    function Ee(ee) {
      const Me = (null !== ee && void 0 !== ee ? ee : "").match(/-?\d+(?:\.\d+)?/g);
      return Me && Me.length >= 3 ? [Number(Me[0]), Number(Me[1]), Number(Me[2])] : null
    }

    function Ne(ee, Me) {
      return ee === Me ? String(ee) : `${ee}-${Me}`
    }

    function Qe(ee, Me, Pe, Be) {
      const fe = [];
      let Ee = new Map;
      for (let Ne = ee[2]; Ne < ee[2] + Me; Ne++) {
        const Qe = new Map;
        let Fe = ee[0];
        for (; Fe < ee[0] + Me;) {
          const fe = Be(Fe, Pe, Ne);
          let ge = Fe;
          for (; ge + 1 < ee[0] + Me && Be(ge + 1, Pe, Ne) === fe;) ge++;
          if (null !== fe) {
            const ee = `${Fe} ${ge} ${fe}`,
              Me = Ee.get(ee);
            Me ? (Me.z1 = Ne, Ee.delete(ee), Qe.set(ee, Me)) : Qe.set(ee, {
              x0: Fe,
              x1: ge,
              z0: Ne,
              z1: Ne,
              name: fe
            })
          }
          Fe = ge + 1
        }
        fe.push(...Ee.values()), Ee = Qe
      }
      return fe.push(...Ee.values()), fe.sort(((ee, Me) => ee.z0 - Me.z0 || ee.x0 - Me.x0)).map((ee => `x${Ne(ee.x0,ee.x1)} z${Ne(ee.z0,ee.z1)} ${ee.name}`))
    }

    function Fe(ee, Me, Pe, fe) {
      let Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Be;
      const Fe = [ee[0] + Me - 1, ee[1] + Me - 1, ee[2] + Me - 1],
        ge = null !== fe && fe.every(((Me, Pe) => Math.floor(Me) >= ee[Pe] && Math.floor(Me) <= Fe[Pe])),
        Ue = [`The chunk from ${ee.join(" ")} to ${Fe.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== fe && Ue.push(`The player's feet are at ${fe.map(Math.floor).join(" ")}, ${ge?"in this chunk":"outside this chunk"}.`);
      const Ke = [];
      for (let Be = ee[1]; Be <= Fe[1]; Be++) {
        const fe = Qe(ee, Me, Be, Pe).join("; "),
          Ee = Ke[Ke.length - 1];
        (null === Ee || void 0 === Ee ? void 0 : Ee.boxes) === fe ? Ee.to = Be : Ke.push({
          from: Be,
          to: Be,
          boxes: fe
        })
      }
      const ke = Ke.filter((ee => "" !== ee.boxes));
      0 === ke.length && Ue.push("It is all air.");
      let ie = Ue.join("\n").length;
      for (const Be of ke) {
        const ee = `y${Ne(Be.from,Be.to)}: ${Be.boxes}`;
        if (ie += ee.length + 1, ie > Ee) {
          Ue.push(`Cut short: the layers from y${Be.from} up aren't shown, as there are too many blocks.`);
          break
        }
        Ue.push(ee)
      }
      return Ue.join("\n")
    }
  },
  10242: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe
    });
    var Be = Pe(24);

    function fe() {
      return !Be.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  39413: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne,
      g: () => Ee,
      i: () => fe
    });
    const Be = [.25, .5, 1, 2, 4, 8, 16];

    function fe(ee, Me) {
      const Pe = Be;
      let fe = Pe.indexOf(ee);
      return -1 === fe && (fe = Pe.findIndex((Me => Me >= ee)), -1 === fe && (fe = Pe.length - 1)), "up" === Me ? Pe[Math.min(fe + 1, Pe.length - 1)] : Pe[Math.max(fe - 1, 0)]
    }

    function Ee(ee) {
      return ee <= Be[0]
    }

    function Ne(ee) {
      return ee >= Be[Be.length - 1]
    }
  },
  41652: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee,
      h: () => Ne
    });
    var Be = Pe(26);
    let fe = !1;

    function Ee() {
      return fe
    }

    function Ne(ee) {
      fe !== ee && (fe = ee, Be.i.cU("replayViewer|videoExportChanged"))
    }
  },
  39017: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe,
      d: () => Ee
    });
    let Be = !1;

    function fe() {
      return Be
    }

    function Ee(ee) {
      return Be !== ee && (Be = ee, !0)
    }
  },
  41613: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee
    });
    var Be = Pe(26),
      fe = Pe(2293);

    function Ee(ee) {
      let {
        taskId: Me,
        progress: Pe
      } = ee;
      const Be = fe.e.get("_tasks");
      null !== Be && void 0 !== Be && Be[Me] && fe.e.apply({
        _tasks: {
          ...Be,
          [Me]: {
            ...Be[Me],
            progress: Pe
          }
        }
      })
    }
    Be.i.subscribe("clientTaskProgress", (ee => {
      Ee(ee)
    }))
  },
  42385: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ie,
      h: () => me,
      j: () => ge,
      m: () => Ke,
      q: () => ke,
      s: () => Fe,
      u: () => Ne,
      x: () => Ue,
      z: () => Oe
    });
    var Be = Pe(2293),
      fe = Pe(26),
      Ee = Pe(2300);
    const Ne = (0, Ee.n)((function() {
        var ee, Me, Pe, fe;
        return {
          health: null !== (ee = Be.e.get("_health")) && void 0 !== ee ? ee : null,
          maxHealth: null !== (Me = Be.e.get("_totalMaxHealth")) && void 0 !== Me ? Me : null,
          shield: null !== (Pe = Be.e.get("_shield")) && void 0 !== Pe ? Pe : null,
          maxShield: null !== (fe = Be.e.get("maxShield")) && void 0 !== fe ? fe : null
        }
      }), [], (0, Ee.j)("_health", "_totalMaxHealth", "_shield", "maxShield")),
      Qe = [{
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

    function Fe(ee, Me) {
      return Qe[(ee ? 2 : 0) + (Me ? 1 : 0)]
    }
    const ge = (0, Ee.n)((function() {
      var ee;
      return null !== (ee = Be.e.get("_aura")) && void 0 !== ee ? ee : null
    }), [], (0, Ee.j)("_aura"));

    function Ue(ee) {
      return {
        watch: Me => (0, fe.j)("shotPlayer", (Pe => {
          let {
            playerId: Be,
            damage: fe,
            wasCrit: Ee,
            distance: Ne
          } = Pe;
          ee(Be) && Me({
            damage: fe,
            wasCrit: Ee,
            distance: Ne
          })
        }))
      }
    }

    function Ke(ee) {
      return (0, Ee.b)("chat", (Me => {
        let {
          serverChatMsgId: Pe,
          worldCodeLineId: Be,
          content: fe,
          chatterEId: Ee,
          chatterObjectsToReplay: Ne
        } = Me;
        return {
          serverChatMsgId: null !== Pe && void 0 !== Pe ? Pe : null,
          worldCodeLineId: null !== Be && void 0 !== Be ? Be : null,
          content: fe,
          author: Ee ? ee(Ee) : null,
          hiddenFromReplay: !0 === Ne
        }
      }))
    }
    const ke = (0, Ee.b)("chatRemoved");
    class ie {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Pe = this.shown;
        return ee !== this.needed && (this.needed = ee, this.neededSince = Me, null === ee && (this.shown = null)), this.shown !== this.needed && Me - this.neededSince > 200 && (this.shown = this.needed), this.shown !== Pe
      }
    }

    function de(ee) {
      return [{
        translationKey: `touchKeys:${ee}`
      }]
    }
    const me = {
      open: de("open"),
      close: de("close"),
      milk: de("milk"),
      shear: de("shear"),
      tame: de("tame"),
      feed: de("feed"),
      ride: de("ride")
    };

    function Oe(ee) {
      return [{
        translationKey: "touchKeys:tameWith"
      }, " ", {
        icon: ee
      }]
    }
  },
  38548: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Qe,
      h: () => Ne
    });
    var Be = Pe(4743);
    let fe = null,
      Ee = null;

    function Ne() {
      return Ee ??= Pe.e(257).then((() => Pe(38405))).then((ee => {
        let {
          ITEM_SPRITES: Me,
          ITEM_SPRITES_WITHOUT_FILE: Pe,
          ITEM_FILES_WITHOUT_SPRITE: Ee
        } = ee;
        fe = function(ee, Me, Pe) {
          const fe = new Set,
            Ee = (0, Be.w)(Me);
          let Ne = 0;
          for (const [Be, Qe] of ee.entries()) Be === Ee[Ne] ? Ne++ : fe.add(Qe);
          if ("" !== Pe)
            for (const Qe of Pe.split(Be.r)) fe.add(Qe);
          return fe
        }(Me.split(Be.r), Pe, Ee)
      }), (ee => {
        throw Ee = null, ee
      })), Ee
    }

    function Qe(ee) {
      var Me, Pe;
      return null !== (Me = null === (Pe = fe) || void 0 === Pe ? void 0 : Pe.has(ee)) && void 0 !== Me && Me
    }
  },
  42405: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be,
      g: () => Ee,
      k: () => fe
    });
    const Be = 128;

    function fe(ee, Me, Pe, Be) {
      const fe = 2 * Me - 1,
        Ee = 1 - 2 * Pe,
        Ne = ee(0) - fe * ee(3),
        Qe = ee(4) - fe * ee(7),
        Fe = ee(8) - fe * ee(11),
        ge = ee(1) - Ee * ee(3),
        Ue = ee(5) - Ee * ee(7),
        Ke = ee(9) - Ee * ee(11);
      Be[0] = Qe * Ke - Fe * Ue, Be[1] = Fe * ge - Ne * Ke, Be[2] = Ne * Ue - Qe * ge;
      const ke = Be[0] * ee(3) + Be[1] * ee(7) + Be[2] * ee(11) < 0 ? -1 : 1,
        ie = Math.hypot(Be[0], Be[1], Be[2]) * ke;
      return Be[0] /= ie, Be[1] /= ie, Be[2] /= ie, Be
    }

    function Ee(ee, Me, Pe, Be, fe, Ee) {
      const Ne = [Math.floor(Me[0]), Math.floor(Me[1]), Math.floor(Me[2])],
        Qe = [0, 0, 0],
        Fe = [1 / 0, 1 / 0, 1 / 0],
        ge = [1 / 0, 1 / 0, 1 / 0];
      for (let ke = 0; ke < 3; ke++) Qe[ke] = Math.sign(Pe[ke]), 0 !== Qe[ke] && (ge[ke] = Math.abs(1 / Pe[ke]), Fe[ke] = (Ne[ke] + (Qe[ke] > 0 ? 1 : 0) - Me[ke]) / Pe[ke]);
      let Ue = 0,
        Ke = Math.abs(Pe[0]) > Math.abs(Pe[1]) ? 0 : 1;
      for (Math.abs(Pe[2]) > Math.abs(Pe[Ke]) && (Ke = 2); Ue <= Be;) {
        if (ee(Ne[0], Ne[1], Ne[2])) return fe[0] = Ne[0], fe[1] = Ne[1], fe[2] = Ne[2], Ee[0] = 0, Ee[1] = 0, Ee[2] = 0, Ee[Ke] = -Qe[Ke], !0;
        Ke = Fe[0] < Fe[1] ? 0 : 1, Fe[2] < Fe[Ke] && (Ke = 2), Ue = Fe[Ke], Ne[Ke] += Qe[Ke], Fe[Ke] += ge[Ke]
      }
      return !1
    }
  },
  35948: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => de,
      d: () => ie,
      h: () => Ue,
      k: () => Ke,
      l: () => Fe,
      m: () => ge,
      p: () => Qe
    });
    var Be = Pe(4115),
      fe = Pe(26);
    const Ee = {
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

    function Ne() {
      return (0, Be.o)("frame")
    }

    function Qe(ee, Me) {
      if (!Ne()) return Me();
      const Pe = performance.now();
      try {
        return Me()
      } finally {
        const Me = performance.now() - Pe;
        Ee[ee] += Me, Ee.maxMs = Math.max(Ee.maxMs, Me)
      }
    }

    function Fe(ee) {
      Ne() && (ee ? Ee.modelPageDraws++ : Ee.pageDraws++)
    }

    function ge() {
      Ne() && Ee.workerDraws++
    }

    function Ue() {
      Ne() && Ee.workerAskedMs < 0 && (Ee.workerAskedMs = performance.now())
    }

    function Ke() {
      Ne() && Ee.workerStartedMs < 0 && (Ee.workerStartedMs = performance.now())
    }
    let ke = null;

    function ie() {
      return ke
    }

    function de() {
      return {
        ...Ee
      }
    }
    fe.i.subscribe("gameJoined", (() => {
      Ne() && (Ee.maxMs = 0, ke = {
        atJoin: de(),
        joinedMs: performance.now()
      })
    }))
  },
  38933: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ae,
      e: () => oe,
      g: () => Ie,
      j: () => Se,
      l: () => De
    });
    var Be = Pe(282),
      fe = Pe(105);
    const Ee = new(Pe(38566).c)(new URL(Pe.p + Pe.u(3), Pe.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Ne = Pe(1924),
      Qe = Pe(2526),
      Fe = Pe(35948);
    const ge = 1e4,
      Ue = 3e4;
    let Ke = null,
      ke = null,
      ie = null,
      de = !1,
      me = 0;
    const Oe = new Map;
    let Re = null;
    const ue = new Map,
      Ze = new Map;

    function Se(ee) {
      const Me = new Promise(((Me, Pe) => {
        const Be = new Image;
        Be.crossOrigin = "anonymous", Be.fetchPriority = "high", Be.onload = () => {
          Me(Be)
        }, Be.onerror = () => {
          Pe(new Error(`A block icon's texture did not load: ${ee.slice(0,100)}`))
        }, Be.src = ee
      }));
      return (0, Qe.e)(Me)
    }

    function re(ee) {
      var Me, Pe;
      de || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ee}`), de = !0, null === (Me = Ke) || void 0 === Me || Me.terminate(), Ke = null, ke = null, ue.clear(), Ze.clear();
      for (const Be of Oe.values()) Be(null);
      Oe.clear(), null === (Pe = Re) || void 0 === Pe || Pe()
    }

    function Ie() {
      return null !== ke
    }

    function De() {
      return (0, Fe.h)(), ie ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === Be.c.ios_icon_worker_v1 && (0, fe.isWebKit)()) return;
        try {
          Ke = await async function() {
            return await Ee.ready(), Ee.start()
          }()
        } catch (Qe) {
          return void re(`did not start (${String(Qe)})`)
        }
        let ee = () => {};
        const Me = new Promise((Me => {
          ee = Me
        }));
        Ke.onmessage = Me => {
          let {
            data: Pe
          } = Me;
          if ("started" === Pe.type) ke = Ke, (0, Fe.k)(), ee();
          else if ("failed" === Pe.type) re(`failed a draw (${Pe.message})`);
          else {
            var Be;
            const ee = Oe.get(Pe.id);
            ee && ((0, Fe.m)(), ee(Pe.url), Oe.delete(Pe.id)), null === (Be = Re) || void 0 === Be || Be()
          }
        }, Ke.onerror = Me => {
          Me.preventDefault(), re(`stopped (${Me.message||"its script did not load or run"})`), ee()
        };
        const Pe = `did not start in ${Ue/1e3} s`;
        await (0, Ne.n)(Me, Ue, Pe).catch((() => {
          re(Pe)
        }))
      }(), ie
    }

    function be() {
      if (null !== Re || 0 === Oe.size) return;
      const ee = new Promise((ee => {
          Re = ee
        })),
        Me = `did not answer in ${ge/1e3} s`;
      (0, Ne.n)(ee, ge, Me).then((() => {
        Re = null, be()
      }), (() => {
        Re = null, re(Me)
      }))
    }

    function ve(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      ee.postMessage(Me, Pe)
    }

    function ne(ee, Me, Pe, Be) {
      let fe = Me.get(Pe);
      return void 0 === fe && (fe = Be().then((async Me => {
        let {
          image: Pe,
          request: Be
        } = Me;
        try {
          const Me = await createImageBitmap(Pe);
          ve(ee, Be(Me), [Me])
        } catch (fe) {
          re(`could not take an image (${String(fe)})`)
        }
      })), fe.catch((() => {
        Me.get(Pe) === fe && Me.delete(Pe)
      })), Me.set(Pe, fe)), fe
    }
    async function Ae(ee, Me) {
      De();
      const Pe = ke;
      if (null === Pe) return null;
      if (await ee(Pe), ke !== Pe) return null;
      const Be = ++me;
      return new Promise((ee => {
        Oe.set(Be, ee), ve(Pe, Me(Be)), be()
      }))
    }

    function ae(ee, Me, Pe) {
      return Ae((Me => Promise.all([ee.top, ee.left, ee.right].map((ee => function(ee, Me) {
        return ne(ee, ue, Me, (async () => ({
          image: await Se(Me),
          request: ee => ({
            type: "texture",
            url: Me,
            bitmap: ee
          })
        })))
      }(Me, ee))))), (Be => ({
        type: "draw",
        id: Be,
        ...ee,
        size: Me,
        outlineWidth: Pe
      })))
    }

    function oe(ee, Me, Pe, Be) {
      return Ae((Pe => function(ee, Me, Pe) {
        return ne(ee, Ze, Me, (async () => {
          const {
            texture: ee,
            ...Be
          } = await Pe();
          return {
            image: await Se(ee),
            request: ee => ({
              type: "model",
              name: Me,
              bitmap: ee,
              geometry: Be
            })
          }
        }))
      }(Pe, ee, Me)), (Me => ({
        type: "drawModel",
        id: Me,
        name: ee,
        size: Pe,
        outlineWidth: Be
      })))
    }
  },
  42379: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe
    });
    var Be = Pe(2239);

    function fe(ee, Me, Pe) {
      return (0, Be.m)(ee, Me) < Pe
    }
  },
  40927: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe,
      e: () => Be
    });
    const Be = 3e3,
      fe = Be - 500
  },
  10157: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => fe
    });
    var Be = Pe(1424);

    function fe(ee, Me) {
      var Pe, fe;
      try {
        const Pe = (0, Be.b)();
        if ("function" === typeof Pe) {
          const Be = new Pe(ee, Me);
          if (Be.type === ee) return Be
        }
      } catch {}
      const Ee = document.createEvent("Event");
      return Ee.initEvent(ee, null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.bubbles) && void 0 !== Pe && Pe, null !== (fe = null === Me || void 0 === Me ? void 0 : Me.cancelable) && void 0 !== fe && fe), Ee
    }
  },
  38992: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ke,
      f: () => Ue,
      h: () => ie,
      k: () => Ke
    });
    var Be = Pe(349),
      fe = Pe(704),
      Ee = Pe(719),
      Ne = Pe(36);
    const Qe = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Fe = "playSessionGameNameWithVariation",
      ge = "wasMatchmakePlayer";

    function Ue() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ne.l;
      (0, Ee.f)(ee, Qe)
    }

    function Ke() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ne.l).setItem(ge, !0)
    }

    function ke() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ne.l;
      return (0, Ee.c)(ee, Qe)
    }

    function ie(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ne.l;
      const Pe = (0, Ee.c)(Me, Qe),
        Ue = function(ee) {
          const Me = ee.getItem(Fe);
          return "string" !== typeof Me ? null : Me
        }(Me),
        Ke = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ne.l).getItem(ge)
        }(Me);
      let ke;
      return ke = null !== Pe && null !== Ue && (0, Ee.d)(Me, Qe) && function(ee, Me, Pe) {
          const fe = (0, Be.Sb)(ee),
            Ee = (0, Be.Sb)(Me),
            Ne = (0, Be.Mb)(ee),
            Qe = (0, Be.Mb)(Me);
          return !(fe !== Ee || !Pe) || fe === Ee && Ne === Qe
        }(Ue, ee, Ke) ? Pe : (0, fe.d)(), (0, Ee.h)(Me, Qe, ke), Me.setItem(Fe, ee),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ne.l).removeItem(ge)
        }(Me), ke
    }
  },
  41603: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ue
    });
    var Be = Pe(1394),
      fe = Pe(1564),
      Ee = Pe(24),
      Ne = Pe(1540),
      Qe = Pe(1551),
      Fe = Pe(1769),
      ge = Pe(38992);

    function Ue(ee) {
      let {
        BP: Me,
        fP: Pe
      } = ee;
      const Ue = null !== Me && void 0 !== Me ? Me : (0, Qe.c)().gameNameWithVariation;
      (0, Be.B)(Ue) && ((0, ge.k)(), (0, Ne.X)((() => {
        console.log("Received matchmaking order from game server to game", Me), (0, Ee.k)("inGameReplay"), (0, Fe.navigatePreserveSearch)((0, fe.e)(Ue, null !== Pe && void 0 !== Pe ? Pe : void 0))
      }), "video_start"))
    }
  },
  41767: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee
    });
    var Be = Pe(26),
      fe = Pe(2329);

    function Ee(ee) {
      var Me, Pe;
      const Ee = (0, fe.m)(null !== (Me = null === (Pe = fe.s.toggleFreeCam) || void 0 === Pe ? void 0 : Pe[0]) && void 0 !== Me ? Me : null);
      Be.i.cU("showBottomMessage", {
        message: `Free Camera ${ee?"Enabled":"Disabled"}${Ee?` - Press ${Ee} to toggle`:""}`,
        timeoutLength: 2e3,
        type: "Warning"
      })
    }
  },
  41594: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ue,
      h: () => Fe,
      l: () => ge,
      o: () => Ke
    });
    var Be = Pe(2269),
      fe = Pe(26),
      Ee = Pe(1605),
      Ne = Pe(1426);
    const Qe = new Map;

    function Fe(ee, Me) {
      fe.i.cU("newUiRequest", {
        id: ee,
        clientParameters: Me
      }, !0)
    }

    function ge(ee) {
      fe.i.cU("removeUiRequest", ee, !0);
      const Me = Qe.get(ee);
      Me && (Me.tearDownNotification(), Qe.delete(ee))
    }

    function Ue() {
      fe.i.cU("clearUiRequests");
      for (const ee of Qe.values()) ee.tearDownNotification();
      Qe.clear()
    }

    function Ke(ee, Me, Pe, fe) {
      const Fe = "string" === typeof Me ? {
          translationKey: Me
        } : Me,
        ge = Ee.NotificationProvider.showPromptPopup({
          title: Fe.translationKey,
          textOpts: {
            title: (0, Ne.k)(Fe.params, Be.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: Pe,
          unlockPointerKey: "uiRequestPopup"
        });
      Qe.set(ee, ge), ge.getResult().then((Me => {
        Qe.delete(ee), "notificationTornDown" !== Me && fe(Me)
      }))
    }
  },
  42410: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ke,
      h: () => ke
    });
    var Be = Pe(219),
      fe = Pe(42414);
    const Ee = 20;

    function Ne(ee) {
      return ee.map(Math.floor).join(" ")
    }

    function Qe(ee) {
      return null === ee.amount || 1 === ee.amount ? ee.name : `${ee.amount} ${ee.name}`
    }
    var Fe = Pe(42422),
      ge = Pe(2293),
      Ue = Pe(1551);

    function Ke(ee, Me) {
      if (!ee) return Fe.d;
      const Pe = ee.playerFeet();
      if (!Pe) return "The player isn't in the world yet, so no blocks can be seen.";
      const Ee = Be.e.UK,
        Ne = (0, fe.h)(null !== Me && void 0 !== Me ? Me : Pe, Ee),
        Qe = ee.chunkBlocks(Ne);
      return Qe ? (0, fe.c)(Ne, Ee, ((Me, Pe, Be) => {
        const fe = Qe(Me, Pe, Be);
        return 0 === fe ? null : ee.blockName(fe).split("|")[0]
      }), Pe) : `The chunk from ${Ne.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${Pe.map(Math.floor).join(" ")}.`
    }

    function ke(ee) {
      var Me, Pe, Be;
      if (!ee) return Fe.h;
      const fe = ee.playerFeet();
      if (!fe) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: Ke,
        heldSlot: ke
      } = ee.inventory();
      return function(ee) {
        const Me = [];
        null !== ee.game && Me.push(`Game: ${ee.game}.`);
        const Pe = null === ee.health ? "" : `, health ${Math.round(ee.health)}${null===ee.maxHealth?"":` of ${Math.round(ee.maxHealth)}`}`;
        Me.push(`The player (the creator) stands at ${Ne(ee.position)}${Pe}, ${ee.creative?"in":"not in"} creative mode.`);
        const Be = ee.slots[ee.heldSlot];
        Me.push(Be ? `Holding (slot ${ee.heldSlot}): ${Qe(Be)}.` : `Holding nothing (slot ${ee.heldSlot} is empty).`);
        const fe = ee.slots.flatMap(((ee, Me) => ee ? [`slot ${Me}: ${Qe(ee)}`] : []));
        Me.push(fe.length > 0 ? `Inventory: ${fe.join(", ")}.` : "Inventory: empty.");
        const Fe = Me => Math.hypot(Me.position[0] - ee.position[0], Me.position[1] - ee.position[1], Me.position[2] - ee.position[2]),
          ge = [...ee.nearby].sort(((ee, Me) => Fe(ee) - Fe(Me)));
        if (0 === ge.length) Me.push("No other players or mobs are near enough to see.");
        else {
          Me.push("Near them, nearest first:");
          for (const ee of ge.slice(0, Ee)) {
            const Pe = "player" === ee.kind ? `player "${ee.name||"?"}"` : ee.name && ee.name !== ee.kind ? `${ee.kind} "${ee.name}"` : ee.kind,
              Be = Math.round(Fe(ee));
            Me.push(`- ${Pe} at ${Ne(ee.position)}, ${Be} block${1===Be?"":"s"} away`)
          }
          ge.length > Ee && Me.push(`- and ${ge.length-Ee} more further away`)
        }
        return ee.droppedItems > 0 && Me.push(`${ee.droppedItems} dropped item${1===ee.droppedItems?" is":"s are"} on the ground nearby.`), Me.join("\n")
      }({
        game: null !== (Me = (0, Ue.c)().gameNameWithVariation) && void 0 !== Me ? Me : null,
        position: fe,
        health: null !== (Pe = ge.e.get("_health")) && void 0 !== Pe ? Pe : null,
        maxHealth: null !== (Be = ge.e.get("_totalMaxHealth")) && void 0 !== Be ? Be : null,
        creative: !0 === ge.e.get("creative"),
        heldSlot: ke,
        slots: Ke,
        nearby: ee.nearby(),
        droppedItems: ee.droppedItems()
      })
    }
  },
  43820: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      attachPlayGameSources: () => zB,
      playGameSources: () => qB
    });
    var Be = Pe(2269),
      fe = Pe(43683),
      Ee = Pe(5934),
      Ne = Pe(38712),
      Qe = Pe(43801),
      Fe = Pe(42385),
      ge = Pe(26),
      Ue = Pe(5949),
      Ke = Pe(5944),
      ke = Pe(43613),
      ie = Pe(43627),
      de = Pe(43822),
      me = Pe(43622);
    (0, me.j)(Ue.kc.Chat, (ee => {
      if (ee.payloadKind !== Ke.dc.Msgpack) return;
      const Me = function(ee) {
        if (null === ee || "object" !== typeof ee || !("content" in ee)) return null;
        const {
          chatMsgId: Me,
          worldCodeLineId: Pe,
          content: Be,
          chatterEId: fe,
          chatterObjectsToReplay: Ee
        } = ee;
        return {
          serverChatMsgId: null !== Me && void 0 !== Me ? Me : void 0,
          worldCodeLineId: null !== Pe && void 0 !== Pe ? Pe : void 0,
          content: Be,
          chatterEId: void 0 === fe || null === fe ? void 0 : String(fe),
          chatterObjectsToReplay: Ee
        }
      }((0, ke.c)(ee.payload));
      null !== Me && ge.i.cU("chat", Me, !0)
    })), (0, me.j)(Ue.kc.ChatRemoved, (ee => {
      if (ee.payloadKind === Ke.dc.Msgpack) {
        const {
          chatMsgId: Me
        } = (0, ke.c)(ee.payload);
        ge.i.cU("chatRemoved", Me, !0)
      }
    }));
    const Oe = {
        chatReceived: (0, Fe.m)((function(ee) {
          var Me, Pe, Be;
          return {
            id: ee,
            name: null !== (Me = de.g.getName(ee)) && void 0 !== Me ? Me : null,
            local: (0, ie.f)() === ee,
            profileEffect: null !== (Pe = null === (Be = (0, de.j)(ee)) || void 0 === Be ? void 0 : Be.profileEffect) && void 0 !== Pe ? Pe : null
          }
        })),
        chatRemoved: Fe.q
      },
      Re = {
        sendChatMessage(ee) {
          var Me, Pe;
          let {
            lN: Be,
            channelName: fe
          } = ee;
          return null !== (Me = null === (Pe = (0, Ne.e)()) || void 0 === Pe ? void 0 : Pe.clientApi.sendChat(Be, fe)) && void 0 !== Me && Me
        }
      };
    var ue = Pe(219),
      Ze = Pe(2293),
      Se = Pe(43585),
      re = Pe(42379);
    const Ie = [0, 0, 0],
      De = {
        codeBlockClickable(ee) {
          var Me;
          const Pe = (0, Ne.e)();
          if (null === Pe || void 0 === Pe || !Pe.isSessionLive) return !1;
          const Be = Pe.api;
          if (0 !== (Se.y.playerFlags(Be.apiView, 0) & Se.Gd.Crouching)) return !1;
          const fe = Be.queries.directorEntity(Be.localId) >= Se.wb.BYTES ? Be.memoryData(Be.scratch(), Se.wb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === fe) return !1;
          for (let Ee = 0; Ee < 3; Ee++) Ie[Ee] = Se.wb.feet(fe, 0, Ee);
          return Ie[1] += Se.wb.eyeHeight(fe, 0), (0, re.d)(Ie, ee, null !== (Me = Ze.e.get("blockReach")) && void 0 !== Me ? Me : ue.e.kR)
        }
      },
      be = {
        clickCodeBlock(ee) {
          var Me;
          null === (Me = (0, Ne.e)()) || void 0 === Me || Me.clickCodeBlock(ee)
        }
      };
    var ve = Pe(43599),
      ne = Pe(43827),
      Ae = Pe(1211),
      ae = Pe(41616),
      oe = Pe(5928),
      we = Pe(43609),
      Je = Pe(43593),
      Xe = Pe(43611);

    function le(ee) {
      if (null === ee) return null;
      const Me = [];
      for (const Pe of ee) {
        const ee = Object.keys(Pe)[0];
        if ("je" === ee) {
          const {
            str: ee,
            style: Be,
            clickableUrl: fe
          } = Pe.je, Ee = Object.keys(ee)[0], Ne = ee[Ee];
          "string" !== Ee && "styledEntityName" !== Ee && "styledTranslatedText" !== Ee || Me.push({
            str: Ne,
            style: Be,
            clickableUrl: fe
          })
        } else Me.push(Pe[ee])
      }
      return Me
    }
    const Ge = {
      screenPos(ee) {
        var Me, Pe;
        return null !== (Me = null === (Pe = (0, Ne.e)()) || void 0 === Pe ? void 0 : Pe.renderFrame.projectWorldPosToScreenPos(ee)) && void 0 !== Me ? Me : {
          x: 0,
          y: 0
        }
      }
    };
    let Ve = !1;

    function ye() {
      Ve || (Ve = !0, (0, me.j)(Ue.kc.ProgressBarUpdate, (ee => {
        const Me = (0, Xe.j)(ee);
        (0, Xe.e)(Me) && ge.i.cU("progressBarUpdate", Me, !0)
      })), (0, me.j)(we.y, (ee => {
        const Me = (0, Xe.g)(we.y, ee);
        Me && ge.i.cU("middleScreenBarInitiate", {
          duration: Me.GP,
          yP: Me.yP,
          horizBarRemOffset: Me.LP
        }, !0)
      })), (0, me.j)(Ue.kc.RemoveMiddleScreenBar, (() => {
        ge.i.cU("middleScreenBarRemove")
      })), (0, me.j)(we.Z, (ee => {
        const Me = (0, Xe.g)(we.Z, ee);
        if (Me) {
          var Pe;
          const ee = Me.EM ? null === (Pe = (0, Ne.e)()) || void 0 === Pe ? void 0 : Pe.renderFrame.projectDirectionToScreenPos(Me.EM) : void 0;
          ge.i.cU("sendHitmarker", {
            fM: Me.fM,
            screenPos: ee
          }, !0)
        }
      })), (0, me.j)(we.cb, (ee => {
        const Me = (0, Xe.g)(we.cb, ee);
        if (Me) {
          const {
            id: ee,
            position: Pe,
            style: Be,
            ME: fe,
            fE: Ee
          } = Me;
          ge.i.cU("setDirectionArrow", {
            id: ee,
            position: Pe,
            style: Be,
            text: le(fe),
            fE: Ee
          }, !0)
        }
      })), (0, me.j)(we.f, (ee => {
        const Me = (0, Xe.g)(we.f, ee);
        Me && ge.i.cU("clearDirectionArrow", {
          id: Me.id
        }, !0)
      })), (0, me.j)(we.p, (ee => {
        const Me = (0, Xe.g)(we.p, ee);
        Me && ge.i.cU("flyingMiddleMessage", {
          content: le(Me.ce),
          he: Me.he,
          te: Me.te
        }, !0)
      })), (0, me.j)(Ue.kc.WorldVariation, (ee => {
        const Me = (0, Xe.j)(ee);
        if ("string" === typeof Me) {
          const ee = Me === Ae.h ? null : {
            message: `Currently loaded as variation: ${Me}`,
            type: "Warning"
          };
          ge.i.cU("showPermanentBottomMessage", ee, !0)
        }
      })), (0, me.j)(we.K, (ee => {
        const Me = (0, Xe.g)(we.K, ee);
        Me && function(ee, Me) {
          const {
            type: Pe,
            params: Be
          } = (0, ae.i)(Me), fe = {
            ...Be
          };
          for (const Ee of ae.e) fe[Ee] && (fe[Ee] = le(fe[Ee]));
          oe.e.queueQTE(ee, Pe, fe).getResult().then((Me => {
            var Pe;
            "boolean" === typeof Me && (null === (Pe = (0, Ne.e)()) || void 0 === Pe || Pe.send(Je.c.QteResponse, {
              qteId: ee,
              qteResponse: Me
            }))
          }))
        }(Me.id, Me.uB)
      })), (0, me.j)(we.R, (ee => {
        const Me = (0, Xe.g)(we.R, ee);
        "number" === typeof Me && oe.e.cancelQTE(Me)
      })), (0, me.f)((() => {
        oe.e.reset()
      })), (0, me.h)((() => {
        oe.e.reset()
      })), (0, me.j)(Ue.kc.EditItemCraftingRecipes, (ee => {
        const Me = (0, Xe.j)(ee);
        (0, Xe.e)(Me) && ge.i.cU("craftingRecipesEdited", {
          itemName: Me.craftingRecipeItemName,
          recipesForItem: Me.recipesForItem
        })
      })), (0, me.j)(we.Q, (ee => {
        const Me = (0, Xe.g)(we.Q, ee);
        Me && ge.i.cU("craftingRecipesEdited", {
          itemName: Me.ZE,
          recipesForItem: []
        })
      })))
    }
    var Le = Pe(24);
    const Ce = [{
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

    function We(ee) {
      return Se.y.playerFlags(ee.api.apiView, 0)
    }
    const Ye = {
        freeCamera: (0, ie.b)((ee => () => {
          const Me = ee.isSessionLive && 0 !== (We(ee) & Se.Gd.FreeCamMoves),
            Pe = ee.freeCameraAllowed() && null === Le.d.get("scriptedCameraFacing");
          return Ce[(Pe ? 2 : 0) + (Me ? 1 : 0)]
        }), Ce[0], (ee => (0, Ee.o)(ee)))
      },
      Te = {
        setFreeCameraMovesFly: ee => {
          var Me;
          null === (Me = (0, Ne.e)()) || void 0 === Me || Me.setFreeCameraMovesFly(ee)
        }
      },
      xe = {
        freeCameraPos: () => {
          const ee = (0, Ne.e)();
          return null !== ee && void 0 !== ee && ee.isSessionLive && ee.renderFrame.hasView && 0 !== (We(ee) & Se.Gd.FreeCam) ? ee.renderFrame.cameraPosition : null
        }
      };
    var He = Pe(41767);
    let qe = !1,
      ze = !1;

    function pe() {
      const ee = (0, Ne.e)();
      if (null === ee || void 0 === ee || !ee.isSessionLive) return void(qe = !1);
      const Me = 0 !== (Se.y.playerFlags(ee.api.apiView, 0) & Se.Gd.FreeCam);
      Me !== qe && (qe = Me, (0, He.c)(Me))
    }
    var ce = Pe(349),
      je = Pe(39497),
      se = Pe(2300);
    var he = Pe(40927),
      te = Pe(43831),
      eM = Pe(43625);
    const MM = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let PM = "off";

    function BM(ee) {
      var Me;
      return null === ee ? null : {
        label: null !== (Me = (0, te.b)(ee, "interactionPrompt")) && void 0 !== Me ? Me : null
      }
    }
    const fM = new Map([
      [Se.tc.Open, {
        label: Fe.h.open
      }],
      [Se.tc.Close, {
        label: Fe.h.close
      }],
      [Se.tc.Milk, {
        label: Fe.h.milk
      }],
      [Se.tc.Shear, {
        label: Fe.h.shear
      }],
      [Se.tc.Tame, {
        label: Fe.h.tame
      }],
      [Se.tc.Feed, {
        label: Fe.h.feed
      }],
      [Se.tc.Ride, {
        label: Fe.h.ride
      }]
    ]);
    class EM {
      constructor() {
        this.target = MM, this.bQ = Se.Vc, this.optionName = null, this.pickaxe = new Fe.d
      }
      read(ee) {
        var Me;
        const Pe = Se.y.targetBlockId(ee.api.apiView, 0);
        Pe !== this.bQ && (this.bQ = Pe, this.optionName = Pe === Se.Vc ? null : `${ee.tables.getMetaInfo(Pe).rootName}CrosshairText`);
        const Be = null === this.optionName ? null : null !== (Me = ee.tables.getClientOption(this.optionName)) && void 0 !== Me ? Me : null;
        this.pickaxe.update(function(ee, Me) {
          var Pe, Be, fe;
          if (0 === (Se.y.playerFlags(ee.api.apiView, 0) & Se.Gd.Breaking) || Me === Se.Vc || 0 === Me) return null;
          const {
            tables: Ee
          } = ee;
          if (!0 === Ee.getClientOption("creative")) return null;
          const Ne = Ee.nameOfId(Me),
            Qe = null === (Pe = ee.items.Gg()) || void 0 === Pe ? void 0 : Pe.name,
            Fe = null !== (Be = Ee.getItemStat(Ne, "harvestLevel")) && void 0 !== Be ? Be : 0;
          return (0, ce.Ec)({
            blockHarvestType: Ee.getDefaultItemStat(Ne, "harvestType"),
            blockHarvestLevel: Ee.getDefaultItemStat(Ne, "harvestLevel"),
            harvestLevel: Fe,
            heldToolType: void 0 === Qe ? void 0 : Ee.getDefaultItemStat(Qe, "harvests"),
            heldToolLevel: void 0 === Qe ? void 0 : Ee.getDefaultItemStat(Qe, "level")
          }) && null !== (fe = je.m[Fe]) && void 0 !== fe ? fe : null
        }(ee, Pe)), ee.watchPromptPick(PM);
        const fe = "touch" === PM ? function(ee) {
          var Me;
          const Pe = ee.interactLabel;
          return Pe === Se.tc.Entity ? BM(ee.promptEntity) : Pe === Se.tc.TameWith ? {
            label: (0, Fe.z)(ee.tables.nameOfId(ee.interactIcon))
          } : null !== (Me = fM.get(Pe)) && void 0 !== Me ? Me : null
        }(ee) : BM(ee.promptEntity);
        return this.target = (0, se.r)(this.target, {
          interactPrompt: fe,
          blockText: Be,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let NM = null;
    const QM = {
      current: () => {
        var ee, Me;
        return null !== (ee = null === (Me = NM) || void 0 === Me ? void 0 : Me.target) && void 0 !== ee ? ee : MM
      },
      watch: ee => {
        const Me = new EM;
        NM = Me;
        const Pe = (0, ie.j)((Pe => {
          let Be = Me.read(Pe);
          ee(Be);
          const fe = (0, Ee.r)((() => {
            const fe = Me.read(Pe);
            fe !== Be && (Be = fe, ee(fe))
          }));
          return () => {
            fe(), Pe.watchPromptPick("off")
          }
        }));
        return () => {
          Pe(), NM === Me && (NM = null)
        }
      }
    };
    let FM = Number.NEGATIVE_INFINITY;
    const gM = {
        health: Fe.u,
        aura: Fe.j,
        hotbar: eM.b.states.hotbar,
        heldItemAim: eM.b.states.heldItemAim,
        crouching: (0, ie.b)((ee => function(ee) {
          const Me = () => 0 !== (Se.y.playerFlags(ee.apiView, 0) & Se.Gd.Crouching);
          return {
            current: Me,
            watch(ee) {
              let Pe = Me();
              return (0, Ee.o)((() => {
                const Be = Me();
                Be !== Pe && (Pe = Be, ee(Be))
              }))
            }
          }
        }(ee.api).current), !1, (ee => (0, Ee.o)(ee))),
        flight: (0, ie.b)((ee => () => function(ee) {
          const Me = Se.y.playerFlags(ee.apiView, 0);
          return (0, Fe.s)(0 !== (Me & Se.Gd.CanFly), 0 !== (Me & Se.Gd.Flying))
        }(ee.api)), (0, Fe.s)(!1, !1), (ee => (0, Ee.o)(ee))),
        gliderBoostFuel: (0, ie.b)((ee => () => Se.y.gliderBoostFuel(ee.api.apiView, 0)), 0, (ee => (0, Ee.o)(ee))),
        crosshairTarget: QM
      },
      UM = {
        hotbarSlotRequested: eM.b.events.hotbarSlotRequested,
        hotbarScrolled: eM.b.events.hotbarScrolled,
        numberKeyPressed: eM.b.events.numberKeyPressed,
        shotDamageToShow: (0, Fe.x)((ee => !0 === (0, te.b)(ee, "showDamageAmounts")))
      },
      KM = {
        selectHotbarSlot: eM.b.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: ee => {
          PM = ee
        }
      },
      kM = {
        momentumFrac: function() {
          var ee, Me, Pe;
          const Be = (0, Ne.e)(),
            fe = null === Be || void 0 === Be || null === (ee = Be.items.Gg()) || void 0 === ee || null === (Me = ee.attributes) || void 0 === Me || null === (Pe = Me.customAttributes) || void 0 === Pe ? void 0 : Pe.enchantments;
          if (null === Be) return FM = Number.NEGATIVE_INFINITY, 0;
          const Ee = performance.now();
          return 0 !== (Se.y.playerFlags(Be.api.apiView, 0) & Se.Gd.Breaking) && (FM = Ee), null === fe || void 0 === fe || !fe.Momentum || Ee - FM >= he.e ? 0 : Math.max(0, Se.y.momentumFrac(Be.api.apiView, 0))
        }
      };
    var iM = Pe(43587);
    const dM = {
      lobbyManage(ee) {
        var Me;
        null === (Me = (0, Ne.e)()) || void 0 === Me || Me.send(Je.c.LobbyManage, ee)
      }
    };
    var mM = Pe(1408),
      OM = Pe(39017),
      RM = Pe(10242),
      uM = Pe(1901),
      ZM = Pe(3501),
      SM = Pe(5951);
    let rM = !1;

    function IM(ee) {
      rM = ee
    }

    function DM() {
      "inGame" !== Le.d.get("gameState") || (0, uM.v)() || ge.i.cU("ctrlCrouchWithoutFullscreen")
    }
    let bM = !1;
    const vM = {
        OpenEmoteWheel: () => {
          IM(!0), bM = !0, queueMicrotask((() => {
            bM && (bM = !1, ge.i.cU("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          ge.i.cU("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, OM.c)() || ge.i.cU("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, OM.c)() || ge.i.cU("XKeyPressed")
        },
        CtrlCrouch: DM,
        "primary-fire": () => {
          ge.i.cU("mouseState", {
            OQ: mM.c.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          ge.i.cU("mouseState", {
            OQ: mM.c.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          ge.i.cU("mouseState", {
            OQ: mM.c.TouchDownLong,
            isDown: !0
          })
        }
      },
      nM = {
        OpenEmoteWheel: () => {
          IM(!1), bM ? (bM = !1, (0, RM.e)() || ge.i.cU("requestEmoteWheelHoldOpen")) : ge.i.cU("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: DM,
        "primary-fire": () => {
          ge.i.cU("mouseState", {
            OQ: mM.c.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          ge.i.cU("mouseState", {
            OQ: mM.c.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          ge.i.cU("mouseState", {
            OQ: mM.c.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let AM = !1;

    function aM() {
      AM || (AM = !0, (0, SM.k)((ee => {
        if ((0, fe.c)()) return;
        const Me = (0, SM.i)(ee) ? "primary-fire" : ee.action;
        var Pe;
        if (ee.down) {
          if (0 === (ee.flags & ZM.d.Synthetic)) {
            var Be;
            null === (Be = vM[Me]) || void 0 === Be || Be.call(vM)
          }
        } else null === (Pe = nM[Me]) || void 0 === Pe || Pe.call(nM)
      })))
    }
    var oM = Pe(340),
      wM = Pe(105),
      JM = Pe(36),
      XM = Pe(43698),
      lM = Pe(1551),
      GM = Pe(3520);
    let VM = !1;
    const yM = {
      sendCodeCollab(ee) {
        var Me;
        null === (Me = (0, Ne.e)()) || void 0 === Me || Me.send(Je.c.CodeCollab, (0, Je.k)(ee), (0, GM.g)(ee))
      }
    };
    var LM = Pe(41683),
      CM = Pe(10157);
    let WM = null,
      YM = !1,
      TM = null;

    function xM() {
      return "inGame" === Le.d.get("gameState") && !(0, OM.c)()
    }
    const HM = {
        OpenInventory: ee => {
          (0, uM.M)(ee, "inventory", (0, iM.l)())
        },
        OpenShop: ee => {
          WM && xM() && (0, uM.I)(ee, oM.r.SHOP, !WM.shopIsEmpty(Ze.e.get("shopInfo")))
        },
        OpenLobbyLeaderboard: ee => {
          var Me, Pe;
          xM() && (0, uM.Q)(ee, (0, LM.e)({
            lobbyLeaderboardInfo: Ze.e.get("lobbyLeaderboardInfo"),
            lobbyManage: Ze.e.get("lobbyManage")
          }), null !== (Me = null === (Pe = WM) || void 0 === Pe ? void 0 : Pe.getClientGameLeaderboardKey()) && void 0 !== Me ? Me : null)
        },
        OpenTasksAndLeaderboard: ee => {
          var Me;
          const Pe = null === (Me = WM) || void 0 === Me ? void 0 : Me.getClientGameMapKey();
          Pe ? (0, uM.T)(ee, !0, Pe) : (0, uM.M)(ee, "retentionFeatures", !(!Ze.e.get("_tasks") && !Ze.e.get("_availableLeaderboards")))
        },
        OpenInviteLink: ee => {
          (0, uM.M)(ee, "inviteLink", wM.featureFlags.canUseInviteLinks)
        },
        OpenCodeEditor: ee => {
          xM() && function(ee) {
            const Me = (0, Ne.e)(),
              Pe = null !== Me && void 0 !== Me && Me.isSessionLive ? Me.api : null,
              Be = Pe ? Pe.pI(Pe.localId) : null;
            (0, uM.T)(ee, null !== Be && (0, GM.d)((0, lM.c)()), (() => {
              (0, GM.k)(Be)
            }))
          }(ee)
        },
        HideUi: () => {
          ge.i.cU("showUi", !1)
        }
      },
      qM = {
        HideUi: () => {
          ge.i.cU("showUi", !0)
        }
      };

    function zM() {
      YM || (YM = !0, Pe.e(184).then((() => Pe(65955))).then((ee => {
        WM = ee
      }), (ee => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", ee)
      })), (0, XM.B)((ee => {
        ee || !(0, XM.k)() || (0, wM.isMobile)() || !JM.k.getItem("disableFullscreen") || (0, uM.s)() || Le.d.set({
          openEverythingMenuName: oM.r.SETTINGS
        })
      })), (0, SM.k)((ee => {
        let {
          action: Me,
          down: Pe,
          press: Be
        } = ee;
        var Ee, Ne;
        (0, fe.c)() || (Pe ? null === (Ee = HM[Me]) || void 0 === Ee || Ee.call(HM, function(ee) {
          var Me;
          if (0 === ee || (null === (Me = TM) || void 0 === Me ? void 0 : Me.press) !== ee) {
            const Me = {
              press: ee,
              event: (0, CM.b)("inputAction")
            };
            TM = Me, queueMicrotask((() => {
              TM === Me && (TM = null)
            }))
          }
          return TM.event
        }(Be)) : null === (Ne = qM[Me]) || void 0 === Ne || Ne.call(qM))
      })))
    }
    var pM = Pe(41613),
      cM = Pe(41603),
      jM = Pe(41594);
    const sM = {
      completeTask(ee) {
        var Me;
        null === (Me = (0, Ne.e)()) || void 0 === Me || Me.send(Je.c.CompleteTask, (0, Je.l)(ee))
      },
      setServerCookie(ee) {
        var Me;
        let {
          key: Pe,
          value: Be
        } = ee;
        null === (Me = (0, Ne.e)()) || void 0 === Me || Me.send(Je.c.GeneralCookieSet, (0, Je.p)({
          lU: Pe,
          GU: Be
        }))
      },
      achievementRequest(ee) {
        var Me;
        null === (Me = (0, Ne.e)()) || void 0 === Me || Me.send(Je.c.AchievementRequest, (0, Je.f)(JSON.stringify(ee)))
      },
      answerUiRequest(ee) {
        var Me;
        let {
          id: Pe,
          fU: Be
        } = ee;
        null === (Me = (0, Ne.e)()) || void 0 === Me || Me.send(Je.c.UiRequestResp, (0, Je.N)({
          vQ: Pe,
          nQ: Be,
          AQ: 5
        }))
      },
      chooseRewardedAd(ee) {
        var Me;
        let {
          id: Pe,
          fU: Be
        } = ee;
        null === (Me = (0, Ne.e)()) || void 0 === Me || Me.send(Je.c.UiRequestResponded, (0, Je.J)({
          id: Pe,
          fU: Be
        }))
      },
      requestLeaderboard(ee) {
        var Me;
        let {
          category: Pe,
          timeframe: Be,
          seeTop: fe
        } = ee;
        null === (Me = (0, Ne.e)()) || void 0 === Me || Me.send(Je.c.LeaderboardRequest, {
          category: Pe,
          timeframe: Be,
          seeTop: fe
        })
      }
    };
    let hM = !1;
    const tM = ue.e.gR / 2,
      eP = [tM, -tM, -tM, -tM, tM, tM, -tM, tM],
      MP = [0, 0, 0];

    function PP(ee, Me, Pe) {
      for (let Be = 0; Be < ee.length; Be += 2)
        if (ee[Be] === Me && ee[Be + 1] === Pe) return !0;
      return !1
    }
    const BP = {
      blocksStandingOn: function() {
        const ee = (0, Ne.e)();
        if (null === ee) return [];
        const {
          api: Me,
          chunks: Pe,
          tables: Be
        } = ee;
        if (!Me.readPosition(Me.localId, MP)) return [];
        const [fe, Ee, Qe] = MP, Fe = Math.ceil(Ee) - 1, ge = [], Ue = [];
        for (let Ne = 0; Ne < eP.length; Ne += 2) {
          const ee = fe + eP[Ne],
            Me = Qe + eP[Ne + 1];
          if (Number.isInteger(ee) || Number.isInteger(Me)) continue;
          const Ee = Math.floor(ee),
            Ke = Math.floor(Me);
          if (PP(Ue, Ee, Ke)) continue;
          const ke = Pe.bQ(Ee, Fe, Ke);
          Be.isSolidBlockId(ke) && (Ue.push(Ee, Ke), ge.push(Be.nameOfId(ke)))
        }
        return ge
      },
      dropAhead: function() {
        const ee = (0, Ne.e)();
        return null !== ee && 0 !== (Se.y.playerFlags(ee.api.apiView, 0) & Se.Gd.DropAhead)
      }
    };
    var fP = Pe(39413),
      EP = Pe(41652),
      NP = Pe(36286),
      QP = Pe(1605),
      FP = Pe(43634);
    const gP = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      UP = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function KP() {
      const ee = new Set;
      return {
        add: Me => (ee.add(Me), () => {
          ee.delete(Me)
        }),
        fire() {
          for (const Me of ee) Me()
        }
      }
    }
    const kP = Object.freeze([]);

    function iP(ee, Me) {
      let Pe, {
        rereads: Be,
        followLocalId: fe
      } = Me;
      const Ne = () => (Pe = (0, se.r)(Pe, ee()), Pe);
      return {
        current: Ne,
        watch(ee) {
          const Me = (0, de.d)((Me => {
            Be(Me) && ee(Ne())
          }));
          if (!fe) return Me;
          let Pe = (0, ie.f)();
          const Qe = (0, Ee.r)((() => {
            const Me = (0, ie.f)();
            Me !== Pe && (Pe = Me, ee(Ne()))
          }));
          return () => {
            Me(), Qe()
          }
        }
      }
    }
    const dP = {
        players: iP((function() {
          const ee = de.g.ids(),
            Me = {};
          for (const Ee of ee) {
            var Pe, Be, fe;
            Me[Ee] = {
              name: null !== (Pe = de.g.getName(Ee)) && void 0 !== Pe ? Pe : null,
              ranks: null !== (Be = de.g.getSetting(Ee, "ranks")) && void 0 !== Be ? Be : kP,
              cosmetics: null !== (fe = (0, de.j)(Ee)) && void 0 !== fe ? fe : null
            }
          }
          return {
            ids: ee,
            byId: Me,
            localId: (0, ie.f)()
          }
        }), {
          rereads: ee => "roster" !== ee.kind || ee.members || ee.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: iP((function() {
          const ee = {};
          for (const fe of de.g.ids()) {
            var Me, Pe, Be;
            ee[fe] = {
              colour: null !== (Me = de.g.getSetting(fe, "colorInLobbyLeaderboard")) && void 0 !== Me ? Me : null,
              values: null !== (Pe = de.g.getSetting(fe, "lobbyLeaderboardValues")) && void 0 !== Pe ? Pe : null,
              tags: null !== (Be = de.g.getSetting(fe, "lobbyLeaderboardTags")) && void 0 !== Be ? Be : null
            }
          }
          return ee
        }), {
          rereads: function(ee) {
            if ("roster" !== ee.kind) return "reset" === ee.kind;
            const {
              members: Me,
              settings: Pe
            } = ee;
            return Me || Pe.has("colorInLobbyLeaderboard") || Pe.has("lobbyLeaderboardValues") || Pe.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      mP = {
        cosmeticsUpdated: {
          watch: ee => (0, de.d)((Me => {
            if ("cosmetics" !== Me.kind) return;
            const Pe = (0, ie.f)();
            ee(Me.updates.map((ee => {
              let {
                XE: Me,
                lE: Be,
                GE: fe
              } = ee;
              return {
                local: Me === Pe,
                lE: Be,
                GE: fe
              }
            })))
          }))
        }
      };
    var OP = Pe(4178),
      RP = Pe(2034),
      uP = Pe(712),
      ZP = Pe(43756);
    let SP = !1,
      rP = null;
    const IP = {
      setShopOpen(ee) {
        var Me;
        null === (Me = (0, Ne.e)()) || void 0 === Me || Me.send(Je.c.ShopMenuChanged, (0, Je.C)(ee))
      },
      buyShopItem(ee) {
        var Me;
        let {
          categoryKey: Pe,
          itemKey: Be,
          userInput: fe
        } = ee;
        null === (Me = (0, Ne.e)()) || void 0 === Me || Me.send(Je.c.ItemBought, {
          categoryKey: Pe,
          itemKey: Be,
          shopVersion: Ze.e.get("_shopVersion"),
          userInput: fe
        })
      }
    };
    let DP = !1;
    var bP = Pe(5964);
    const vP = ZM.A.LookFrozen | ZM.A.ClicksSuppressed;

    function nP(ee, Me) {
      var Pe;
      null !== (Pe = (0, Ne.e)()) && void 0 !== Pe && Pe.send(ee, Me) || console.warn(`[bloxd-wasm-client] message ${ee} not sent: no live game or the core's command ring is full`)
    }(0, me.j)(we.gb, (ee => {
      const Me = (0, Xe.g)(we.gb, ee);
      void 0 !== Me && ge.i.cU("setDiscordReportKey", Me)
    }));
    const AP = {
      ignorePlayer(ee) {
        nP(Je.c.IgnoreUser, (0, Je.r)({
          YU: ee
        }))
      },
      reportPlayer(ee) {
        let {
          playerId: Me,
          chatMsgId: Pe,
          contextChatMsgIds: Be,
          policy: fe,
          details: Ee
        } = ee;
        nP(Je.c.UserReport, (0, Je.Y)({
          AU: Me,
          aU: Pe,
          policy: fe,
          Xg: Ee,
          oU: Be
        }))
      },
      reportWorldCodeChat(ee) {
        let {
          chatMsgId: Me,
          policy: Pe,
          details: Be
        } = ee;
        nP(Je.c.UserReport, (0, Je.Y)({
          AU: "",
          aU: Me,
          policy: Pe,
          Xg: Be,
          oU: []
        }))
      },
      requestDiscordReportKey(ee) {
        nP(Je.c.ReqDiscordReportKey, (0, Je.y)(ee))
      },
      reportLobbyOrGame(ee) {
        let {
          target: Me,
          policy: Pe,
          details: Be
        } = ee;
        "customGame" === Me ? nP(Je.c.CustomGameReport, (0, Je.o)({
          policy: Pe,
          Xg: Be
        })) : nP(Je.c.LobbyReport, (0, Je.s)({
          policy: Pe,
          Xg: Be
        }))
      },
      updateMyCosmetic(ee) {
        nP(Je.c.UpdateMyCosmetic, (0, Je.U)(ee))
      },
      holdEmoteWheel(ee) {
        !ee || rM ? (0, bP.h)(vP, ee ? vP : 0) : ge.i.cU("requestEmoteWheelHoldRelease")
      }
    };
    var aP = Pe(43834),
      oP = Pe(10699),
      wP = Pe(42405);
    const JP = [0, 0, 0],
      XP = [0, 0, 0],
      lP = [0, 0, 0],
      GP = {
        blockAtViewPoint(ee) {
          let {
            x: Me,
            y: Pe
          } = ee;
          const Be = (0, Ne.e)();
          if (null === Be || void 0 === Be || !Be.renderFrame.hasView) return null;
          const {
            renderFrame: fe,
            clientApi: Ee,
            api: Qe
          } = Be;
          let Fe = 0;
          return (0, wP.g)(((ee, Me, Pe) => (Fe = Ee.getBlockId(ee, Me, Pe), 0 !== Fe)), fe.cameraPosition, (0, wP.k)((ee => Se.y.viewProj(Qe.apiView, 0, ee)), Me, Pe, JP), wP.e, XP, lP) ? {
            pos: [XP[0], XP[1], XP[2]],
            normal: [lP[0], lP[1], lP[2]],
            name: (0, oP.f)(Fe)
          } : null
        }
      },
      VP = {
        setBlockHighlight(ee) {
          var Me;
          null === (Me = (0, Ne.e)()) || void 0 === Me || Me.setBlockHighlight(ee)
        }
      };
    var yP = Pe(2277),
      LP = Pe(38933),
      CP = Pe(43737),
      WP = Pe(43842),
      YP = Pe(2315),
      TP = Pe(258);
    const xP = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      HP = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * xP.fallbackRem,
        asked: new Set
      },
      qP = 2e3,
      zP = 4;
    let pP = [],
      cP = !1,
      jP = !1,
      sP = !1;
    const hP = new Set,
      tP = [];
    let eB = 0,
      MB = null;

    function PB() {
      return cP && (0, LP.g)()
    }

    function BB() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Be.gameBridge.latest("inventory");
      if (sP && !jP) {
        for (const Pe of ee.player) {
          var Me;
          if (null !== Pe) fB(null !== (Me = Pe.icon) && void 0 !== Me ? Me : Pe.name, xP)
        }
        for (const ee of [...Se.K, ...pP]) fB(ee, HP);
        NB()
      }
    }

    function fB(ee, Me) {
      Me.asked.has(ee) || hP.has(ee) || ("model" === Be.gameBridge.lookup("itemIcon", ee).kind ? (Me.asked.add(ee), tP.push({
        name: ee,
        slot: Me
      })) : hP.add(ee))
    }

    function EB(ee) {
      pP = ee, BB()
    }

    function NB() {
      !sP || jP || null !== MB || 0 === tP.length || eB >= zP || (MB = (0, TP.b)((() => {
        MB = null;
        const ee = tP.shift();
        void 0 !== ee && sP && (eB++, async function(ee, Me) {
          var Pe, fe;
          if (await (0, LP.l)(), !sP) return void Me.asked.delete(ee);
          if (!(0, LP.g)()) return void(jP = !0);
          const Ee = window.devicePixelRatio,
            Ne = null !== (Pe = null === (fe = document.querySelector(Me.icon)) || void 0 === fe ? void 0 : fe.getBoundingClientRect().width) && void 0 !== Pe ? Pe : 0,
            Qe = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            Fe = Math.round((Ne > 0 ? Ne : Me.fallbackRem * Qe) * Ee);
          try {
            await Be.gameBridge.query("blockIcon", {
              name: ee,
              size: Fe,
              lineWidth: (0, YP.d)(Ee)
            }) || Me.asked.delete(ee)
          } catch {
            Me.asked.delete(ee)
          }
        }(ee.name, ee.slot).finally((() => {
          eB--, NB()
        })), NB())
      }), {
        timeoutMs: qP
      }))
    }
    var QB = Pe(5480),
      FB = Pe(5444),
      gB = Pe(43847),
      UB = Pe(4737),
      KB = Pe(4743);
    let kB = null,
      iB = null;

    function dB(ee) {
      const Me = ee.startsWith(KB.k),
        [Pe, Be = Pe, fe = Pe] = (Me ? ee.slice(KB.k.length) : ee).split(KB.j);
      return {
        top: Pe,
        left: Be,
        right: fe,
        half: Me
      }
    }

    function mB(ee) {
      const Me = null === kB ? void 0 : (0, UB.e)(ee),
        Pe = void 0 === Me ? 0 : kB.codes[Me];
      return 0 === Pe ? void 0 : kB.pool[Pe - 1]
    }
    var OB = Pe(4728),
      RB = Pe(5438),
      uB = Pe(5473),
      ZB = Pe(38534),
      SB = Pe(38540);
    const rB = "item:";
    let IB = null,
      DB = null,
      bB = null,
      vB = null,
      nB = !1,
      AB = !1;

    function aB() {
      return AB || (AB = !0, (0, uB.m)().then((ee => {
        ee && (0, yP.c)()
      }))), bB ??= Promise.all([(0, OB.g)(), (iB ??= Pe.e(1).then((() => Pe(65974))).then((ee => {
        let {
          BLOCK_FACE_RUNS: Me,
          BLOCK_FACES: Pe,
          MAX_FACE_ITEM_ID: Be
        } = ee;
        kB = {
          codes: (0, KB.z)(Me, Be + 1),
          pool: Pe.split(KB.r).map(dB)
        }
      }), (ee => {
        throw iB = null, ee
      })), iB), (0, SB.h)(), Pe.e(236).then((() => Pe(36133)))]).then((ee => {
        let [, , Me, Pe] = ee;
        Me.followBundledTextures(), IB = Me, DB = Pe, (0, yP.c)()
      }), (ee => {
        bB = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", ee)
      })), bB
    }

    function oB(ee) {
      var Me, Pe;
      return null !== (Me = null === (Pe = (0, ZB.h)()) || void 0 === Pe ? void 0 : Pe.textureUrl(ee)) && void 0 !== Me ? Me : IB.itemSpriteUrl(ee)
    }

    function wB(ee) {
      var Me, Pe;
      return null !== (Me = null === (Pe = (0, ZB.h)()) || void 0 === Pe ? void 0 : Pe.textureUrl(ee)) && void 0 !== Me ? Me : IB.blockTextureUrl(ee)
    }

    function JB(ee) {
      var Me;
      return null !== (Me = (0, OB.e)(ee)) && void 0 !== Me ? Me : ee
    }

    function XB(ee, Me) {
      var Pe, Be, fe;
      return null !== (Pe = null !== (Be = null !== (fe = wB(ee)) && void 0 !== fe ? fe : null === Me || void 0 === Me ? void 0 : Me.rotated[ee]) && void 0 !== Be ? Be : null === Me || void 0 === Me ? void 0 : Me.animated[ee]) && void 0 !== Pe ? Pe : IB.notFoundUrl()
    }

    function lB(ee) {
      return void 0 !== (0, UB.e)(ee) ? ee : /^[1-9][0-9]*$/.test(ee) ? (0, UB.h)(Number(ee)) : void 0
    }

    function GB(ee) {
      var Me;
      if (ee.startsWith(rB)) {
        var Pe;
        const Me = (0, OB.e)(ee.slice(5));
        return null !== (Pe = void 0 === Me ? null : oB(Me)) && void 0 !== Pe ? Pe : IB.notFoundUrl()
      }
      return null !== (Me = IB.particleUrl(ee)) && void 0 !== Me ? Me : IB.notFoundUrl()
    }

    function VB(ee, Me) {
      return "StairsBlock" === ee ? ee : Me ? "SlabBlock" : "CubeBlock"
    }
    const yB = {
        async blockIcon(ee) {
          var Me;
          let {
            name: Be,
            size: fe,
            lineWidth: Ee
          } = ee;
          await aB();
          const Ne = null !== (Me = lB(Be)) && void 0 !== Me ? Me : Be,
            Qe = (0, uB.e)(Ne, fe, Ee);
          if (null !== Qe) return Qe;
          const Fe = mB(Ne),
            ge = (0, UB.e)(Ne),
            Ue = void 0 === ge || null === DB ? void 0 : DB.itemTypeNameOf(ge);
          if (null === IB || void 0 === Fe) return "";
          const Ke = [Fe.top, Fe.left, Fe.right].some((ee => null === wB(ee))),
            ke = Ke ? await (vB ??= Pe.e(249).then((() => Pe(36333))).then((ee => (nB && (nB = !1, (0, yP.c)()), {
              rotated: ee.rotatedBlockTextures,
              animated: ee.animatedBlockTextures
            })), (ee => (vB = null, nB = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", ee), null))), vB) : null;
          if (Ke && null === ke) return "";
          const ie = {
              top: XB(Fe.top, ke),
              left: XB(Fe.left, ke),
              right: XB(Fe.right, ke),
              itemType: VB(Ue, Fe.half)
            },
            de = (0, ZB.e)(),
            me = 0 === de ? Ne : `${Ne}#${de}`;
          return (await (0, RB.b)()).drawBlockIconUrl(me, fe, Ee, (() => ie))
        }
      },
      LB = {
        itemIcon: function(ee) {
          var Me, Pe, fe, Ee;
          if (null === IB) return aB(), Be.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ee);
          if ((0, FB.h)(ee)) return {
            kind: "icon",
            url: null !== (Pe = null !== (fe = null === (Ee = (0, ZB.h)()) || void 0 === Ee ? void 0 : Ee.textureUrl(ee)) && void 0 !== fe ? fe : IB.ingameIconUrl(ee)) && void 0 !== Pe ? Pe : IB.notFoundUrl()
          };
          if (ee.startsWith(FB.d)) return {
            kind: "icon",
            url: GB(ee.slice(FB.d.length))
          };
          if (0 === (0, UB.j)()) return (0, gB.b)(), Be.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ee);
          const Ne = null !== (Me = lB(ee)) && void 0 !== Me ? Me : ee,
            Qe = (0, UB.e)(Ne),
            Fe = void 0 === Qe ? void 0 : DB.itemTypeNameOf(Qe);
          if (void 0 !== mB(Ne)) return {
            kind: "drawnBlock"
          };
          const ge = function(ee) {
            var Me;
            return null !== (Me = oB(JB(ee))) && void 0 !== Me ? Me : IB.notFoundUrl()
          }(Ne);
          if ((0, uB.l)(Ne) && ! function(ee) {
              const Me = (0, ZB.h)();
              return null !== Me && (null !== Me.textureUrl(JB(ee)) || (0, uB.c)(ee).some((ee => null !== Me.modelUrl(ee))))
            }(Ne)) return {
            kind: "model",
            url: ge,
            drawn: (0, uB.h)(Ne)
          };
          if ("Gun" === Fe) return {
            kind: "gun",
            url: ge
          };
          if (void 0 !== Qe && "GrayscaleArmour" === DB.itemTypeOf(Qe) || Object.hasOwn(QB.d, Ne)) {
            var Ue;
            const Me = null !== (Ue = (0, QB.h)(ee)) && void 0 !== Ue ? Ue : (0, QB.h)(Ne);
            if (Me) return {
              kind: "item",
              url: ge,
              tint: Me
            }
          }
          return {
            kind: "item",
            url: ge
          }
        },
        hasIcon: function(ee) {
          return void 0 !== lB(ee) || (0, FB.h)(ee) || ee.startsWith(FB.d)
        },
        isItemName: function(ee) {
          return void 0 !== lB(ee)
        }
      };

    function CB() {
      (0, Be.installPageSources)({
        commands: {
          ...Be.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: CP.o,
          prewarmCreativeIcons: EB
        },
        queries: yB,
        lookups: {
          ...Be.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...LB,
          uD: CP.h,
          drawCallStats: WP.g,
          iconsDrawAhead: PB
        }
      }), (0, yP.c)(), aB(), (0, wM.isWebKit)() || (0, LP.l)(), cP || (cP = !0, ge.i.subscribe("gameJoined", (() => {
        var ee;
        sP = !1, null === (ee = MB) || void 0 === ee || ee(), MB = null;
        for (const {
            name: Me,
            slot: Pe
          }
          of tP.splice(0)) Pe.asked.delete(Me)
      })), ge.i.subscribe("gamePlayable", (() => {
        sP = !0, BB()
      })), Be.gameBridge.subscribe("inventory", BB), Be.gameBridge.subscribe("itemIconsVersion", (() => {
        hP.clear(), BB()
      })))
    }
    var WB = Pe(659),
      YB = Pe(42410);

    function TB(ee) {
      if (null === ee || void 0 === ee || !ee.isCoreRunning) return null;
      const {
        api: Me,
        chunks: Pe,
        items: Be,
        tables: fe
      } = ee;
      return {
        playerFeet() {
          const ee = Me.pI(Me.localId);
          return null !== ee && void 0 !== ee && ee.every(Number.isFinite) ? ee : null
        },
        chunkBlocks: ee => Pe.isLoaded(ee[0], ee[1], ee[2]) ? (ee, Me, Be) => Pe.bQ(ee, Me, Be) : null,
        blockName: ee => fe.nameOfId(ee),
        inventory: () => ({
          slots: Be.playerItems().map((ee => ee ? {
            name: ee.name,
            amount: ee.amount
          } : null)),
          heldSlot: Be.selectedSlot
        }),
        nearby() {
          const Pe = [];
          for (let fe = 0; fe < Me.idStr.length; fe++) {
            var Be;
            const Ee = Me.idStr[fe],
              Ne = Me.serverIds[fe],
              Qe = Me.kinds[fe];
            if (null === Ee || Me.isLocal(Ne) || Qe >>> Se.c !== Se.v.Lifeform) continue;
            const Fe = Me.pI(Ne),
              ge = WB.g[Qe & Se.g];
            Fe && void 0 !== ge && Pe.push({
              kind: "Player" === ge ? "player" : ge,
              name: null !== (Be = ee.clientApi.getEntityName(Ee)) && void 0 !== Be ? Be : null,
              position: Fe
            })
          }
          return Pe
        },
        droppedItems() {
          let ee = 0;
          for (let Pe = 0; Pe < Me.idStr.length; Pe++) null !== Me.idStr[Pe] && Me.kinds[Pe] >>> Se.c === Se.v.Item && ee++;
          return ee
        }
      }
    }
    const xB = {
        worldCodeAiChunk: ee => Promise.resolve((0, YB.d)(TB((0, Ne.e)()), ee)),
        worldCodeAiGameState: () => Promise.resolve((0, YB.h)(TB((0, Ne.e)())))
      },
      HB = function(ee) {
        const Me = KP(),
          Be = KP(),
          fe = new Set,
          Ee = new Set,
          Ne = () => {
            var Me, Pe;
            return null !== (Me = null === (Pe = ee.runtime()) || void 0 === Pe ? void 0 : Pe.currentViewer) && void 0 !== Me ? Me : null
          };
        let Qe = null,
          Fe = null;
        const Ue = (ee, Me) => ({
            current: ee,
            watch(Pe) {
              let Be = ee();
              return Me.add((() => {
                const Me = ee();
                Me !== Be && (Be = Me, Pe(Me))
              }))
            }
          }),
          ke = ee => ({
            watch: Me => (ee.add(Me), () => {
              ee.delete(Me)
            })
          }),
          ie = ee => {
            const Me = Ne(),
              Pe = null === Me || void 0 === Me ? void 0 : Me.view;
            Me && Pe && Me.seek(Math.max(0, Math.min(Pe.totalTicks - 1, Pe.IK + ee * Ke.qd)))
          },
          de = {
            replay: Ue((() => {
              var ee;
              const Me = Ne(),
                Pe = null !== (ee = null === Me || void 0 === Me ? void 0 : Me.view) && void 0 !== ee ? ee : null;
              return null === Me || null === Pe || Pe.state === Ke.ad.None ? (Qe = null, null) : (Qe = (0, se.r)(Qe, {
                id: Me.id,
                IK: Pe.IK,
                totalTicks: Pe.totalTicks,
                qO: Ke.qd,
                playing: Pe.state === Ke.ad.Playing,
                speed: Pe.speed,
                cameraMode: Pe.cameraMode,
                freecam: "freecam" === Pe.cameraMode
              }), Qe)
            }), Me),
            replayEdits: Ue((() => {
              var ee;
              const Me = Ne(),
                Pe = null !== (ee = null === Me || void 0 === Me ? void 0 : Me.view) && void 0 !== ee ? ee : null;
              return null === Me || null === Pe || Pe.state === Ke.ad.None ? (Fe = null, null) : (Fe = (0, se.r)(Fe, {
                cameraKeyframes: [...Me.keyframes],
                playbackMark: Pe.mark,
                fileName: Me.fileName,
                unsavedChanges: Me.unsavedChanges,
                suggestSaveAs: Me.suggestSaveAs
              }), Fe)
            }), Me),
            replayRecorder: Ue((() => {
              var Me, Pe;
              return null !== (Me = null === (Pe = ee.runtime()) || void 0 === Pe ? void 0 : Pe.recorder.current) && void 0 !== Me ? Me : FP.c.states.replayRecorder.current()
            }), Be),
            replayVideoExporting: {
              current: EP.e,
              watch: ee => (0, ge.j)("replayViewer|videoExportChanged", (() => {
                ee((0, EP.e)())
              }))
            }
          },
          me = {
            replayUiActionRequested: ke(Ee),
            replayViewerRequested: ke(fe)
          },
          Oe = ee => {
            for (const Me of fe) Me(ee)
          },
          Re = () => {
            var Be;
            !0 === (null === (Be = Ne()) || void 0 === Be ? void 0 : Be.isOpen) && Promise.all([Pe.e(119), Pe.e(83)]).then((() => Pe(65959))).then((Pe => {
              let {
                startWasmReplayVideoExport: Be
              } = Pe;
              return Be({
                viewer: Ne,
                canvas: () => {
                  var Me, Pe;
                  return null !== (Me = null === (Pe = ee.canvas) || void 0 === Pe ? void 0 : Pe.call(ee)) && void 0 !== Me ? Me : null
                },
                watchViewer: Me.add,
                requestViewer: Oe
              })
            }), (ee => {
              console.error("Couldn't load the video export", ee), QP.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((ee => {
              console.error("The video export failed", ee)
            }))
          },
          ue = {
            replayAction(ee) {
              if ((0, EP.e)()) return;
              const Me = Ne();
              switch (ee) {
                case "replaySkipBack":
                  ie(-1);
                  break;
                case "replaySkipForward":
                  ie(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== Me && void 0 !== Me && Me.view && Me.setSpeed((0, fP.i)(Me.view.speed, "replaySpeedUp" === ee ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === Me || void 0 === Me || Me.addKeyframe()
              }
            },
            setReplayPlaying(ee) {
              var Me, Pe;
              (0, EP.e)() || (ee ? null === (Me = Ne()) || void 0 === Me || Me.play() : null === (Pe = Ne()) || void 0 === Pe || Pe.pause())
            },
            seekReplay(ee) {
              var Me;
              let {
                IK: Pe,
                ignorePlaybackMark: Be
              } = ee;
              null === (Me = Ne()) || void 0 === Me || Me.seek(Pe, null !== Be && void 0 !== Be && Be)
            },
            setReplayCameraMode(ee) {
              var Me;
              null === (Me = Ne()) || void 0 === Me || Me.setCameraMode(ee)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(ee) {
              var Me;
              null === (Me = Ne()) || void 0 === Me || Me.setKeyframe(ee)
            },
            moveReplayCameraKeyframe(ee) {
              var Me;
              let {
                from: Pe,
                to: Be
              } = ee;
              null === (Me = Ne()) || void 0 === Me || Me.moveKeyframe(Pe, Be)
            },
            deleteReplayCameraKeyframes(ee) {
              var Me;
              let {
                start: Pe,
                end: Be
              } = ee;
              null === (Me = Ne()) || void 0 === Me || Me.deleteKeyframes(Pe, Be)
            },
            setReplayPlaybackMark(ee) {
              var Me;
              null === (Me = Ne()) || void 0 === Me || Me.setMark(ee)
            },
            cropReplay(ee) {
              var Me, Pe;
              let {
                start: Be,
                end: fe
              } = ee;
              return !(0, EP.e)() && (null !== (Me = null === (Pe = Ne()) || void 0 === Pe ? void 0 : Pe.crop(Be, fe)) && void 0 !== Me && Me)
            },
            holdReplayForShaderPackFailure(ee) {
              const Me = Ne();
              Me && (Me.holdForShaderPackFailure(), function(ee) {
                Promise.resolve().then((() => Pe(4050))).then((Me => {
                  let {
                    shaderPackPage: Pe
                  } = Me;
                  Pe.block(ee)
                })).catch((ee => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", ee)
                }))
              }(ee))
            },
            exportReplayVideo() {
              Re()
            },
            toggleRecording() {
              var Me;
              null === (Me = ee.runtime()) || void 0 === Me || Me.recorder.toggleRecording()
            },
            saveClip() {
              var Me;
              null === (Me = ee.runtime()) || void 0 === Me || Me.recorder.saveClip()
            },
            setRecorderPrefs(Me) {
              var Pe;
              let {
                clipping: Be,
                clipSeconds: fe
              } = Me;
              null === (Pe = ee.runtime()) || void 0 === Pe || Pe.recorder.setPrefs(Be, fe)
            },
            setReplayViewerOpen(Me) {
              var Pe;
              (0, OM.d)(Me) && (null === (Pe = ee.runtime()) || void 0 === Pe || Pe.recorder.viewerShown(Me))
            },
            recordFlyingMiddleText(Me) {
              var Pe;
              let {
                content: Be,
                he: fe,
                angle: Ee,
                te: Ne
              } = Me;
              null === (Pe = ee.runtime()) || void 0 === Pe || Pe.recorder.recordFlyingText(JSON.stringify(Be), fe, Ee, Ne)
            },
            dragReplayCamera(Me) {
              var Pe;
              let {
                dx: Be,
                dy: fe
              } = Me;
              null === (Pe = ee.freecam()) || void 0 === Pe || Pe.drag(Be, fe)
            },
            moveReplayFreecam(Me) {
              var Pe;
              null === (Pe = ee.freecam()) || void 0 === Pe || Pe.move(Me)
            },
            holdReplayFreecamVertical(Me) {
              var Pe;
              let {
                action: Be,
                Gg: fe
              } = Me;
              null === (Pe = ee.freecam()) || void 0 === Pe || Pe.holdVertical(Be, fe)
            }
          },
          Ze = ee => {
            var Me;
            const Pe = Ne(),
              Be = null !== (Me = null === Pe || void 0 === Pe ? void 0 : Pe.view) && void 0 !== Me ? Me : null;
            gP.has(ee) ? (ee => {
              for (const Me of Ee) Me(ee)
            })(ee) : UP.has(ee) ? ue.replayAction(ee) : "replayPlayPause" === ee ? Pe && Be && Be.state !== Ke.ad.None && ue.setReplayPlaying(Be.state !== Ke.ad.Playing) : "replayChangeCameraMode" === ee ? null === Pe || void 0 === Pe || Pe.cycleCameraMode() : "replayExit" === ee ? !0 === (null === Pe || void 0 === Pe ? void 0 : Pe.inPlayback) && (0, lM.l)((0, NP.e)()) : "replayExportVideo" === ee && Re()
          };
        let Se = !1;
        return {
          states: de,
          events: me,
          commands: ue,
          lookups: {
            replayCamera() {
              var Me, Pe, Be;
              return !0 !== (null === (Me = Ne()) || void 0 === Me ? void 0 : Me.isOpen) ? null : null !== (Pe = null === (Be = ee.cameraView) || void 0 === Be ? void 0 : Be.call(ee)) && void 0 !== Pe ? Pe : null
            },
            leaveGameReloadsPage() {
              var ee;
              return !0 === (null === (ee = Ne()) || void 0 === ee ? void 0 : ee.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var ee;
              const Pe = !0 === (null === (ee = Ne()) || void 0 === ee ? void 0 : ee.inPlayback);
              Pe !== Se && (Se = Pe, ge.i.cU("connectedGameChanged")), Me.fire()
            },
            recorderChanged: Be.fire,
            keyDown: ee => {
              var Me;
              switch (ee) {
                case "recordGame":
                  return void ue.toggleRecording();
                case "recordClip":
                  return void((0, OM.c)() || ue.saveClip())
              }(0, EP.e)() || ("replayViewerOpen" !== ee ? ee.startsWith("replay") && ((0, OM.c)() || !0 === (null === (Me = Ne()) || void 0 === Me ? void 0 : Me.inPlayback)) && Ze(ee) : Oe("toggle"))
            }
          }
        }
      }({
        runtime: fe.m,
        cameraView: () => {
          var ee;
          const Me = null === (ee = (0, Ne.e)()) || void 0 === ee ? void 0 : ee.renderFrame;
          if (!Me) return null;
          const [Pe, Be, fe] = Me.cameraPosition, [Ee, Qe, Fe] = Me.cameraDirection;
          return {
            position: [Pe, Be, fe],
            direction: [Ee, Qe, Fe]
          }
        },
        canvas: () => {
          var ee, Me, Pe;
          return null !== (ee = null === (Me = (Pe = (0, Ee.G)()).canvas) || void 0 === Me ? void 0 : Me.call(Pe)) && void 0 !== ee ? ee : null
        },
        freecam: fe.k
      }),
      qB = {
        states: {
          ...gM,
          ...iM.k,
          ...HB.states,
          ...dP,
          ...Ye
        },
        events: {
          ...UM,
          ...Oe,
          ...iM.g,
          ...ne.b,
          ...aP.j,
          ...HB.events,
          ...mP,
          ...ve.j
        },
        commands: {
          ...be,
          ...KM,
          ...Re,
          ...iM.d,
          ...sM,
          ...AP,
          ...ve.g,
          ...yM,
          ...HB.commands,
          ...IP,
          ...Te,
          ...VP,
          ...dM
        },
        queries: {
          ...iM.j,
          ...xB
        },
        lookups: {
          ...kM,
          ...Ge,
          ...aP.k,
          ...HB.lookups,
          ...De,
          ...BP,
          ...GP,
          ...xe
        }
      };

    function zB() {
      (0, Qe.h)(me.k), (0, fe.p)(HB.feed), (0, ne.e)(), hM || (hM = !0, (0, me.j)(we.j, (ee => {
        const Me = (0, Xe.g)(we.j, ee);
        "string" === typeof Me && Promise.resolve().then((() => Pe(5097))).then((ee => {
          let {
            onCosmeticPackGranted: Pe
          } = ee;
          Pe(Me)
        }))
      })), (0, me.j)(we.bb, (ee => {
        const Me = (0, Xe.g)(we.bb, ee);
        "number" === typeof Me && ge.i.cU("serverUpdating", Date.now() + Me, !0)
      })), (0, me.j)(we.I, (ee => {
        const Me = (0, Xe.g)(we.I, ee);
        if ((0, Xe.e)(Me)) {
          const {
            BP: ee,
            fP: Pe
          } = Me;
          (0, cM.e)({
            BP: "string" === typeof ee ? ee : null,
            fP: "string" === typeof Pe ? Pe : null
          })
        }
      })), (0, me.j)(Ue.kc.NewUiRequest, (ee => {
        const Me = (0, Xe.j)(ee);
        (0, Xe.e)(Me) && "number" === typeof Me.id && (0, Xe.e)(Me.clientParameters) && (0, jM.h)(Me.id, Me.clientParameters)
      })), (0, me.j)(we.U, (ee => {
        const Me = (0, Xe.g)(we.U, ee);
        "number" === typeof Me && (0, jM.l)(Me)
      })), (0, me.h)(jM.d), (0, me.j)(Ue.kc.UiRequestPopup, (ee => {
        const Me = (0, Xe.j)(ee);
        if ((0, Xe.e)(Me) && "number" === typeof Me.id && ("string" === typeof Me.text || (0, Xe.e)(Me.text) && "string" === typeof Me.text.translationKey)) {
          const ee = Me.id;
          (0, jM.o)(ee, Me.text, !0 === Me.destructive, (Me => {
            sM.answerUiRequest({
              id: ee,
              fU: Me
            })
          }))
        }
      })), (0, me.j)(Ue.kc.TopRightHelper, (ee => {
        const Me = (0, Xe.j)(ee);
        void 0 !== Me && ge.i.cU("TopRightHelper", Me, !0)
      })), (0, me.j)(Ue.kc.TaskProgress, (ee => {
        const Me = (0, Xe.j)(ee);
        (0, Xe.e)(Me) && "string" === typeof Me.taskId && "number" === typeof Me.progress && (0, pM.d)({
          taskId: Me.taskId,
          progress: Me.progress
        })
      }))), DP || (DP = !0, (0, me.j)(we.s, (ee => {
        const Me = (0, Xe.g)(we.s, ee);
        (0, Xe.e)(Me) && ge.i.cU("showShopFromServer", {
          toggle: Me.Ce,
          Ye: Me.Ye
        }, !0)
      })), (0, me.j)(Ue.kc.OverShopInfo, (ee => {
        const Me = (0, Xe.j)(ee);
        (0, Xe.e)(Me) && ge.i.cU("overShopInfo", Me.info, !0)
      })), (0, me.j)(Ue.kc.ShowShopTutorial, (() => {
        ge.i.cU("showShopTutorial", null, !0)
      }))), SP || (SP = !0, (0, me.f)((() => {
        var ee;
        (0, OP.resetLeaveEvents)(), null === (ee = rP) || void 0 === ee || ee(), rP = (0, me.c)() ? (0, uP.onVisitSessionGameServerConnected)(me.c) : null, (0, me.c)() || ge.i.bZ()
      })), (0, me.j)(Ue.kc.SetCookie, (ee => {
        const Me = (0, Xe.j)(ee),
          Pe = (0, lM.c)().gameNameWithVariation;
        (0, Xe.e)(Me) && "string" === typeof Me.key && null !== Pe && (0, RP.setCookie)(Pe, Me.key, Me.value)
      })), (0, me.j)(Ue.kc.LeaveValues, (ee => {
        const Me = (0, Xe.j)(ee);
        if ((0, Xe.e)(Me) && "string" === typeof Me.leaveEventType) {
          const {
            leaveEventType: ee,
            category: Pe,
            subCategory: Be,
            value: fe
          } = Me;
          (0, OP.updateLeaveValue)({
            leaveEventType: ee,
            category: Pe,
            subCategory: Be,
            value: fe
          })
        }
      })), (0, me.j)(Ue.kc.CustomAnalyticsEvent, (ee => {
        const Me = (0, Xe.j)(ee);
        if ((0, Xe.e)(Me) && "string" === typeof Me.cat1) {
          const {
            cat1: ee,
            cat2: Pe,
            cat3: Be,
            value: fe
          } = Me;
          (0, OP.logCustomAnalyticsEvent)({
            cat1: ee,
            cat2: Pe,
            cat3: Be,
            value: fe
          })
        }
      })), (0, me.j)(Ue.kc.ProgressionEvent, (ee => {
        const Me = (0, Xe.j)(ee);
        if ((0, Xe.e)(Me)) {
          const {
            type: ee,
            location1: Pe,
            location2: Be,
            location3: fe,
            score: Ee
          } = Me;
          (0, OP.logProgressionEvent)({
            type: ee,
            location1: Pe,
            location2: Be,
            location3: fe,
            score: Ee
          })
        }
      })), (0, me.j)(Ue.kc.ResourceEvent, (ee => {
        const Me = (0, Xe.j)(ee);
        if ((0, Xe.e)(Me)) {
          const {
            type: ee,
            resourceType: Pe,
            amount: Be,
            category: fe,
            itemName: Ee
          } = Me;
          (0, OP.logResourceEvent)({
            type: ee,
            resourceType: Pe,
            amount: Be,
            category: fe,
            itemName: Ee
          })
        }
      })), (0, me.j)(Ue.kc.LeaderboardResponse, (ee => {
        const Me = (0, Xe.j)(ee);
        if ((0, Xe.e)(Me)) {
          const {
            category: ee,
            timeframe: Pe,
            data: Be
          } = Me;
          ge.i.cU("leaderboardResponse", {
            category: ee,
            timeframe: Pe,
            data: Be
          })
        }
      })), (0, me.j)(we.A, (ee => {
        const Me = (0, Xe.g)(we.A, ee);
        "string" === typeof Me && (0, ZP.b)(ee.conn, Me)
      })), (0, me.j)(we.D, (ee => {
        const Me = (0, Xe.g)(we.D, ee);
        "string" === typeof Me && console.error(`[logErrorToConsole]: ${Me}`)
      }))), ye(), (0, aP.d)(), VM || (VM = !0, (0, me.j)(we.h, (ee => {
        const Me = (0, Xe.g)(we.h, ee);
        void 0 !== Me && (0, GM.o)(Me)
      }))), zM(), aM(), ze || (ze = !0, (0, Ee.o)(pe)), Be.gameBridge.attach(qB), CB()
    }
  },
  38540: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne,
      h: () => Qe
    });
    var Be = Pe(38548);
    let fe = null,
      Ee = null;

    function Ne() {
      return fe ??= Pe.e(78).then((() => Pe(43992))).catch((ee => {
        throw fe = null, ee
      })), fe
    }

    function Qe() {
      return Ee ??= Promise.all([Ne(), (0, Be.h)()]).then((ee => {
        let [Me] = ee;
        return Me
      }), (ee => {
        throw Ee = null, ee
      })), Ee
    }
  },
  38566: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe
    });
    const Be = {
      wait: function(ee) {
        return new Promise((Me => {
          setTimeout(Me, ee)
        }))
      },
      stallMs: 2e4
    };
    class fe {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Be;
        this.url = ee, this.options = Me, this.timing = Pe, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ee
      }
      ready() {
        if (null === this.fetched) {
          const ee = new AbortController;
          this.fetchAbort = ee, this.fetched = this.fetchWithRetries(ee.signal).then((Me => (this.fetchAbort === ee && (this.fetchAbort = null), Me)))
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
      async fetchWithRetries(ee) {
        for (let Me = 0;; Me++) {
          const Pe = new URL(this.url);
          if (Me > 0 && Pe.searchParams.set("cache-bust", `${Date.now()}-${Me}`), await this.fetchWhole(Pe, ee)) return this.scriptUrl = Pe, !0;
          if (Me >= 3 || ee.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Me), ee.aborted) return !1
        }
      }
      async fetchWhole(ee, Me) {
        const Pe = new AbortController;
        let Be;
        const fe = () => {
            clearTimeout(Be), Be = setTimeout((() => {
              Pe.abort()
            }), this.timing.stallMs)
          },
          Ee = () => {
            Pe.abort()
          };
        Me.addEventListener("abort", Ee, {
          once: !0
        }), fe();
        try {
          var Ne;
          const Me = await fetch(ee, {
            signal: Pe.signal
          });
          if (!Me.ok) return !1;
          const Be = null === (Ne = Me.body) || void 0 === Ne ? void 0 : Ne.getReader();
          if (!Be) return !1;
          for (;;) {
            const {
              done: ee
            } = await Be.read();
            if (ee) return !0;
            fe()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Be), Me.removeEventListener("abort", Ee)
        }
      }
    }
  },
  39525: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be
    });
    const Be = {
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
  41616: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be,
      i: () => fe
    });
    const Be = ["description", "label"];

    function fe(ee) {
      const Me = ee.type;
      return {
        type: Me,
        params: ee[Me]
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);