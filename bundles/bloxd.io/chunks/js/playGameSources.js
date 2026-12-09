export const id = 60;
export const ids = [60];
export const modules = {
  43854: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Ye,
      i: () => ae,
      j: () => Me
    });
    const le = 6e3;

    function Me(ee, Qe) {
      return [Math.floor(ee[0] / Qe) * Qe, Math.floor(ee[1] / Qe) * Qe, Math.floor(ee[2] / Qe) * Qe]
    }

    function ae(ee) {
      const Qe = (null !== ee && void 0 !== ee ? ee : "").match(/-?\d+(?:\.\d+)?/g);
      return Qe && Qe.length >= 3 ? [Number(Qe[0]), Number(Qe[1]), Number(Qe[2])] : null
    }

    function Re(ee, Qe) {
      return ee === Qe ? String(ee) : `${ee}-${Qe}`
    }

    function ne(ee, Qe, je, le) {
      const Me = [];
      let ae = new Map;
      for (let Re = ee[2]; Re < ee[2] + Qe; Re++) {
        const ne = new Map;
        let Ye = ee[0];
        for (; Ye < ee[0] + Qe;) {
          const Me = le(Ye, je, Re);
          let re = Ye;
          for (; re + 1 < ee[0] + Qe && le(re + 1, je, Re) === Me;) re++;
          if (null !== Me) {
            const ee = `${Ye} ${re} ${Me}`,
              Qe = ae.get(ee);
            Qe ? (Qe.z1 = Re, ae.delete(ee), ne.set(ee, Qe)) : ne.set(ee, {
              x0: Ye,
              x1: re,
              z0: Re,
              z1: Re,
              name: Me
            })
          }
          Ye = re + 1
        }
        Me.push(...ae.values()), ae = ne
      }
      return Me.push(...ae.values()), Me.sort(((ee, Qe) => ee.z0 - Qe.z0 || ee.x0 - Qe.x0)).map((ee => `x${Re(ee.x0,ee.x1)} z${Re(ee.z0,ee.z1)} ${ee.name}`))
    }

    function Ye(ee, Qe, je, Me) {
      let ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : le;
      const Ye = [ee[0] + Qe - 1, ee[1] + Qe - 1, ee[2] + Qe - 1],
        re = null !== Me && Me.every(((Qe, je) => Math.floor(Qe) >= ee[je] && Math.floor(Qe) <= Ye[je])),
        oe = [`The chunk from ${ee.join(" ")} to ${Ye.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== Me && oe.push(`The player's feet are at ${Me.map(Math.floor).join(" ")}, ${re?"in this chunk":"outside this chunk"}.`);
      const Ke = [];
      for (let le = ee[1]; le <= Ye[1]; le++) {
        const Me = ne(ee, Qe, le, je).join("; "),
          ae = Ke[Ke.length - 1];
        (null === ae || void 0 === ae ? void 0 : ae.boxes) === Me ? ae.to = le : Ke.push({
          from: le,
          to: le,
          boxes: Me
        })
      }
      const ie = Ke.filter((ee => "" !== ee.boxes));
      0 === ie.length && oe.push("It is all air.");
      let Ae = oe.join("\n").length;
      for (const le of ie) {
        const ee = `y${Re(le.from,le.to)}: ${le.boxes}`;
        if (Ae += ee.length + 1, Ae > ae) {
          oe.push(`Cut short: the layers from y${le.from} up aren't shown, as there are too many blocks.`);
          break
        }
        oe.push(ee)
      }
      return oe.join("\n")
    }
  },
  11145: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me
    });
    var le = je(20);

    function Me() {
      return !le.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  40745: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re,
      g: () => ae,
      k: () => Me
    });
    const le = [.25, .5, 1, 2, 4, 8, 16];

    function Me(ee, Qe) {
      const je = le;
      let Me = je.indexOf(ee);
      return -1 === Me && (Me = je.findIndex((Qe => Qe >= ee)), -1 === Me && (Me = je.length - 1)), "up" === Qe ? je[Math.min(Me + 1, je.length - 1)] : je[Math.max(Me - 1, 0)]
    }

    function ae(ee) {
      return ee <= le[0]
    }

    function Re(ee) {
      return ee >= le[le.length - 1]
    }
  },
  43091: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      e: () => Re
    });
    var le = je(28);
    let Me = !1;

    function ae() {
      return Me
    }

    function Re(ee) {
      Me !== ee && (Me = ee, le.i.iK("replayViewer|videoExportChanged"))
    }
  },
  40200: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      e: () => Re,
      h: () => ne
    });
    let le = !1;
    const Me = [];

    function ae() {
      return le
    }

    function Re(ee) {
      if (le === ee) return !1;
      le = ee;
      for (const Qe of Me) Qe();
      return !0
    }

    function ne(ee) {
      Me.push(ee)
    }
  },
  43047: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae
    });
    var le = je(28),
      Me = je(2407);

    function ae(ee) {
      let {
        taskId: Qe,
        progress: je
      } = ee;
      const le = Me.e.get("_tasks");
      null !== le && void 0 !== le && le[Qe] && Me.e.apply({
        _tasks: {
          ...le,
          [Qe]: {
            ...le[Qe],
            progress: je
          }
        }
      })
    }
    le.i.subscribe("clientTaskProgress", (ee => {
      ae(ee)
    }))
  },
  11042: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      h: () => ae,
      j: () => Re,
      k: () => Ye
    });
    var le = je(2407);

    function Me() {
      var ee, Qe;
      return null !== (ee = null === (Qe = le.e.get("_spectatorHud")) || void 0 === Qe ? void 0 : Qe.watchingId) && void 0 !== ee ? ee : null
    }

    function ae() {
      return null !== Me()
    }

    function Re(ee) {
      return function() {
        ae() || ee(...arguments)
      }
    }

    function ne(ee, Qe) {
      if (null === ee || void 0 === ee) return !1;
      const je = Me();
      return null === je ? Qe(ee) : `${ee}` === `${je}`
    }

    function Ye(ee) {
      let Qe = Me();
      return le.e.subscribe("_spectatorHud", (() => {
        const je = Me();
        je !== Qe && (Qe = je, ee(je))
      }))
    }
  },
  43822: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => fe,
      d: () => Pe,
      h: () => Ke,
      j: () => Ae,
      l: () => we,
      o: () => oe,
      p: () => Ye,
      s: () => ie,
      v: () => me
    });
    var le = je(3899),
      Me = je(2407);

    function ae(ee) {
      return (0, le.e)(Me.e.get("_spectatorHud"), ee, Me.e.get(ee))
    }
    var Re = je(28),
      ne = je(2419);
    const Ye = (0, ne.p)((function() {
        var ee, Qe, je, le;
        return {
          health: null !== (ee = ae("_health")) && void 0 !== ee ? ee : null,
          maxHealth: null !== (Qe = ae("_totalMaxHealth")) && void 0 !== Qe ? Qe : null,
          shield: null !== (je = ae("_shield")) && void 0 !== je ? je : null,
          maxShield: null !== (le = ae("maxShield")) && void 0 !== le ? le : null
        }
      }), [], (0, ne.l)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      re = [{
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

    function oe(ee, Qe) {
      return re[(ee ? 2 : 0) + (Qe ? 1 : 0)]
    }
    const Ke = (0, ne.p)((function() {
      var ee;
      return null !== (ee = ae("_aura")) && void 0 !== ee ? ee : null
    }), [], (0, ne.l)("_aura", "_spectatorHud"));

    function ie(ee) {
      return {
        watch: Qe => (0, Re.k)("shotPlayer", (je => {
          let {
            playerId: le,
            damage: Me,
            wasCrit: ae,
            distance: Re
          } = je;
          ee(le) && Qe({
            damage: Me,
            wasCrit: ae,
            distance: Re
          })
        }))
      }
    }

    function Ae(ee) {
      return (0, ne.e)("chat", (Qe => {
        let {
          serverChatMsgId: je,
          worldCodeLineId: le,
          content: Me,
          chatterEId: ae,
          chatterObjectsToReplay: Re
        } = Qe;
        return {
          serverChatMsgId: null !== je && void 0 !== je ? je : null,
          worldCodeLineId: null !== le && void 0 !== le ? le : null,
          content: Me,
          author: ae ? ee(ae) : null,
          hiddenFromReplay: !0 === Re
        }
      }))
    }
    const we = (0, ne.e)("chatRemoved");
    class fe {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const je = this.shown;
        return ee !== this.needed && (this.needed = ee, this.neededSince = Qe, null === ee && (this.shown = null)), this.shown !== this.needed && Qe - this.neededSince > 200 && (this.shown = this.needed), this.shown !== je
      }
    }

    function Ne(ee) {
      return [{
        translationKey: `touchKeys:${ee}`
      }]
    }
    const Pe = {
      open: Ne("open"),
      close: Ne("close"),
      milk: Ne("milk"),
      shear: Ne("shear"),
      tame: Ne("tame"),
      feed: Ne("feed"),
      ride: Ne("ride")
    };

    function me(ee) {
      return [{
        translationKey: "touchKeys:tameWith"
      }, " ", {
        icon: ee
      }]
    }
  },
  39581: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ne,
      i: () => Re
    });
    var le = je(5431);
    let Me = null,
      ae = null;

    function Re() {
      return ae ??= je.e(271).then((() => je(39398))).then((ee => {
        let {
          ITEM_SPRITES: Qe,
          ITEM_SPRITES_WITHOUT_FILE: je,
          ITEM_FILES_WITHOUT_SPRITE: ae
        } = ee;
        Me = function(ee, Qe, je) {
          const Me = new Set,
            ae = (0, le.x)(Qe);
          let Re = 0;
          for (const [le, ne] of ee.entries()) le === ae[Re] ? Re++ : Me.add(ne);
          if ("" !== je)
            for (const ne of je.split(le.t)) Me.add(ne);
          return Me
        }(Qe.split(le.t), je, ae)
      }), (ee => {
        throw ae = null, ee
      })), ae
    }

    function ne(ee) {
      var Qe, je;
      return null !== (Qe = null === (je = Me) || void 0 === je ? void 0 : je.has(ee)) && void 0 !== Qe && Qe
    }
  },
  43838: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le,
      g: () => ae,
      i: () => Me
    });
    const le = 128;

    function Me(ee, Qe, je, le) {
      const Me = 2 * Qe - 1,
        ae = 1 - 2 * je,
        Re = ee(0) - Me * ee(3),
        ne = ee(4) - Me * ee(7),
        Ye = ee(8) - Me * ee(11),
        re = ee(1) - ae * ee(3),
        oe = ee(5) - ae * ee(7),
        Ke = ee(9) - ae * ee(11);
      le[0] = ne * Ke - Ye * oe, le[1] = Ye * re - Re * Ke, le[2] = Re * oe - ne * re;
      const ie = le[0] * ee(3) + le[1] * ee(7) + le[2] * ee(11) < 0 ? -1 : 1,
        Ae = Math.hypot(le[0], le[1], le[2]) * ie;
      return le[0] /= Ae, le[1] /= Ae, le[2] /= Ae, le
    }

    function ae(ee, Qe, je, le, Me, ae) {
      const Re = [Math.floor(Qe[0]), Math.floor(Qe[1]), Math.floor(Qe[2])],
        ne = [0, 0, 0],
        Ye = [1 / 0, 1 / 0, 1 / 0],
        re = [1 / 0, 1 / 0, 1 / 0];
      for (let ie = 0; ie < 3; ie++) ne[ie] = Math.sign(je[ie]), 0 !== ne[ie] && (re[ie] = Math.abs(1 / je[ie]), Ye[ie] = (Re[ie] + (ne[ie] > 0 ? 1 : 0) - Qe[ie]) / je[ie]);
      let oe = 0,
        Ke = Math.abs(je[0]) > Math.abs(je[1]) ? 0 : 1;
      for (Math.abs(je[2]) > Math.abs(je[Ke]) && (Ke = 2); oe <= le;) {
        if (ee(Re[0], Re[1], Re[2])) return Me[0] = Re[0], Me[1] = Re[1], Me[2] = Re[2], ae[0] = 0, ae[1] = 0, ae[2] = 0, ae[Ke] = -ne[Ke], !0;
        Ke = Ye[0] < Ye[1] ? 0 : 1, Ye[2] < Ye[Ke] && (Ke = 2), oe = Ye[Ke], Re[Ke] += ne[Ke], Ye[Ke] += re[Ke]
      }
      return !1
    }
  },
  36941: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => we,
      f: () => Ae,
      j: () => oe,
      l: () => Ke,
      n: () => Ye,
      q: () => re,
      u: () => ne
    });
    var le = je(4462),
      Me = je(28);
    const ae = {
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

    function Re() {
      return (0, le.v)("frame")
    }

    function ne(ee, Qe) {
      if (!Re()) return Qe();
      const je = performance.now();
      try {
        return Qe()
      } finally {
        const Qe = performance.now() - je;
        ae[ee] += Qe, ae.maxMs = Math.max(ae.maxMs, Qe)
      }
    }

    function Ye(ee) {
      Re() && (ee ? ae.modelPageDraws++ : ae.pageDraws++)
    }

    function re() {
      Re() && ae.workerDraws++
    }

    function oe() {
      Re() && ae.workerAskedMs < 0 && (ae.workerAskedMs = performance.now())
    }

    function Ke() {
      Re() && ae.workerStartedMs < 0 && (ae.workerStartedMs = performance.now())
    }
    let ie = null;

    function Ae() {
      return ie
    }

    function we() {
      return {
        ...ae
      }
    }
    Me.i.subscribe("gameJoined", (() => {
      Re() && (ae.maxMs = 0, ie = {
        atJoin: we(),
        joinedMs: performance.now()
      })
    }))
  },
  40078: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Be,
      g: () => ze,
      h: () => Se,
      k: () => ce,
      m: () => he
    });
    var le = je(918),
      Me = je(117);
    const ae = new(je(39426).e)(new URL(je.p + je.u(3), je.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Re = je(1162),
      ne = je(2733),
      Ye = je(36941);
    const re = 1e4,
      oe = 3e4;
    let Ke = null,
      ie = null,
      Ae = null,
      we = !1,
      fe = 0;
    const Ne = new Map;
    let Pe = null;
    const me = new Map,
      pe = new Map;

    function ce(ee) {
      const Qe = new Promise(((Qe, je) => {
        const le = new Image;
        le.crossOrigin = "anonymous", le.fetchPriority = "high", le.onload = () => {
          Qe(le)
        }, le.onerror = () => {
          je(new Error(`A block icon's texture did not load: ${ee.slice(0,100)}`))
        }, le.src = ee
      }));
      return (0, ne.d)(Qe)
    }

    function ve(ee) {
      var Qe, je;
      we || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ee}`), we = !0, null === (Qe = Ke) || void 0 === Qe || Qe.terminate(), Ke = null, ie = null, me.clear(), pe.clear();
      for (const le of Ne.values()) le(null);
      Ne.clear(), null === (je = Pe) || void 0 === je || je()
    }

    function Se() {
      return null !== ie
    }

    function he() {
      return (0, Ye.j)(), Ae ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === le.e.ios_icon_worker_v1 && (0, Me.isWebKit)()) return;
        try {
          Ke = await async function() {
            return await ae.ready(), ae.start()
          }()
        } catch (ne) {
          return void ve(`did not start (${String(ne)})`)
        }
        let ee = () => {};
        const Qe = new Promise((Qe => {
          ee = Qe
        }));
        Ke.onmessage = Qe => {
          let {
            data: je
          } = Qe;
          if ("started" === je.type) ie = Ke, (0, Ye.l)(), ee();
          else if ("failed" === je.type) ve(`failed a draw (${je.message})`);
          else {
            var le;
            const ee = Ne.get(je.id);
            ee && ((0, Ye.q)(), ee(je.url), Ne.delete(je.id)), null === (le = Pe) || void 0 === le || le()
          }
        }, Ke.onerror = Qe => {
          Qe.preventDefault(), ve(`stopped (${Qe.message||"its script did not load or run"})`), ee()
        };
        const je = `did not start in ${oe/1e3} s`;
        await (0, Re.i)(Qe, oe, je).catch((() => {
          ve(je)
        }))
      }(), Ae
    }

    function Ge() {
      if (null !== Pe || 0 === Ne.size) return;
      const ee = new Promise((ee => {
          Pe = ee
        })),
        Qe = `did not answer in ${re/1e3} s`;
      (0, Re.i)(ee, re, Qe).then((() => {
        Pe = null, Ge()
      }), (() => {
        Pe = null, ve(Qe)
      }))
    }

    function Fe(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      ee.postMessage(Qe, je)
    }

    function ge(ee, Qe, je, le) {
      let Me = Qe.get(je);
      return void 0 === Me && (Me = le().then((async Qe => {
        let {
          image: je,
          request: le
        } = Qe;
        try {
          const Qe = await createImageBitmap(je);
          Fe(ee, le(Qe), [Qe])
        } catch (Me) {
          ve(`could not take an image (${String(Me)})`)
        }
      })), Me.catch((() => {
        Qe.get(je) === Me && Qe.delete(je)
      })), Qe.set(je, Me)), Me
    }
    async function te(ee, Qe) {
      he();
      const je = ie;
      if (null === je) return null;
      if (await ee(je), ie !== je) return null;
      const le = ++fe;
      return new Promise((ee => {
        Ne.set(le, ee), Fe(je, Qe(le)), Ge()
      }))
    }

    function Be(ee, Qe, je) {
      return te((Qe => Promise.all([ee.top, ee.left, ee.right].map((ee => function(ee, Qe) {
        return ge(ee, me, Qe, (async () => ({
          image: await ce(Qe),
          request: ee => ({
            type: "texture",
            url: Qe,
            bitmap: ee
          })
        })))
      }(Qe, ee))))), (le => ({
        type: "draw",
        id: le,
        ...ee,
        size: Qe,
        outlineWidth: je
      })))
    }

    function ze(ee, Qe, je, le) {
      return te((je => function(ee, Qe, je) {
        return ge(ee, pe, Qe, (async () => {
          const {
            texture: ee,
            ...le
          } = await je();
          return {
            image: await ce(ee),
            request: ee => ({
              type: "model",
              name: Qe,
              bitmap: ee,
              geometry: le
            })
          }
        }))
      }(je, ee, Qe)), (Qe => ({
        type: "drawModel",
        id: Qe,
        name: ee,
        size: je,
        outlineWidth: le
      })))
    }
  },
  43819: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me
    });
    var le = je(2311);

    function Me(ee, Qe, je) {
      return (0, le.o)(ee, Qe) < je
    }
  },
  42261: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le,
      g: () => Me
    });
    const le = 100;
    class Me {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = ee
      }
      read(ee, Qe, je) {
        const le = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          Me = Math.max(0, this.shown - Math.max(0, ee - le) / 1500);
        if (Qe) {
          ee - this.lastBreakingAt > 200 && (this.breakingSince = ee), this.lastBreakingAt = ee;
          const Qe = Math.min(1, Math.max(0, je));
          this.shown = ee - this.breakingSince < this.settleMs ? Math.min(Me, Qe) : Qe
        } else this.shown = Me;
        return this.lastReadAt = ee, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  11037: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me
    });
    var le = je(1480);

    function Me(ee, Qe) {
      var je, Me;
      try {
        const je = (0, le.e)();
        if ("function" === typeof je) {
          const le = new je(ee, Qe);
          if (le.type === ee) return le
        }
      } catch {}
      const ae = document.createEvent("Event");
      return ae.initEvent(ee, null !== (je = null === Qe || void 0 === Qe ? void 0 : Qe.bubbles) && void 0 !== je && je, null !== (Me = null === Qe || void 0 === Qe ? void 0 : Qe.cancelable) && void 0 !== Me && Me), ae
    }
  },
  40175: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ie,
      c: () => oe,
      g: () => Ae,
      h: () => Ke
    });
    var le = je(450),
      Me = je(1033),
      ae = je(1045),
      Re = je(42);
    const ne = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Ye = "playSessionGameNameWithVariation",
      re = "wasMatchmakePlayer";

    function oe() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re.k;
      (0, ae.i)(ee, ne)
    }

    function Ke() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re.k).setItem(re, !0)
    }

    function ie() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re.k;
      return (0, ae.b)(ee, ne)
    }

    function Ae(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Re.k;
      const je = (0, ae.b)(Qe, ne),
        oe = function(ee) {
          const Qe = ee.getItem(Ye);
          return "string" !== typeof Qe ? null : Qe
        }(Qe),
        Ke = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re.k).getItem(re)
        }(Qe);
      let ie;
      return ie = null !== je && null !== oe && (0, ae.e)(Qe, ne) && function(ee, Qe, je) {
          const Me = (0, le.dc)(ee),
            ae = (0, le.dc)(Qe),
            Re = (0, le.Zb)(ee),
            ne = (0, le.Zb)(Qe);
          return !(Me !== ae || !je) || Me === ae && Re === ne
        }(oe, ee, Ke) ? je : (0, Me.g)(), (0, ae.k)(Qe, ne, ie), Qe.setItem(Ye, ee),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re.k).removeItem(re)
        }(Qe), ie
    }
  },
  43031: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => oe
    });
    var le = je(430),
      Me = je(136),
      ae = je(20),
      Re = je(1616),
      ne = je(1624),
      Ye = je(1850),
      re = je(40175);

    function oe(ee) {
      let {
        WQ: Qe,
        CQ: je
      } = ee;
      const oe = null !== Qe && void 0 !== Qe ? Qe : (0, ne.d)().gameNameWithVariation;
      (0, le.F)(oe) && ((0, re.h)(), (0, Re.W)((() => {
        console.log("Received matchmaking order from game server to game", Qe), (0, ae.k)("inGameReplay"), (0, Ye.navigatePreserveSearch)((0, Me.b)(oe, null !== je && void 0 !== je ? je : void 0))
      }), "video_start"))
    }
  },
  43213: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae
    });
    var le = je(28),
      Me = je(2342);

    function ae(ee) {
      var Qe, je;
      const ae = (0, Me.k)(null !== (Qe = null === (je = Me.r.toggleFreeCam) || void 0 === je ? void 0 : je[0]) && void 0 !== Qe ? Qe : null);
      le.i.iK("showBottomMessage", {
        message: `Free Camera ${ee?"Enabled":"Disabled"}${ae?` - Press ${ae} to toggle`:""}`,
        timeoutLength: 2e3,
        type: "Warning"
      })
    }
  },
  43024: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => oe,
      c: () => Ye,
      d: () => re,
      f: () => Ke
    });
    var le = je(2379),
      Me = je(28),
      ae = je(1638),
      Re = je(1486);
    const ne = new Map;

    function Ye(ee, Qe) {
      Me.i.iK("newUiRequest", {
        id: ee,
        clientParameters: Qe
      }, !0)
    }

    function re(ee) {
      Me.i.iK("removeUiRequest", ee, !0);
      const Qe = ne.get(ee);
      Qe && (Qe.tearDownNotification(), ne.delete(ee))
    }

    function oe() {
      Me.i.iK("clearUiRequests");
      for (const ee of ne.values()) ee.tearDownNotification();
      ne.clear()
    }

    function Ke(ee, Qe, je, Me) {
      const Ye = "string" === typeof Qe ? {
          translationKey: Qe
        } : Qe,
        re = ae.NotificationProvider.showPromptPopup({
          title: Ye.translationKey,
          textOpts: {
            title: (0, Re.i)(Ye.params, le.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: je,
          unlockPointerKey: "uiRequestPopup"
        });
      ne.set(ee, re), re.getResult().then((Qe => {
        ne.delete(ee), "notificationTornDown" !== Qe && Me(Qe)
      }))
    }
  },
  43847: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ke,
      h: () => ie
    });
    var le = je(862),
      Me = je(43854);
    const ae = 20;

    function Re(ee) {
      return ee.map(Math.floor).join(" ")
    }

    function ne(ee) {
      return null === ee.amount || 1 === ee.amount ? ee.name : `${ee.amount} ${ee.name}`
    }
    var Ye = je(43857),
      re = je(2407),
      oe = je(1624);

    function Ke(ee, Qe) {
      if (!ee) return Ye.d;
      const je = ee.playerFeet();
      if (!je) return "The player isn't in the world yet, so no blocks can be seen.";
      const ae = le.h.tK,
        Re = (0, Me.j)(null !== Qe && void 0 !== Qe ? Qe : je, ae),
        ne = ee.chunkBlocks(Re);
      return ne ? (0, Me.e)(Re, ae, ((Qe, je, le) => {
        const Me = ne(Qe, je, le);
        return 0 === Me ? null : ee.blockName(Me).split("|")[0]
      }), je) : `The chunk from ${Re.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${je.map(Math.floor).join(" ")}.`
    }

    function ie(ee) {
      var Qe, je, le;
      if (!ee) return Ye.h;
      const Me = ee.playerFeet();
      if (!Me) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: Ke,
        heldSlot: ie
      } = ee.inventory();
      return function(ee) {
        const Qe = [];
        null !== ee.game && Qe.push(`Game: ${ee.game}.`);
        const je = null === ee.health ? "" : `, health ${Math.round(ee.health)}${null===ee.maxHealth?"":` of ${Math.round(ee.maxHealth)}`}`;
        Qe.push(`The player (the creator) stands at ${Re(ee.position)}${je}, ${ee.creative?"in":"not in"} creative mode.`);
        const le = ee.slots[ee.heldSlot];
        Qe.push(le ? `Holding (slot ${ee.heldSlot}): ${ne(le)}.` : `Holding nothing (slot ${ee.heldSlot} is empty).`);
        const Me = ee.slots.flatMap(((ee, Qe) => ee ? [`slot ${Qe}: ${ne(ee)}`] : []));
        Qe.push(Me.length > 0 ? `Inventory: ${Me.join(", ")}.` : "Inventory: empty.");
        const Ye = Qe => Math.hypot(Qe.position[0] - ee.position[0], Qe.position[1] - ee.position[1], Qe.position[2] - ee.position[2]),
          re = [...ee.nearby].sort(((ee, Qe) => Ye(ee) - Ye(Qe)));
        if (0 === re.length) Qe.push("No other players or mobs are near enough to see.");
        else {
          Qe.push("Near them, nearest first:");
          for (const ee of re.slice(0, ae)) {
            const je = "player" === ee.kind ? `player "${ee.name||"?"}"` : ee.name && ee.name !== ee.kind ? `${ee.kind} "${ee.name}"` : ee.kind,
              le = Math.round(Ye(ee));
            Qe.push(`- ${je} at ${Re(ee.position)}, ${le} block${1===le?"":"s"} away`)
          }
          re.length > ae && Qe.push(`- and ${re.length-ae} more further away`)
        }
        return ee.droppedItems > 0 && Qe.push(`${ee.droppedItems} dropped item${1===ee.droppedItems?" is":"s are"} on the ground nearby.`), Qe.join("\n")
      }({
        game: null !== (Qe = (0, oe.d)().gameNameWithVariation) && void 0 !== Qe ? Qe : null,
        position: Me,
        health: null !== (je = re.e.get("_health")) && void 0 !== je ? je : null,
        maxHealth: null !== (le = re.e.get("_totalMaxHealth")) && void 0 !== le ? le : null,
        creative: !0 === re.e.get("creative"),
        heldSlot: ie,
        slots: Ke,
        nearby: ee.nearby(),
        droppedItems: ee.droppedItems()
      })
    }
  },
  45277: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      attachPlayGameSources: () => El,
      playGameSources: () => xl
    });
    var le = je(2379),
      Me = je(43967),
      ae = je(6823),
      Re = je(39735),
      ne = je(45262),
      Ye = je(43822),
      re = je(28),
      oe = je(6839),
      Ke = je(6834),
      ie = je(45069),
      Ae = je(45092),
      we = je(45284),
      fe = je(45080);
    (0, fe.g)(oe.cc.Chat, (ee => {
      if (ee.payloadKind !== Ke.mc.Msgpack) return;
      const Qe = function(ee) {
        if (null === ee || "object" !== typeof ee || !("content" in ee)) return null;
        const {
          chatMsgId: Qe,
          worldCodeLineId: je,
          content: le,
          chatterEId: Me,
          chatterObjectsToReplay: ae
        } = ee;
        return {
          serverChatMsgId: null !== Qe && void 0 !== Qe ? Qe : void 0,
          worldCodeLineId: null !== je && void 0 !== je ? je : void 0,
          content: le,
          chatterEId: void 0 === Me || null === Me ? void 0 : String(Me),
          chatterObjectsToReplay: ae
        }
      }((0, ie.c)(ee.payload));
      null !== Qe && re.i.iK("chat", Qe, !0)
    })), (0, fe.g)(oe.cc.ChatRemoved, (ee => {
      if (ee.payloadKind === Ke.mc.Msgpack) {
        const {
          chatMsgId: Qe
        } = (0, ie.c)(ee.payload);
        re.i.iK("chatRemoved", Qe, !0)
      }
    }));
    const Ne = {
        chatReceived: (0, Ye.j)((function(ee) {
          var Qe, je, le;
          return {
            id: ee,
            name: null !== (Qe = we.g.getName(ee)) && void 0 !== Qe ? Qe : null,
            local: (0, Ae.f)() === ee,
            profileEffect: null !== (je = null === (le = (0, we.i)(ee)) || void 0 === le ? void 0 : le.profileEffect) && void 0 !== je ? je : null
          }
        })),
        chatRemoved: Ye.l
      },
      Pe = {
        sendChatMessage(ee) {
          var Qe, je;
          let {
            Dr: le,
            channelName: Me
          } = ee;
          return null !== (Qe = null === (je = (0, Re.k)()) || void 0 === je ? void 0 : je.clientApi.sendChat(le, Me)) && void 0 !== Qe && Qe
        }
      };
    var me = je(862),
      pe = je(2407),
      ce = je(45026),
      ve = je(43819);
    const Se = [0, 0, 0],
      he = {
        codeBlockClickable(ee) {
          var Qe;
          const je = (0, Re.k)();
          if (null === je || void 0 === je || !je.isSessionLive) return !1;
          const le = je.api;
          if (0 !== (ce.p.playerFlags(le.apiView, 0) & ce.vd.Crouching)) return !1;
          const Me = le.queries.directorEntity(le.localId) >= ce.qb.BYTES ? le.memoryData(le.scratch(), ce.qb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === Me) return !1;
          for (let ae = 0; ae < 3; ae++) Se[ae] = ce.qb.feet(Me, 0, ae);
          return Se[1] += ce.qb.eyeHeight(Me, 0), (0, ve.e)(Se, ee, null !== (Qe = pe.e.get("blockReach")) && void 0 !== Qe ? Qe : me.h.gP)
        }
      },
      Ge = {
        clickCodeBlock(ee) {
          var Qe;
          null === (Qe = (0, Re.k)()) || void 0 === Qe || Qe.clickCodeBlock(ee)
        }
      };
    var Fe = je(45040),
      ge = je(45290),
      te = je(746),
      Be = je(43056),
      ze = je(6819),
      Le = je(45057),
      Te = je(45036),
      Ue = je(45066);

    function qe(ee) {
      if (null === ee) return null;
      const Qe = [];
      for (const je of ee) {
        const ee = Object.keys(je)[0];
        if ("Me" === ee) {
          const {
            str: ee,
            style: le,
            clickableUrl: Me
          } = je.Me, ae = Object.keys(ee)[0], Re = ee[ae];
          "string" !== ae && "styledEntityName" !== ae && "styledTranslatedText" !== ae || Qe.push({
            str: Re,
            style: le,
            clickableUrl: Me
          })
        } else Qe.push(je[ee])
      }
      return Qe
    }
    const Je = {
      screenPos(ee) {
        var Qe, je;
        return null !== (Qe = null === (je = (0, Re.k)()) || void 0 === je ? void 0 : je.renderFrame.projectWorldPosToScreenPos(ee)) && void 0 !== Qe ? Qe : {
          x: 0,
          y: 0
        }
      }
    };
    let We = !1;

    function Ce() {
      We || (We = !0, (0, fe.g)(oe.cc.ProgressBarUpdate, (ee => {
        const Qe = (0, Ue.g)(ee);
        (0, Ue.b)(Qe) && re.i.iK("progressBarUpdate", Qe, !0)
      })), (0, fe.g)(Le.x, (ee => {
        const Qe = (0, Ue.c)(Le.x, ee);
        Qe && re.i.iK("middleScreenBarInitiate", {
          duration: Qe.eQ,
          QQ: Qe.QQ,
          horizBarRemOffset: Qe.jQ
        }, !0)
      })), (0, fe.g)(oe.cc.RemoveMiddleScreenBar, (() => {
        re.i.iK("middleScreenBarRemove")
      })), (0, fe.g)(Le.fb, (ee => {
        const Qe = (0, Ue.c)(Le.fb, ee);
        if (Qe) {
          var je;
          const ee = Qe.kQ ? null === (je = (0, Re.k)()) || void 0 === je ? void 0 : je.renderFrame.projectDirectionToScreenPos(Qe.kQ) : void 0;
          re.i.iK("sendHitmarker", {
            dQ: Qe.dQ,
            screenPos: ee
          }, !0)
        }
      })), (0, fe.g)(Le.kb, (ee => {
        const Qe = (0, Ue.c)(Le.kb, ee);
        if (Qe) {
          const {
            id: ee,
            position: je,
            style: le,
            sa: Me,
            da: ae
          } = Qe;
          re.i.iK("setDirectionArrow", {
            id: ee,
            position: je,
            style: le,
            text: qe(Me),
            da: ae
          }, !0)
        }
      })), (0, fe.g)(Le.f, (ee => {
        const Qe = (0, Ue.c)(Le.f, ee);
        Qe && re.i.iK("clearDirectionArrow", {
          id: Qe.id
        }, !0)
      })), (0, fe.g)(Le.n, (ee => {
        const Qe = (0, Ue.c)(Le.n, ee);
        Qe && re.i.iK("flyingMiddleMessage", {
          content: qe(Qe.je),
          Re: Qe.Re,
          ne: Qe.ne
        }, !0)
      })), (0, fe.g)(oe.cc.WorldVariation, (ee => {
        const Qe = (0, Ue.g)(ee);
        if ("string" === typeof Qe) {
          const ee = Qe === te.f ? null : {
            message: `Currently loaded as variation: ${Qe}`,
            type: "Warning"
          };
          re.i.iK("showPermanentBottomMessage", ee, !0)
        }
      })), (0, fe.g)(Le.N, (ee => {
        const Qe = (0, Ue.c)(Le.N, ee);
        Qe && function(ee, Qe) {
          const {
            type: je,
            params: le
          } = (0, Be.f)(Qe), Me = {
            ...le
          };
          for (const ae of Be.b) Me[ae] && (Me[ae] = qe(Me[ae]));
          ze.d.queueQTE(ee, je, Me).getResult().then((Qe => {
            var je;
            "boolean" === typeof Qe && (null === (je = (0, Re.k)()) || void 0 === je || je.send(Te.e.QteResponse, {
              qteId: ee,
              qteResponse: Qe
            }))
          }))
        }(Qe.id, Qe.GM)
      })), (0, fe.g)(Le.Y, (ee => {
        const Qe = (0, Ue.c)(Le.Y, ee);
        "number" === typeof Qe && ze.d.cancelQTE(Qe)
      })), (0, fe.c)((() => {
        ze.d.reset()
      })), (0, fe.f)((() => {
        ze.d.reset()
      })), (0, fe.g)(oe.cc.EditItemCraftingRecipes, (ee => {
        const Qe = (0, Ue.g)(ee);
        (0, Ue.b)(Qe) && re.i.iK("craftingRecipesEdited", {
          itemName: Qe.craftingRecipeItemName,
          recipesForItem: Qe.recipesForItem
        })
      })), (0, fe.g)(Le.W, (ee => {
        const Qe = (0, Ue.c)(Le.W, ee);
        Qe && re.i.iK("craftingRecipesEdited", {
          itemName: Qe.Wj,
          recipesForItem: []
        })
      })))
    }
    var ye = je(20);
    const Ie = [{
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

    function He(ee) {
      return ce.p.playerFlags(ee.api.apiView, 0)
    }
    const se = {
        freeCamera: (0, Ae.d)((ee => () => {
          const Qe = ee.isSessionLive && 0 !== (He(ee) & ce.vd.FreeCamMoves),
            je = ee.freeCameraAllowed() && null === ye.d.get("scriptedCameraFacing");
          return Ie[(je ? 2 : 0) + (Qe ? 1 : 0)]
        }), Ie[0], (ee => (0, ae.x)(ee)))
      },
      be = {
        setFreeCameraMovesFly: ee => {
          var Qe;
          null === (Qe = (0, Re.k)()) || void 0 === Qe || Qe.setFreeCameraMovesFly(ee)
        }
      },
      de = {
        freeCameraPos: () => {
          const ee = (0, Re.k)();
          return null !== ee && void 0 !== ee && ee.isSessionLive && ee.renderFrame.hasView && 0 !== (He(ee) & ce.vd.FreeCam) ? ee.renderFrame.cameraPosition : null
        }
      };
    var ke = je(43213);
    let Oe = !1,
      Xe = !1;

    function xe() {
      const ee = (0, Re.k)();
      if (null === ee || void 0 === ee || !ee.isSessionLive) return void(Oe = !1);
      const Qe = 0 !== (ce.p.playerFlags(ee.api.apiView, 0) & ce.vd.FreeCam);
      Qe !== Oe && (Oe = Qe, (0, ke.d)(Qe))
    }
    var Ee = je(450),
      Ve = je(40840),
      ue = je(2419);
    var Ze = je(42261),
      De = je(45299),
      eQ = je(45084);
    const QQ = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let jQ = "off";

    function lQ(ee) {
      var Qe;
      return null === ee ? null : {
        label: null !== (Qe = (0, De.b)(ee, "interactionPrompt")) && void 0 !== Qe ? Qe : null
      }
    }
    const MQ = new Map([
      [ce.hc.Open, {
        label: Ye.d.open
      }],
      [ce.hc.Close, {
        label: Ye.d.close
      }],
      [ce.hc.Milk, {
        label: Ye.d.milk
      }],
      [ce.hc.Shear, {
        label: Ye.d.shear
      }],
      [ce.hc.Tame, {
        label: Ye.d.tame
      }],
      [ce.hc.Feed, {
        label: Ye.d.feed
      }],
      [ce.hc.Ride, {
        label: Ye.d.ride
      }]
    ]);
    class aQ {
      constructor() {
        this.target = QQ, this.ER = ce.Oc, this.optionName = null, this.pickaxe = new Ye.c
      }
      read(ee) {
        var Qe;
        const je = ce.p.targetBlockId(ee.api.apiView, 0);
        je !== this.ER && (this.ER = je, this.optionName = je === ce.Oc ? null : `${ee.tables.getMetaInfo(je).rootName}CrosshairText`);
        const le = null === this.optionName ? null : null !== (Qe = ee.tables.getClientOption(this.optionName)) && void 0 !== Qe ? Qe : null;
        this.pickaxe.update(function(ee, Qe) {
          var je, le, Me;
          if (0 === (ce.p.playerFlags(ee.api.apiView, 0) & ce.vd.Breaking) || Qe === ce.Oc || 0 === Qe) return null;
          const {
            tables: ae
          } = ee;
          if (!0 === ae.getClientOption("creative")) return null;
          const Re = ae.nameOfId(Qe),
            ne = null === (je = ee.items.held()) || void 0 === je ? void 0 : je.name,
            Ye = null !== (le = ae.getItemStat(Re, "harvestLevel")) && void 0 !== le ? le : 0;
          return (0, Ee.Kc)({
            blockHarvestType: ae.getDefaultItemStat(Re, "harvestType"),
            blockHarvestLevel: ae.getDefaultItemStat(Re, "harvestLevel"),
            harvestLevel: Ye,
            heldToolType: void 0 === ne ? void 0 : ae.getDefaultItemStat(ne, "harvests"),
            heldToolLevel: void 0 === ne ? void 0 : ae.getDefaultItemStat(ne, "level")
          }) && null !== (Me = Ve.q[Ye]) && void 0 !== Me ? Me : null
        }(ee, je)), ee.watchPromptPick(jQ);
        const Me = "touch" === jQ ? function(ee) {
          var Qe;
          const je = ee.interactLabel;
          return je === ce.hc.Entity ? lQ(ee.promptEntity) : je === ce.hc.TameWith ? {
            label: (0, Ye.v)(ee.tables.nameOfId(ee.interactIcon))
          } : null !== (Qe = MQ.get(je)) && void 0 !== Qe ? Qe : null
        }(ee) : lQ(ee.promptEntity);
        return this.target = (0, ue.t)(this.target, {
          interactPrompt: Me,
          blockText: le,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let RQ = null;
    const nQ = {
        current: () => {
          var ee, Qe;
          return null !== (ee = null === (Qe = RQ) || void 0 === Qe ? void 0 : Qe.target) && void 0 !== ee ? ee : QQ
        },
        watch: ee => {
          const Qe = new aQ;
          RQ = Qe;
          const je = (0, Ae.i)((je => {
            let le = Qe.read(je);
            ee(le);
            const Me = (0, ae.B)((() => {
              const Me = Qe.read(je);
              Me !== le && (le = Me, ee(Me))
            }));
            return () => {
              Me(), je.watchPromptPick("off")
            }
          }));
          return () => {
            je(), RQ === Qe && (RQ = null)
          }
        }
      },
      YQ = new Ze.g(Ze.d);
    const rQ = {
        health: Ye.p,
        aura: Ye.h,
        hotbar: eQ.c.states.hotbar,
        heldItemAim: eQ.c.states.heldItemAim,
        crouching: (0, Ae.d)((ee => function(ee) {
          const Qe = () => 0 !== (ce.p.playerFlags(ee.apiView, 0) & ce.vd.Crouching);
          return {
            current: Qe,
            watch(ee) {
              let je = Qe();
              return (0, ae.x)((() => {
                const le = Qe();
                le !== je && (je = le, ee(le))
              }))
            }
          }
        }(ee.api).current), !1, (ee => (0, ae.x)(ee))),
        flight: (0, Ae.d)((ee => () => function(ee) {
          const Qe = ce.p.playerFlags(ee.apiView, 0);
          return (0, Ye.o)(0 !== (Qe & ce.vd.CanFly), 0 !== (Qe & ce.vd.Flying))
        }(ee.api)), (0, Ye.o)(!1, !1), (ee => (0, ae.x)(ee))),
        gliderBoostFuel: (0, Ae.d)((ee => () => ce.p.gliderBoostFuel(ee.api.apiView, 0)), 0, (ee => (0, ae.x)(ee))),
        crosshairTarget: nQ
      },
      oQ = {
        hotbarSlotRequested: eQ.c.events.hotbarSlotRequested,
        hotbarScrolled: eQ.c.events.hotbarScrolled,
        numberKeyPressed: eQ.c.events.numberKeyPressed,
        shotDamageToShow: (0, Ye.s)((ee => !0 === (0, De.b)(ee, "showDamageAmounts")))
      },
      KQ = {
        selectHotbarSlot: eQ.c.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: ee => {
          jQ = ee
        }
      },
      iQ = {
        momentumFrac: function() {
          var ee, Qe, je;
          const le = (0, Re.k)(),
            Me = null === le || void 0 === le || null === (ee = le.items.held()) || void 0 === ee || null === (Qe = ee.attributes) || void 0 === Qe || null === (je = Qe.customAttributes) || void 0 === je ? void 0 : je.enchantments;
          if (null === le || null === Me || void 0 === Me || !Me.Momentum) return YQ.reset(), 0;
          const ae = le.api.apiView,
            ne = 0 !== (ce.p.playerFlags(ae, 0) & ce.vd.Breaking);
          return YQ.read(performance.now(), ne, ce.p.momentumFrac(ae, 0))
        }
      };
    var AQ = je(45029);
    const wQ = {
      lobbyManage(ee) {
        var Qe;
        null === (Qe = (0, Re.k)()) || void 0 === Qe || Qe.send(Te.e.LobbyManage, ee)
      }
    };
    var fQ = je(767),
      NQ = je(40200),
      PQ = je(11145),
      mQ = je(1974),
      pQ = je(3845),
      cQ = je(6842);
    let vQ = !1;

    function SQ(ee) {
      vQ = ee
    }

    function hQ() {
      "inGame" !== ye.d.get("gameState") || (0, mQ.s)() || re.i.iK("ctrlCrouchWithoutFullscreen")
    }
    let GQ = !1;
    const FQ = {
        OpenEmoteWheel: () => {
          SQ(!0), GQ = !0, queueMicrotask((() => {
            GQ && (GQ = !1, re.i.iK("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          re.i.iK("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, NQ.d)() || re.i.iK("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, NQ.d)() || re.i.iK("XKeyPressed")
        },
        CtrlCrouch: hQ,
        "primary-fire": () => {
          re.i.iK("mouseState", {
            Qo: fQ.e.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          re.i.iK("mouseState", {
            Qo: fQ.e.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          re.i.iK("mouseState", {
            Qo: fQ.e.TouchDownLong,
            isDown: !0
          })
        }
      },
      gQ = {
        OpenEmoteWheel: () => {
          SQ(!1), GQ ? (GQ = !1, (0, PQ.e)() || re.i.iK("requestEmoteWheelHoldOpen")) : re.i.iK("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: hQ,
        "primary-fire": () => {
          re.i.iK("mouseState", {
            Qo: fQ.e.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          re.i.iK("mouseState", {
            Qo: fQ.e.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          re.i.iK("mouseState", {
            Qo: fQ.e.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let tQ = !1;

    function BQ() {
      tQ || (tQ = !0, (0, cQ.i)((ee => {
        if ((0, Me.c)()) return;
        const Qe = (0, cQ.g)(ee) ? "primary-fire" : ee.action;
        var je;
        if (ee.down) {
          if (0 === (ee.flags & pQ.c.Synthetic)) {
            var le;
            null === (le = FQ[Qe]) || void 0 === le || le.call(FQ)
          }
        } else null === (je = gQ[Qe]) || void 0 === je || je.call(gQ)
      })))
    }
    var zQ = je(439),
      LQ = je(117),
      TQ = je(3927),
      UQ = je(42),
      qQ = je(45174),
      JQ = je(1624),
      WQ = je(3872);
    let CQ = !1;
    const yQ = {
      sendCodeCollab(ee) {
        var Qe;
        null === (Qe = (0, Re.k)()) || void 0 === Qe || Qe.send(Te.e.CodeCollab, (0, Te.s)(ee), (0, WQ.d)(ee))
      }
    };
    var IQ = je(43116),
      HQ = je(11037);
    let sQ = null,
      bQ = !1,
      dQ = null;

    function kQ() {
      return "inGame" === ye.d.get("gameState") && !(0, NQ.d)()
    }
    const OQ = {
        OpenInventory: ee => {
          (0, mQ.W)(ee, "inventory", (0, AQ.m)())
        },
        OpenShop: ee => {
          sQ && kQ() && (0, mQ.T)(ee, zQ.r.SHOP, !sQ.shopIsEmpty(pe.e.get("shopInfo")))
        },
        OpenLobbyLeaderboard: ee => {
          var Qe, je;
          kQ() && (0, mQ.Z)(ee, (0, IQ.d)({
            lobbyLeaderboardInfo: pe.e.get("lobbyLeaderboardInfo"),
            lobbyManage: pe.e.get("lobbyManage")
          }), null !== (Qe = null === (je = sQ) || void 0 === je ? void 0 : je.getClientGameLeaderboardKey()) && void 0 !== Qe ? Qe : null)
        },
        OpenTasksAndLeaderboard: ee => {
          var Qe;
          const je = null === (Qe = sQ) || void 0 === Qe ? void 0 : Qe.getClientGameMapKey();
          je ? (0, mQ.ab)(ee, !0, je) : (0, mQ.W)(ee, "retentionFeatures", !(!pe.e.get("_tasks") && !pe.e.get("_availableLeaderboards")))
        },
        OpenInviteLink: TQ.d,
        OpenCodeEditor: ee => {
          kQ() && function(ee) {
            const Qe = (0, Re.k)(),
              je = null !== Qe && void 0 !== Qe && Qe.isSessionLive ? Qe.api : null,
              le = je ? je.nG(je.localId) : null;
            (0, mQ.ab)(ee, null !== le && (0, WQ.c)((0, JQ.d)()), (() => {
              (0, WQ.h)(le, "key")
            }))
          }(ee)
        },
        HideUi: () => {
          re.i.iK("showUi", !1)
        }
      },
      XQ = {
        HideUi: () => {
          re.i.iK("showUi", !0)
        }
      };

    function xQ() {
      bQ || (bQ = !0, je.e(189).then((() => je(68113))).then((ee => {
        sQ = ee
      }), (ee => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", ee)
      })), (0, qQ.t)((ee => {
        ee || !(0, qQ.f)() || (0, LQ.isMobile)() || !UQ.i.getItem("disableFullscreen") || (0, mQ.q)() || ye.d.set({
          openEverythingMenuName: zQ.r.SETTINGS
        })
      })), (0, cQ.i)((ee => {
        let {
          action: Qe,
          down: je,
          press: le
        } = ee;
        var ae, Re;
        (0, Me.c)() || (je ? null === (ae = OQ[Qe]) || void 0 === ae || ae.call(OQ, function(ee) {
          var Qe;
          if (0 === ee || (null === (Qe = dQ) || void 0 === Qe ? void 0 : Qe.press) !== ee) {
            const Qe = {
              press: ee,
              event: (0, HQ.c)("inputAction")
            };
            dQ = Qe, queueMicrotask((() => {
              dQ === Qe && (dQ = null)
            }))
          }
          return dQ.event
        }(le)) : null === (Re = XQ[Qe]) || void 0 === Re || Re.call(XQ))
      })))
    }
    var EQ = je(43047),
      VQ = je(43031),
      uQ = je(43024);
    const ZQ = {
      completeTask(ee) {
        var Qe;
        null === (Qe = (0, Re.k)()) || void 0 === Qe || Qe.send(Te.e.CompleteTask, (0, Te.t)(ee))
      },
      setServerCookie(ee) {
        var Qe;
        let {
          key: je,
          value: le
        } = ee;
        null === (Qe = (0, Re.k)()) || void 0 === Qe || Qe.send(Te.e.GeneralCookieSet, (0, Te.C)({
          Er: je,
          Vr: le
        }))
      },
      achievementRequest(ee) {
        var Qe;
        null === (Qe = (0, Re.k)()) || void 0 === Qe || Qe.send(Te.e.AchievementRequest, (0, Te.f)(JSON.stringify(ee)))
      },
      answerUiRequest(ee) {
        var Qe;
        let {
          id: je,
          dn: le
        } = ee;
        null === (Qe = (0, Re.k)()) || void 0 === Qe || Qe.send(Te.e.UiRequestResp, (0, Te.$)({
          co: je,
          vo: le,
          ho: 5
        }))
      },
      chooseRewardedAd(ee) {
        var Qe;
        let {
          id: je,
          dn: le
        } = ee;
        null === (Qe = (0, Re.k)()) || void 0 === Qe || Qe.send(Te.e.UiRequestResponded, (0, Te.X)({
          id: je,
          dn: le
        }))
      },
      requestLeaderboard(ee) {
        var Qe;
        let {
          category: je,
          timeframe: le,
          seeTop: Me
        } = ee;
        null === (Qe = (0, Re.k)()) || void 0 === Qe || Qe.send(Te.e.LeaderboardRequest, {
          category: je,
          timeframe: le,
          seeTop: Me
        })
      }
    };
    let DQ = !1;
    const ej = me.h.SP / 2,
      Qj = [ej, -ej, -ej, -ej, ej, ej, -ej, ej],
      jj = [0, 0, 0];

    function lj(ee, Qe, je) {
      for (let le = 0; le < ee.length; le += 2)
        if (ee[le] === Qe && ee[le + 1] === je) return !0;
      return !1
    }
    const Mj = {
      blocksStandingOn: function() {
        const ee = (0, Re.k)();
        if (null === ee) return [];
        const {
          api: Qe,
          chunks: je,
          tables: le
        } = ee;
        if (!Qe.readPosition(Qe.localId, jj)) return [];
        const [Me, ae, ne] = jj, Ye = Math.ceil(ae) - 1, re = [], oe = [];
        for (let Re = 0; Re < Qj.length; Re += 2) {
          const ee = Me + Qj[Re],
            Qe = ne + Qj[Re + 1];
          if (Number.isInteger(ee) || Number.isInteger(Qe)) continue;
          const ae = Math.floor(ee),
            Ke = Math.floor(Qe);
          if (lj(oe, ae, Ke)) continue;
          const ie = je.ER(ae, Ye, Ke);
          le.isSolidBlockId(ie) && (oe.push(ae, Ke), re.push(le.nameOfId(ie)))
        }
        return re
      },
      dropAhead: function() {
        const ee = (0, Re.k)();
        return null !== ee && 0 !== (ce.p.playerFlags(ee.api.apiView, 0) & ce.vd.DropAhead)
      }
    };
    var aj = je(40745),
      Rj = je(43091),
      nj = je(37277),
      Yj = je(1638),
      rj = je(45099);
    const oj = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      Kj = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function ij() {
      const ee = new Set;
      return {
        add: Qe => (ee.add(Qe), () => {
          ee.delete(Qe)
        }),
        fire() {
          for (const Qe of ee) Qe()
        }
      }
    }
    const Aj = Object.freeze([]);

    function wj(ee, Qe) {
      let je, {
        rereads: le,
        followLocalId: Me
      } = Qe;
      const Re = () => (je = (0, ue.t)(je, ee()), je);
      return {
        current: Re,
        watch(ee) {
          const Qe = (0, we.e)((Qe => {
            le(Qe) && ee(Re())
          }));
          if (!Me) return Qe;
          let je = (0, Ae.f)();
          const ne = (0, ae.B)((() => {
            const Qe = (0, Ae.f)();
            Qe !== je && (je = Qe, ee(Re()))
          }));
          return () => {
            Qe(), ne()
          }
        }
      }
    }
    const fj = {
        players: wj((function() {
          const ee = we.g.ids(),
            Qe = {};
          for (const ae of ee) {
            var je, le, Me;
            Qe[ae] = {
              name: null !== (je = we.g.getName(ae)) && void 0 !== je ? je : null,
              ranks: null !== (le = we.g.getSetting(ae, "ranks")) && void 0 !== le ? le : Aj,
              cosmetics: null !== (Me = (0, we.i)(ae)) && void 0 !== Me ? Me : null
            }
          }
          return {
            ids: ee,
            byId: Qe,
            localId: (0, Ae.f)()
          }
        }), {
          rereads: ee => "roster" !== ee.kind || ee.members || ee.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: wj((function() {
          const ee = {};
          for (const Me of we.g.ids()) {
            var Qe, je, le;
            ee[Me] = {
              colour: null !== (Qe = we.g.getSetting(Me, "colorInLobbyLeaderboard")) && void 0 !== Qe ? Qe : null,
              values: null !== (je = we.g.getSetting(Me, "lobbyLeaderboardValues")) && void 0 !== je ? je : null,
              tags: null !== (le = we.g.getSetting(Me, "lobbyLeaderboardTags")) && void 0 !== le ? le : null
            }
          }
          return ee
        }), {
          rereads: function(ee) {
            if ("roster" !== ee.kind) return "reset" === ee.kind;
            const {
              members: Qe,
              settings: je
            } = ee;
            return Qe || je.has("colorInLobbyLeaderboard") || je.has("lobbyLeaderboardValues") || je.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      Nj = {
        cosmeticsUpdated: {
          watch: ee => (0, we.e)((Qe => {
            if ("cosmetics" !== Qe.kind) return;
            const je = (0, Ae.f)();
            ee(Qe.updates.map((ee => {
              let {
                Tl: Qe,
                Ul: le,
                ql: Me
              } = ee;
              return {
                local: Qe === je,
                Ul: le,
                ql: Me
              }
            })))
          }))
        }
      };
    var Pj = je(5121),
      mj = je(2119),
      pj = je(1039),
      cj = je(45220);
    let vj = !1,
      Sj = null;
    var hj = je(37148);
    const Gj = {
      setShopOpen(ee) {
        var Qe;
        null === (Qe = (0, Re.k)()) || void 0 === Qe || Qe.send(Te.e.ShopMenuChanged, (0, Te.V)(ee))
      },
      buyShopItem(ee) {
        var Qe;
        let {
          categoryKey: je,
          itemKey: le,
          userInput: Me
        } = ee;
        null === (Qe = (0, Re.k)()) || void 0 === Qe || Qe.send(Te.e.ItemBought, {
          categoryKey: je,
          itemKey: le,
          shopVersion: pe.e.get("_shopVersion"),
          userInput: Me
        })
      },
      saveBedwarsQuickBuy(ee) {
        var Qe;
        let {
          pins: je
        } = ee;
        null === (Qe = (0, Re.k)()) || void 0 === Qe || Qe.clientApi.sendMessageToServer(hj.c, {
          bedwarsQuickBuyPins: je
        })
      }
    };
    let Fj = !1;
    var gj = je(6856);
    const tj = pQ.B.LookFrozen | pQ.B.ClicksSuppressed;

    function Bj(ee, Qe) {
      var je;
      null !== (je = (0, Re.k)()) && void 0 !== je && je.send(ee, Qe) || console.warn(`[bloxd-wasm-client] message ${ee} not sent: no live game or the core's command ring is full`)
    }(0, fe.g)(Le.lb, (ee => {
      const Qe = (0, Ue.c)(Le.lb, ee);
      void 0 !== Qe && re.i.iK("setDiscordReportKey", Qe)
    }));
    const zj = {
      ignorePlayer(ee) {
        Bj(Te.e.IgnoreUser, (0, Te.G)({
          Po: ee
        }))
      },
      reportPlayer(ee) {
        let {
          playerId: Qe,
          chatMsgId: je,
          contextChatMsgIds: le,
          policy: Me,
          details: ae
        } = ee;
        Bj(Te.e.UserReport, (0, Te.lb)({
          Ro: Qe,
          Yo: je,
          policy: Me,
          Xr: ae,
          ro: le
        }))
      },
      reportWorldCodeChat(ee) {
        let {
          chatMsgId: Qe,
          policy: je,
          details: le
        } = ee;
        Bj(Te.e.UserReport, (0, Te.lb)({
          Ro: "",
          Yo: Qe,
          policy: je,
          Xr: le,
          ro: []
        }))
      },
      requestDiscordReportKey(ee) {
        Bj(Te.e.ReqDiscordReportKey, (0, Te.O)(ee))
      },
      reportLobbyOrGame(ee) {
        let {
          target: Qe,
          policy: je,
          details: le
        } = ee;
        "customGame" === Qe ? Bj(Te.e.CustomGameReport, (0, Te.x)({
          policy: je,
          Xr: le
        })) : Bj(Te.e.LobbyReport, (0, Te.H)({
          policy: je,
          Xr: le
        }))
      },
      updateMyCosmetic(ee) {
        Bj(Te.e.UpdateMyCosmetic, (0, Te.ib)(ee))
      },
      holdEmoteWheel(ee) {
        !ee || vQ ? (0, gj.i)(tj, ee ? tj : 0) : re.i.iK("requestEmoteWheelHoldRelease")
      }
    };
    var Lj = je(45306),
      Tj = je(11649),
      Uj = je(43838);
    const qj = [0, 0, 0],
      Jj = [0, 0, 0],
      Wj = [0, 0, 0],
      Cj = {
        blockAtViewPoint(ee) {
          let {
            x: Qe,
            y: je
          } = ee;
          const le = (0, Re.k)();
          if (null === le || void 0 === le || !le.renderFrame.hasView) return null;
          const {
            renderFrame: Me,
            clientApi: ae,
            api: ne
          } = le;
          let Ye = 0;
          return (0, Uj.g)(((ee, Qe, je) => (Ye = ae.getBlockId(ee, Qe, je), 0 !== Ye)), Me.cameraPosition, (0, Uj.i)((ee => ce.p.viewProj(ne.apiView, 0, ee)), Qe, je, qj), Uj.d, Jj, Wj) ? {
            pos: [Jj[0], Jj[1], Jj[2]],
            normal: [Wj[0], Wj[1], Wj[2]],
            name: (0, Tj.i)(Ye)
          } : null
        }
      },
      yj = {
        setBlockHighlight(ee) {
          var Qe;
          null === (Qe = (0, Re.k)()) || void 0 === Qe || Qe.setBlockHighlight(ee)
        }
      };
    var Ij = je(2393),
      Hj = je(40078),
      sj = je(45201),
      bj = je(45314),
      dj = je(2529),
      kj = je(893);
    const Oj = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      Xj = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * Oj.fallbackRem,
        asked: new Set
      },
      xj = 2e3,
      Ej = 4;
    let Vj = [],
      uj = !1,
      Zj = !1,
      Dj = !1;
    const el = new Set,
      Ql = [];
    let jl = 0,
      ll = null;

    function Ml() {
      return uj && (0, Hj.h)()
    }

    function al() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : le.gameBridge.latest("inventory");
      if (Dj && !Zj) {
        for (const je of ee.player) {
          var Qe;
          if (null !== je) Rl(null !== (Qe = je.icon) && void 0 !== Qe ? Qe : je.name, Oj)
        }
        for (const ee of [...ce.H, ...Vj]) Rl(ee, Xj);
        Yl()
      }
    }

    function Rl(ee, Qe) {
      Qe.asked.has(ee) || el.has(ee) || ("model" === le.gameBridge.lookup("itemIcon", ee).kind ? (Qe.asked.add(ee), Ql.push({
        name: ee,
        slot: Qe
      })) : el.add(ee))
    }

    function nl(ee) {
      Vj = ee, al()
    }

    function Yl() {
      !Dj || Zj || null !== ll || 0 === Ql.length || jl >= Ej || (ll = (0, kj.b)((() => {
        ll = null;
        const ee = Ql.shift();
        void 0 !== ee && Dj && (jl++, async function(ee, Qe) {
          var je, Me;
          if (await (0, Hj.m)(), !Dj) return void Qe.asked.delete(ee);
          if (!(0, Hj.h)()) return void(Zj = !0);
          const ae = window.devicePixelRatio,
            Re = null !== (je = null === (Me = document.querySelector(Qe.icon)) || void 0 === Me ? void 0 : Me.getBoundingClientRect().width) && void 0 !== je ? je : 0,
            ne = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            Ye = Math.round((Re > 0 ? Re : Qe.fallbackRem * ne) * ae);
          try {
            await le.gameBridge.query("blockIcon", {
              name: ee,
              size: Ye,
              lineWidth: (0, dj.d)(ae)
            }) || Qe.asked.delete(ee)
          } catch {
            Qe.asked.delete(ee)
          }
        }(ee.name, ee.slot).finally((() => {
          jl--, Yl()
        })), Yl())
      }), {
        timeoutMs: xj
      }))
    }
    var rl = je(6118),
      ol = je(6077),
      Kl = je(45318),
      il = je(5422),
      Al = je(5431);
    let wl = null,
      fl = null;

    function Nl(ee) {
      const Qe = ee.startsWith(Al.n),
        [je, le = je, Me = je] = (Qe ? ee.slice(Al.n.length) : ee).split(Al.k);
      return {
        top: je,
        left: le,
        right: Me,
        half: Qe
      }
    }

    function Pl(ee) {
      const Qe = null === wl ? void 0 : (0, il.b)(ee),
        je = void 0 === Qe ? 0 : wl.codes[Qe];
      return 0 === je ? void 0 : wl.pool[je - 1]
    }
    var ml = je(5415),
      pl = je(6069),
      cl = je(6110),
      vl = je(39559),
      Sl = je(39577);
    const hl = "item:";
    let Gl = null,
      Fl = null,
      gl = null,
      tl = null,
      Bl = !1,
      zl = !1;

    function Ll() {
      return zl || (zl = !0, (0, cl.p)().then((ee => {
        ee && (0, Ij.e)()
      }))), gl ??= Promise.all([(0, ml.e)(), (fl ??= je.e(1).then((() => je(68132))).then((ee => {
        let {
          BLOCK_FACE_RUNS: Qe,
          BLOCK_FACES: je,
          MAX_FACE_ITEM_ID: le
        } = ee;
        wl = {
          codes: (0, Al.y)(Qe, le + 1),
          pool: je.split(Al.t).map(Nl)
        }
      }), (ee => {
        throw fl = null, ee
      })), fl), (0, Sl.f)(), je.e(246).then((() => je(37130)))]).then((ee => {
        let [, , Qe, je] = ee;
        Qe.followBundledTextures(), Gl = Qe, Fl = je, (0, Ij.e)()
      }), (ee => {
        gl = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", ee)
      })), gl
    }

    function Tl(ee) {
      var Qe, je;
      return null !== (Qe = null === (je = (0, vl.f)()) || void 0 === je ? void 0 : je.textureUrl(ee)) && void 0 !== Qe ? Qe : Gl.itemSpriteUrl(ee)
    }

    function Ul(ee) {
      var Qe, je;
      return null !== (Qe = null === (je = (0, vl.f)()) || void 0 === je ? void 0 : je.textureUrl(ee)) && void 0 !== Qe ? Qe : Gl.blockTextureUrl(ee)
    }

    function ql(ee) {
      var Qe;
      return null !== (Qe = (0, ml.c)(ee)) && void 0 !== Qe ? Qe : ee
    }

    function Jl(ee, Qe) {
      var je, le, Me;
      return null !== (je = null !== (le = null !== (Me = Ul(ee)) && void 0 !== Me ? Me : null === Qe || void 0 === Qe ? void 0 : Qe.rotated[ee]) && void 0 !== le ? le : null === Qe || void 0 === Qe ? void 0 : Qe.animated[ee]) && void 0 !== je ? je : Gl.notFoundUrl()
    }

    function Wl(ee) {
      return void 0 !== (0, il.b)(ee) ? ee : /^[1-9][0-9]*$/.test(ee) ? (0, il.f)(Number(ee)) : void 0
    }

    function Cl(ee) {
      var Qe;
      if (ee.startsWith(hl)) {
        var je;
        const Qe = (0, ml.c)(ee.slice(5));
        return null !== (je = void 0 === Qe ? null : Tl(Qe)) && void 0 !== je ? je : Gl.notFoundUrl()
      }
      return null !== (Qe = Gl.particleUrl(ee)) && void 0 !== Qe ? Qe : Gl.notFoundUrl()
    }

    function yl(ee, Qe) {
      return "StairsBlock" === ee ? ee : Qe ? "SlabBlock" : "CubeBlock"
    }
    const Il = {
        async blockIcon(ee) {
          var Qe;
          let {
            name: le,
            size: Me,
            lineWidth: ae
          } = ee;
          await Ll();
          const Re = null !== (Qe = Wl(le)) && void 0 !== Qe ? Qe : le,
            ne = (0, cl.g)(Re, Me, ae);
          if (null !== ne) return ne;
          const Ye = Pl(Re),
            re = (0, il.b)(Re),
            oe = void 0 === re || null === Fl ? void 0 : Fl.itemTypeNameOf(re);
          if (null === Gl || void 0 === Ye) return "";
          const Ke = [Ye.top, Ye.left, Ye.right].some((ee => null === Ul(ee))),
            ie = Ke ? await (tl ??= je.e(263).then((() => je(37348))).then((ee => (Bl && (Bl = !1, (0, Ij.e)()), {
              rotated: ee.rotatedBlockTextures,
              animated: ee.animatedBlockTextures
            })), (ee => (tl = null, Bl = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", ee), null))), tl) : null;
          if (Ke && null === ie) return "";
          const Ae = {
              top: Jl(Ye.top, ie),
              left: Jl(Ye.left, ie),
              right: Jl(Ye.right, ie),
              itemType: yl(oe, Ye.half)
            },
            we = (0, vl.d)(),
            fe = 0 === we ? Re : `${Re}#${we}`;
          return (await (0, pl.e)()).drawBlockIconUrl(fe, Me, ae, (() => Ae))
        }
      },
      Hl = {
        itemIcon: function(ee) {
          var Qe, je, Me, ae;
          if (null === Gl) return Ll(), le.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ee);
          if ((0, ol.i)(ee)) return {
            kind: "icon",
            url: null !== (je = null !== (Me = null === (ae = (0, vl.f)()) || void 0 === ae ? void 0 : ae.textureUrl(ee)) && void 0 !== Me ? Me : Gl.ingameIconUrl(ee)) && void 0 !== je ? je : Gl.notFoundUrl()
          };
          if (ee.startsWith(ol.d)) return {
            kind: "icon",
            url: Cl(ee.slice(ol.d.length))
          };
          if (0 === (0, il.g)()) return (0, Kl.d)(), le.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ee);
          const Re = null !== (Qe = Wl(ee)) && void 0 !== Qe ? Qe : ee,
            ne = (0, il.b)(Re),
            Ye = void 0 === ne ? void 0 : Fl.itemTypeNameOf(ne);
          if (void 0 !== Pl(Re)) return {
            kind: "drawnBlock"
          };
          const re = function(ee) {
            var Qe;
            return null !== (Qe = Tl(ql(ee))) && void 0 !== Qe ? Qe : Gl.notFoundUrl()
          }(Re);
          if ((0, cl.l)(Re) && ! function(ee) {
              const Qe = (0, vl.f)();
              return null !== Qe && (null !== Qe.textureUrl(ql(ee)) || (0, cl.d)(ee).some((ee => null !== Qe.modelUrl(ee))))
            }(Re)) return {
            kind: "model",
            url: re,
            drawn: (0, cl.i)(Re)
          };
          if ("Gun" === Ye) return {
            kind: "gun",
            url: re
          };
          if (void 0 !== ne && "GrayscaleArmour" === Fl.itemTypeOf(ne) || Object.hasOwn(rl.d, Re)) {
            var oe;
            const Qe = null !== (oe = (0, rl.h)(ee)) && void 0 !== oe ? oe : (0, rl.h)(Re);
            if (Qe) return {
              kind: "item",
              url: re,
              tint: Qe
            }
          }
          return {
            kind: "item",
            url: re
          }
        },
        hasIcon: function(ee) {
          return void 0 !== Wl(ee) || (0, ol.i)(ee) || ee.startsWith(ol.d)
        },
        isItemName: function(ee) {
          return void 0 !== Wl(ee)
        }
      };

    function sl() {
      (0, le.installPageSources)({
        commands: {
          ...le.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: sj.j,
          prewarmCreativeIcons: nl
        },
        queries: Il,
        lookups: {
          ...le.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...Hl,
          wG: sj.e,
          drawCallStats: bj.g,
          iconsDrawAhead: Ml
        }
      }), (0, Ij.e)(), Ll(), (0, LQ.isWebKit)() || (0, Hj.m)(), uj || (uj = !0, re.i.subscribe("gameJoined", (() => {
        var ee;
        Dj = !1, null === (ee = ll) || void 0 === ee || ee(), ll = null;
        for (const {
            name: Qe,
            slot: je
          }
          of Ql.splice(0)) je.asked.delete(Qe)
      })), re.i.subscribe("gamePlayable", (() => {
        Dj = !0, al()
      })), le.gameBridge.subscribe("inventory", al), le.gameBridge.subscribe("itemIconsVersion", (() => {
        el.clear(), al()
      })))
    }
    var bl = je(718),
      dl = je(43847);

    function kl(ee) {
      if (null === ee || void 0 === ee || !ee.isCoreRunning) return null;
      const {
        api: Qe,
        chunks: je,
        items: le,
        tables: Me
      } = ee;
      return {
        playerFeet() {
          const ee = Qe.nG(Qe.localId);
          return null !== ee && void 0 !== ee && ee.every(Number.isFinite) ? ee : null
        },
        chunkBlocks: ee => je.isLoaded(ee[0], ee[1], ee[2]) ? (ee, Qe, le) => je.ER(ee, Qe, le) : null,
        blockName: ee => Me.nameOfId(ee),
        inventory: () => ({
          slots: le.playerItems().map((ee => ee ? {
            name: ee.name,
            amount: ee.amount
          } : null)),
          heldSlot: le.selectedSlot
        }),
        nearby() {
          const je = [];
          for (let Me = 0; Me < Qe.idStr.length; Me++) {
            var le;
            const ae = Qe.idStr[Me],
              Re = Qe.serverIds[Me],
              ne = Qe.kinds[Me];
            if (null === ae || Qe.isLocal(Re) || ne >>> ce.b !== ce.o.Lifeform) continue;
            const Ye = Qe.nG(Re),
              re = bl.h[ne & ce.f];
            Ye && void 0 !== re && je.push({
              kind: "Player" === re ? "player" : re,
              name: null !== (le = ee.clientApi.getEntityName(ae)) && void 0 !== le ? le : null,
              position: Ye
            })
          }
          return je
        },
        droppedItems() {
          let ee = 0;
          for (let je = 0; je < Qe.idStr.length; je++) null !== Qe.idStr[je] && Qe.kinds[je] >>> ce.b === ce.o.Item && ee++;
          return ee
        }
      }
    }
    const Ol = {
        worldCodeAiChunk: ee => Promise.resolve((0, dl.d)(kl((0, Re.k)()), ee)),
        worldCodeAiGameState: () => Promise.resolve((0, dl.h)(kl((0, Re.k)())))
      },
      Xl = function(ee) {
        const Qe = ij(),
          le = ij(),
          Me = new Set,
          ae = new Set,
          Re = () => {
            var Qe, je;
            return null !== (Qe = null === (je = ee.runtime()) || void 0 === je ? void 0 : je.currentViewer) && void 0 !== Qe ? Qe : null
          };
        let ne = null,
          Ye = null;
        const oe = (ee, Qe) => ({
            current: ee,
            watch(je) {
              let le = ee();
              return Qe.add((() => {
                const Qe = ee();
                Qe !== le && (le = Qe, je(Qe))
              }))
            }
          }),
          ie = ee => ({
            watch: Qe => (ee.add(Qe), () => {
              ee.delete(Qe)
            })
          }),
          Ae = ee => {
            const Qe = Re(),
              je = null === Qe || void 0 === Qe ? void 0 : Qe.view;
            Qe && je && Qe.seek(Math.max(0, Math.min(je.totalTicks - 1, je.IK + ee * Ke.Cd)))
          },
          we = {
            replay: oe((() => {
              var ee;
              const Qe = Re(),
                je = null !== (ee = null === Qe || void 0 === Qe ? void 0 : Qe.view) && void 0 !== ee ? ee : null;
              return null === Qe || null === je || je.state === Ke.nd.None ? (ne = null, null) : (ne = (0, ue.t)(ne, {
                id: Qe.id,
                IK: je.IK,
                totalTicks: je.totalTicks,
                QP: Ke.Cd,
                playing: je.state === Ke.nd.Playing,
                speed: je.speed,
                cameraMode: je.cameraMode,
                freecam: "freecam" === je.cameraMode
              }), ne)
            }), Qe),
            replayEdits: oe((() => {
              var ee;
              const Qe = Re(),
                je = null !== (ee = null === Qe || void 0 === Qe ? void 0 : Qe.view) && void 0 !== ee ? ee : null;
              return null === Qe || null === je || je.state === Ke.nd.None ? (Ye = null, null) : (Ye = (0, ue.t)(Ye, {
                cameraKeyframes: [...Qe.keyframes],
                playbackMark: je.mark,
                fileName: Qe.fileName,
                unsavedChanges: Qe.unsavedChanges,
                suggestSaveAs: Qe.suggestSaveAs
              }), Ye)
            }), Qe),
            replayRecorder: oe((() => {
              var Qe, je;
              return null !== (Qe = null === (je = ee.runtime()) || void 0 === je ? void 0 : je.recorder.current) && void 0 !== Qe ? Qe : rj.d.states.replayRecorder.current()
            }), le),
            replayVideoExporting: {
              current: Rj.d,
              watch: ee => (0, re.k)("replayViewer|videoExportChanged", (() => {
                ee((0, Rj.d)())
              }))
            }
          },
          fe = {
            replayUiActionRequested: ie(ae),
            replayViewerRequested: ie(Me)
          },
          Ne = ee => {
            for (const Qe of Me) Qe(ee)
          },
          Pe = () => {
            var le;
            !0 === (null === (le = Re()) || void 0 === le ? void 0 : le.isOpen) && Promise.all([je.e(127), je.e(88)]).then((() => je(68119))).then((je => {
              let {
                startWasmReplayVideoExport: le
              } = je;
              return le({
                viewer: Re,
                canvas: () => {
                  var Qe, je;
                  return null !== (Qe = null === (je = ee.canvas) || void 0 === je ? void 0 : je.call(ee)) && void 0 !== Qe ? Qe : null
                },
                watchViewer: Qe.add,
                requestViewer: Ne
              })
            }), (ee => {
              console.error("Couldn't load the video export", ee), Yj.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((ee => {
              console.error("The video export failed", ee)
            }))
          },
          me = {
            replayAction(ee) {
              if ((0, Rj.d)()) return;
              const Qe = Re();
              switch (ee) {
                case "replaySkipBack":
                  Ae(-1);
                  break;
                case "replaySkipForward":
                  Ae(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== Qe && void 0 !== Qe && Qe.view && Qe.setSpeed((0, aj.k)(Qe.view.speed, "replaySpeedUp" === ee ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === Qe || void 0 === Qe || Qe.addKeyframe()
              }
            },
            setReplayPlaying(ee) {
              var Qe, je;
              (0, Rj.d)() || (ee ? null === (Qe = Re()) || void 0 === Qe || Qe.play() : null === (je = Re()) || void 0 === je || je.pause())
            },
            seekReplay(ee) {
              var Qe;
              let {
                IK: je,
                ignorePlaybackMark: le
              } = ee;
              null === (Qe = Re()) || void 0 === Qe || Qe.seek(je, null !== le && void 0 !== le && le)
            },
            setReplayCameraMode(ee) {
              var Qe;
              null === (Qe = Re()) || void 0 === Qe || Qe.setCameraMode(ee)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(ee) {
              var Qe;
              null === (Qe = Re()) || void 0 === Qe || Qe.setKeyframe(ee)
            },
            moveReplayCameraKeyframe(ee) {
              var Qe;
              let {
                from: je,
                to: le
              } = ee;
              null === (Qe = Re()) || void 0 === Qe || Qe.moveKeyframe(je, le)
            },
            deleteReplayCameraKeyframes(ee) {
              var Qe;
              let {
                start: je,
                end: le
              } = ee;
              null === (Qe = Re()) || void 0 === Qe || Qe.deleteKeyframes(je, le)
            },
            setReplayPlaybackMark(ee) {
              var Qe;
              null === (Qe = Re()) || void 0 === Qe || Qe.setMark(ee)
            },
            cropReplay(ee) {
              var Qe, je;
              let {
                start: le,
                end: Me
              } = ee;
              return !(0, Rj.d)() && (null !== (Qe = null === (je = Re()) || void 0 === je ? void 0 : je.crop(le, Me)) && void 0 !== Qe && Qe)
            },
            holdReplayForShaderPackFailure(ee) {
              const Qe = Re();
              Qe && (Qe.holdForShaderPackFailure(), function(ee) {
                Promise.resolve().then((() => je(4973))).then((Qe => {
                  let {
                    shaderPackPage: je
                  } = Qe;
                  je.block(ee)
                })).catch((ee => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", ee)
                }))
              }(ee))
            },
            exportReplayVideo() {
              Pe()
            },
            toggleRecording() {
              var Qe;
              null === (Qe = ee.runtime()) || void 0 === Qe || Qe.recorder.toggleRecording()
            },
            saveClip() {
              var Qe;
              null === (Qe = ee.runtime()) || void 0 === Qe || Qe.recorder.saveClip()
            },
            setRecorderPrefs(Qe) {
              var je;
              let {
                clipping: le,
                clipSeconds: Me
              } = Qe;
              null === (je = ee.runtime()) || void 0 === je || je.recorder.setPrefs(le, Me)
            },
            setReplayViewerOpen(Qe) {
              var je;
              (0, NQ.e)(Qe) && (null === (je = ee.runtime()) || void 0 === je || je.recorder.viewerShown(Qe))
            },
            recordFlyingMiddleText(Qe) {
              var je;
              let {
                content: le,
                Re: Me,
                angle: ae,
                ne: Re
              } = Qe;
              null === (je = ee.runtime()) || void 0 === je || je.recorder.recordFlyingText(JSON.stringify(le), Me, ae, Re)
            },
            dragReplayCamera(Qe) {
              var je;
              let {
                dx: le,
                dy: Me
              } = Qe;
              null === (je = ee.freecam()) || void 0 === je || je.drag(le, Me)
            },
            moveReplayFreecam(Qe) {
              var je;
              null === (je = ee.freecam()) || void 0 === je || je.move(Qe)
            },
            holdReplayFreecamVertical(Qe) {
              var je;
              let {
                action: le,
                held: Me
              } = Qe;
              null === (je = ee.freecam()) || void 0 === je || je.holdVertical(le, Me)
            }
          },
          pe = ee => {
            var Qe;
            const je = Re(),
              le = null !== (Qe = null === je || void 0 === je ? void 0 : je.view) && void 0 !== Qe ? Qe : null;
            oj.has(ee) ? (ee => {
              for (const Qe of ae) Qe(ee)
            })(ee) : Kj.has(ee) ? me.replayAction(ee) : "replayPlayPause" === ee ? je && le && le.state !== Ke.nd.None && me.setReplayPlaying(le.state !== Ke.nd.Playing) : "replayChangeCameraMode" === ee ? null === je || void 0 === je || je.cycleCameraMode() : "replayExit" === ee ? !0 === (null === je || void 0 === je ? void 0 : je.inPlayback) && (0, JQ.o)((0, nj.g)()) : "replayExportVideo" === ee && Pe()
          };
        let ce = !1;
        return {
          states: we,
          events: fe,
          commands: me,
          lookups: {
            replayCamera() {
              var Qe, je, le;
              return !0 !== (null === (Qe = Re()) || void 0 === Qe ? void 0 : Qe.isOpen) ? null : null !== (je = null === (le = ee.cameraView) || void 0 === le ? void 0 : le.call(ee)) && void 0 !== je ? je : null
            },
            leaveGameReloadsPage() {
              var ee;
              return !0 === (null === (ee = Re()) || void 0 === ee ? void 0 : ee.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var ee;
              const je = !0 === (null === (ee = Re()) || void 0 === ee ? void 0 : ee.inPlayback);
              je !== ce && (ce = je, re.i.iK("connectedGameChanged")), Qe.fire()
            },
            recorderChanged: le.fire,
            keyDown: ee => {
              var Qe;
              switch (ee) {
                case "recordGame":
                  return void me.toggleRecording();
                case "recordClip":
                  return void((0, NQ.d)() || me.saveClip())
              }(0, Rj.d)() || ("replayViewerOpen" !== ee ? ee.startsWith("replay") && ((0, NQ.d)() || !0 === (null === (Qe = Re()) || void 0 === Qe ? void 0 : Qe.inPlayback)) && pe(ee) : Ne("toggle"))
            }
          }
        }
      }({
        runtime: Me.i,
        cameraView: () => {
          var ee;
          const Qe = null === (ee = (0, Re.k)()) || void 0 === ee ? void 0 : ee.renderFrame;
          if (!Qe) return null;
          const [je, le, Me] = Qe.cameraPosition, [ae, ne, Ye] = Qe.cameraDirection;
          return {
            position: [je, le, Me],
            direction: [ae, ne, Ye]
          }
        },
        canvas: () => {
          var ee, Qe, je;
          return null !== (ee = null === (Qe = (je = (0, ae.Q)()).canvas) || void 0 === Qe ? void 0 : Qe.call(je)) && void 0 !== ee ? ee : null
        },
        freecam: Me.f
      }),
      xl = {
        states: {
          ...rQ,
          ...AQ.k,
          ...Xl.states,
          ...fj,
          ...se
        },
        events: {
          ...oQ,
          ...Ne,
          ...AQ.f,
          ...ge.b,
          ...Lj.h,
          ...Xl.events,
          ...Nj,
          ...Fe.j
        },
        commands: {
          ...Ge,
          ...KQ,
          ...Pe,
          ...AQ.d,
          ...ZQ,
          ...zj,
          ...Fe.g,
          ...yQ,
          ...Xl.commands,
          ...Gj,
          ...be,
          ...yj,
          ...wQ
        },
        queries: {
          ...AQ.j,
          ...Ol
        },
        lookups: {
          ...iQ,
          ...Je,
          ...Lj.l,
          ...Xl.lookups,
          ...he,
          ...Mj,
          ...Cj,
          ...de
        }
      };

    function El() {
      (0, ne.d)(fe.k), (0, Me.j)(Xl.feed), (0, ge.d)(), DQ || (DQ = !0, (0, fe.g)(Le.j, (ee => {
        const Qe = (0, Ue.c)(Le.j, ee);
        "string" === typeof Qe && Promise.resolve().then((() => je(4727))).then((ee => {
          let {
            onCosmeticPackGranted: je
          } = ee;
          je(Qe)
        }))
      })), (0, fe.g)(Le.gb, (ee => {
        const Qe = (0, Ue.c)(Le.gb, ee);
        "number" === typeof Qe && re.i.iK("serverUpdating", Date.now() + Qe, !0)
      })), (0, fe.g)(Le.J, (ee => {
        const Qe = (0, Ue.c)(Le.J, ee);
        if ((0, Ue.b)(Qe)) {
          const {
            WQ: ee,
            CQ: je
          } = Qe;
          (0, VQ.d)({
            WQ: "string" === typeof ee ? ee : null,
            CQ: "string" === typeof je ? je : null
          })
        }
      })), (0, fe.g)(oe.cc.NewUiRequest, (ee => {
        const Qe = (0, Ue.g)(ee);
        (0, Ue.b)(Qe) && "number" === typeof Qe.id && (0, Ue.b)(Qe.clientParameters) && (0, uQ.c)(Qe.id, Qe.clientParameters)
      })), (0, fe.g)(Le._, (ee => {
        const Qe = (0, Ue.c)(Le._, ee);
        "number" === typeof Qe && (0, uQ.d)(Qe)
      })), (0, fe.f)(uQ.b), (0, fe.g)(oe.cc.UiRequestPopup, (ee => {
        const Qe = (0, Ue.g)(ee);
        if ((0, Ue.b)(Qe) && "number" === typeof Qe.id && ("string" === typeof Qe.text || (0, Ue.b)(Qe.text) && "string" === typeof Qe.text.translationKey)) {
          const ee = Qe.id;
          (0, uQ.f)(ee, Qe.text, !0 === Qe.destructive, (Qe => {
            ZQ.answerUiRequest({
              id: ee,
              dn: Qe
            })
          }))
        }
      })), (0, fe.g)(oe.cc.TopRightHelper, (ee => {
        const Qe = (0, Ue.g)(ee);
        void 0 !== Qe && re.i.iK("TopRightHelper", Qe, !0)
      })), (0, fe.g)(oe.cc.TaskProgress, (ee => {
        const Qe = (0, Ue.g)(ee);
        (0, Ue.b)(Qe) && "string" === typeof Qe.taskId && "number" === typeof Qe.progress && (0, EQ.c)({
          taskId: Qe.taskId,
          progress: Qe.progress
        })
      }))), Fj || (Fj = !0, (0, fe.g)(Le.r, (ee => {
        const Qe = (0, Ue.c)(Le.r, ee);
        (0, Ue.b)(Qe) && re.i.iK("showShopFromServer", {
          toggle: Qe.yQ,
          IQ: Qe.IQ
        }, !0)
      })), (0, fe.g)(oe.cc.OverShopInfo, (ee => {
        const Qe = (0, Ue.g)(ee);
        (0, Ue.b)(Qe) && re.i.iK("overShopInfo", Qe.info, !0)
      })), (0, fe.g)(oe.cc.ShowShopTutorial, (() => {
        re.i.iK("showShopTutorial", null, !0)
      }))), vj || (vj = !0, (0, fe.c)((() => {
        var ee;
        (0, Pj.resetLeaveEvents)(), null === (ee = Sj) || void 0 === ee || ee(), Sj = (0, fe.b)() ? (0, pj.onVisitSessionGameServerConnected)(fe.b) : null, (0, fe.b)() || re.i.Wm()
      })), (0, fe.g)(oe.cc.SetCookie, (ee => {
        const Qe = (0, Ue.g)(ee),
          je = (0, JQ.d)().gameNameWithVariation;
        (0, Ue.b)(Qe) && "string" === typeof Qe.key && null !== je && (0, mj.setCookie)(je, Qe.key, Qe.value)
      })), (0, fe.g)(oe.cc.LeaveValues, (ee => {
        const Qe = (0, Ue.g)(ee);
        if ((0, Ue.b)(Qe) && "string" === typeof Qe.leaveEventType) {
          const {
            leaveEventType: ee,
            category: je,
            subCategory: le,
            value: Me
          } = Qe;
          (0, Pj.updateLeaveValue)({
            leaveEventType: ee,
            category: je,
            subCategory: le,
            value: Me
          })
        }
      })), (0, fe.g)(oe.cc.CustomAnalyticsEvent, (ee => {
        const Qe = (0, Ue.g)(ee);
        if ((0, Ue.b)(Qe) && "string" === typeof Qe.cat1) {
          const {
            cat1: ee,
            cat2: je,
            cat3: le,
            value: Me
          } = Qe;
          (0, Pj.logCustomAnalyticsEvent)({
            cat1: ee,
            cat2: je,
            cat3: le,
            value: Me
          })
        }
      })), (0, fe.g)(oe.cc.ProgressionEvent, (ee => {
        const Qe = (0, Ue.g)(ee);
        if ((0, Ue.b)(Qe)) {
          const {
            type: ee,
            location1: je,
            location2: le,
            location3: Me,
            score: ae
          } = Qe;
          (0, Pj.logProgressionEvent)({
            type: ee,
            location1: je,
            location2: le,
            location3: Me,
            score: ae
          })
        }
      })), (0, fe.g)(oe.cc.ResourceEvent, (ee => {
        const Qe = (0, Ue.g)(ee);
        if ((0, Ue.b)(Qe)) {
          const {
            type: ee,
            resourceType: je,
            amount: le,
            category: Me,
            itemName: ae
          } = Qe;
          (0, Pj.logResourceEvent)({
            type: ee,
            resourceType: je,
            amount: le,
            category: Me,
            itemName: ae
          })
        }
      })), (0, fe.g)(oe.cc.LeaderboardResponse, (ee => {
        const Qe = (0, Ue.g)(ee);
        if ((0, Ue.b)(Qe)) {
          const {
            category: ee,
            timeframe: je,
            seeTop: le,
            data: Me
          } = Qe;
          re.i.iK("leaderboardResponse", {
            category: ee,
            timeframe: je,
            seeTop: le,
            data: Me
          })
        }
      })), (0, fe.g)(Le.z, (ee => {
        const Qe = (0, Ue.c)(Le.z, ee);
        "string" === typeof Qe && (0, cj.e)(ee.conn, Qe)
      })), (0, fe.g)(Le.C, (ee => {
        const Qe = (0, Ue.c)(Le.C, ee);
        "string" === typeof Qe && console.error(`[logErrorToConsole]: ${Qe}`)
      }))), Ce(), (0, Lj.c)(), CQ || (CQ = !0, (0, fe.g)(Le.i, (ee => {
        const Qe = (0, Ue.c)(Le.i, ee);
        void 0 !== Qe && (0, WQ.i)(Qe)
      }))), xQ(), BQ(), Xe || (Xe = !0, (0, ae.x)(xe)), le.gameBridge.attach(xl), sl()
    }
  },
  39577: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re,
      f: () => ne
    });
    var le = je(39581);
    let Me = null,
      ae = null;

    function Re() {
      return Me ??= je.e(83).then((() => je(45605))).catch((ee => {
        throw Me = null, ee
      })), Me
    }

    function ne() {
      return ae ??= Promise.all([Re(), (0, le.i)()]).then((ee => {
        let [Qe] = ee;
        return Qe
      }), (ee => {
        throw ae = null, ee
      })), ae
    }
  },
  39426: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me
    });
    const le = {
      wait: function(ee) {
        return new Promise((Qe => {
          setTimeout(Qe, ee)
        }))
      },
      stallMs: 2e4
    };
    class Me {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : le;
        this.url = ee, this.options = Qe, this.timing = je, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ee
      }
      ready() {
        if (null === this.fetched) {
          const ee = new AbortController;
          this.fetchAbort = ee, this.fetched = this.fetchWithRetries(ee.signal).then((Qe => (this.fetchAbort === ee && (this.fetchAbort = null), Qe)))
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
        for (let Qe = 0;; Qe++) {
          const je = new URL(this.url);
          if (Qe > 0 && je.searchParams.set("cache-bust", `${Date.now()}-${Qe}`), await this.fetchWhole(je, ee)) return this.scriptUrl = je, !0;
          if (Qe >= 3 || ee.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Qe), ee.aborted) return !1
        }
      }
      async fetchWhole(ee, Qe) {
        const je = new AbortController;
        let le;
        const Me = () => {
            clearTimeout(le), le = setTimeout((() => {
              je.abort()
            }), this.timing.stallMs)
          },
          ae = () => {
            je.abort()
          };
        Qe.addEventListener("abort", ae, {
          once: !0
        }), Me();
        try {
          var Re;
          const Qe = await fetch(ee, {
            signal: je.signal
          });
          if (!Qe.ok) return !1;
          const le = null === (Re = Qe.body) || void 0 === Re ? void 0 : Re.getReader();
          if (!le) return !1;
          for (;;) {
            const {
              done: ee
            } = await le.read();
            if (ee) return !0;
            Me()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(le), Qe.removeEventListener("abort", ae)
        }
      }
    }
  },
  40862: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le
    });
    const le = {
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
  37148: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le,
      g: () => Me
    });
    const le = "bedwarsQuickBuy",
      Me = ["damage", "protection", "generator"]
  },
  43056: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le,
      f: () => Me
    });
    const le = ["description", "label"];

    function Me(ee) {
      const Qe = ee.type;
      return {
        type: Qe,
        params: ee[Qe]
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);