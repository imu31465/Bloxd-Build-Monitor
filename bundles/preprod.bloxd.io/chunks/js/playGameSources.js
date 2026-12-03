export const id = 60;
export const ids = [60];
export const modules = {
  43042: (II, RI, sI) => {
    sI.d(RI, {
      b: () => MI,
      d: () => TI,
      g: () => QI
    });
    const WI = 6e3;

    function QI(II, RI) {
      return [Math.floor(II[0] / RI) * RI, Math.floor(II[1] / RI) * RI, Math.floor(II[2] / RI) * RI]
    }

    function TI(II) {
      const RI = (null !== II && void 0 !== II ? II : "").match(/-?\d+(?:\.\d+)?/g);
      return RI && RI.length >= 3 ? [Number(RI[0]), Number(RI[1]), Number(RI[2])] : null
    }

    function eI(II, RI) {
      return II === RI ? String(II) : `${II}-${RI}`
    }

    function gI(II, RI, sI, WI) {
      const QI = [];
      let TI = new Map;
      for (let eI = II[2]; eI < II[2] + RI; eI++) {
        const gI = new Map;
        let MI = II[0];
        for (; MI < II[0] + RI;) {
          const QI = WI(MI, sI, eI);
          let OI = MI;
          for (; OI + 1 < II[0] + RI && WI(OI + 1, sI, eI) === QI;) OI++;
          if (null !== QI) {
            const II = `${MI} ${OI} ${QI}`,
              RI = TI.get(II);
            RI ? (RI.z1 = eI, TI.delete(II), gI.set(II, RI)) : gI.set(II, {
              x0: MI,
              x1: OI,
              z0: eI,
              z1: eI,
              name: QI
            })
          }
          MI = OI + 1
        }
        QI.push(...TI.values()), TI = gI
      }
      return QI.push(...TI.values()), QI.sort(((II, RI) => II.z0 - RI.z0 || II.x0 - RI.x0)).map((II => `x${eI(II.x0,II.x1)} z${eI(II.z0,II.z1)} ${II.name}`))
    }

    function MI(II, RI, sI, QI) {
      let TI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : WI;
      const MI = [II[0] + RI - 1, II[1] + RI - 1, II[2] + RI - 1],
        OI = null !== QI && QI.every(((RI, sI) => Math.floor(RI) >= II[sI] && Math.floor(RI) <= MI[sI])),
        lI = [`The chunk from ${II.join(" ")} to ${MI.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== QI && lI.push(`The player's feet are at ${QI.map(Math.floor).join(" ")}, ${OI?"in this chunk":"outside this chunk"}.`);
      const AI = [];
      for (let WI = II[1]; WI <= MI[1]; WI++) {
        const QI = gI(II, RI, WI, sI).join("; "),
          TI = AI[AI.length - 1];
        (null === TI || void 0 === TI ? void 0 : TI.boxes) === QI ? TI.to = WI : AI.push({
          from: WI,
          to: WI,
          boxes: QI
        })
      }
      const cI = AI.filter((II => "" !== II.boxes));
      0 === cI.length && lI.push("It is all air.");
      let zI = lI.join("\n").length;
      for (const WI of cI) {
        const II = `y${eI(WI.from,WI.to)}: ${WI.boxes}`;
        if (zI += II.length + 1, zI > TI) {
          lI.push(`Cut short: the layers from y${WI.from} up aren't shown, as there are too many blocks.`);
          break
        }
        lI.push(II)
      }
      return lI.join("\n")
    }
  },
  10815: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI
    });
    var WI = sI(30);

    function QI() {
      return !WI.b.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  40086: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI,
      d: () => TI,
      e: () => QI
    });
    const WI = [.25, .5, 1, 2, 4, 8, 16];

    function QI(II, RI) {
      const sI = WI;
      let QI = sI.indexOf(II);
      return -1 === QI && (QI = sI.findIndex((RI => RI >= II)), -1 === QI && (QI = sI.length - 1)), "up" === RI ? sI[Math.min(QI + 1, sI.length - 1)] : sI[Math.max(QI - 1, 0)]
    }

    function TI(II) {
      return II <= WI[0]
    }

    function eI(II) {
      return II >= WI[WI.length - 1]
    }
  },
  42293: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      e: () => eI
    });
    var WI = sI(35);
    let QI = !1;

    function TI() {
      return QI
    }

    function eI(II) {
      QI !== II && (QI = II, WI.m.QA("replayViewer|videoExportChanged"))
    }
  },
  39618: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      f: () => TI
    });
    let WI = !1;

    function QI() {
      return WI
    }

    function TI(II) {
      return WI !== II && (WI = II, !0)
    }
  },
  42250: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI
    });
    var WI = sI(35),
      QI = sI(2473);

    function TI(II) {
      let {
        taskId: RI,
        progress: sI
      } = II;
      const WI = QI.c.get("_tasks");
      null !== WI && void 0 !== WI && WI[RI] && QI.c.apply({
        _tasks: {
          ...WI,
          [RI]: {
            ...WI[RI],
            progress: sI
          }
        }
      })
    }
    WI.m.subscribe("clientTaskProgress", (II => {
      TI(II)
    }))
  },
  43018: (II, RI, sI) => {
    sI.d(RI, {
      b: () => zI,
      d: () => qI,
      h: () => OI,
      l: () => AI,
      o: () => cI,
      p: () => MI,
      r: () => eI,
      s: () => lI,
      u: () => XI
    });
    var WI = sI(2473),
      QI = sI(35),
      TI = sI(2477);
    const eI = (0, TI.r)((function() {
        var II, RI, sI, QI;
        return {
          health: null !== (II = WI.c.get("_health")) && void 0 !== II ? II : null,
          maxHealth: null !== (RI = WI.c.get("_totalMaxHealth")) && void 0 !== RI ? RI : null,
          shield: null !== (sI = WI.c.get("_shield")) && void 0 !== sI ? sI : null,
          maxShield: null !== (QI = WI.c.get("maxShield")) && void 0 !== QI ? QI : null
        }
      }), [], (0, TI.o)("_health", "_totalMaxHealth", "_shield", "maxShield")),
      gI = [{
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

    function MI(II, RI) {
      return gI[(II ? 2 : 0) + (RI ? 1 : 0)]
    }
    const OI = (0, TI.r)((function() {
      var II;
      return null !== (II = WI.c.get("_aura")) && void 0 !== II ? II : null
    }), [], (0, TI.o)("_aura"));

    function lI(II) {
      return {
        watch: RI => (0, QI.o)("shotPlayer", (sI => {
          let {
            playerId: WI,
            damage: QI,
            wasCrit: TI,
            distance: eI
          } = sI;
          II(WI) && RI({
            damage: QI,
            wasCrit: TI,
            distance: eI
          })
        }))
      }
    }

    function AI(II) {
      return (0, TI.e)("chat", (RI => {
        let {
          serverChatMsgId: sI,
          worldCodeLineId: WI,
          content: QI,
          chatterEId: TI,
          chatterObjectsToReplay: eI
        } = RI;
        return {
          serverChatMsgId: null !== sI && void 0 !== sI ? sI : null,
          worldCodeLineId: null !== WI && void 0 !== WI ? WI : null,
          content: QI,
          author: TI ? II(TI) : null,
          hiddenFromReplay: !0 === eI
        }
      }))
    }
    const cI = (0, TI.e)("chatRemoved");
    class zI {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const sI = this.shown;
        return II !== this.needed && (this.needed = II, this.neededSince = RI, null === II && (this.shown = null)), this.shown !== this.needed && RI - this.neededSince > 200 && (this.shown = this.needed), this.shown !== sI
      }
    }

    function JI(II) {
      return [{
        translationKey: `touchKeys:${II}`
      }]
    }
    const qI = {
      open: JI("open"),
      close: JI("close"),
      milk: JI("milk"),
      shear: JI("shear"),
      tame: JI("tame"),
      feed: JI("feed"),
      ride: JI("ride")
    };

    function XI(II) {
      return [{
        translationKey: "touchKeys:tameWith"
      }, " ", {
        icon: II
      }]
    }
  },
  39103: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI,
      g: () => eI
    });
    var WI = sI(5221);
    let QI = null,
      TI = null;

    function eI() {
      return TI ??= sI.e(267).then((() => sI(38946))).then((II => {
        let {
          ITEM_SPRITES: RI,
          ITEM_SPRITES_WITHOUT_FILE: sI,
          ITEM_FILES_WITHOUT_SPRITE: TI
        } = II;
        QI = function(II, RI, sI) {
          const QI = new Set,
            TI = (0, WI.A)(RI);
          let eI = 0;
          for (const [WI, gI] of II.entries()) WI === TI[eI] ? eI++ : QI.add(gI);
          if ("" !== sI)
            for (const gI of sI.split(WI.w)) QI.add(gI);
          return QI
        }(RI.split(WI.w), sI, TI)
      }), (II => {
        throw TI = null, II
      })), TI
    }

    function gI(II) {
      var RI, sI;
      return null !== (RI = null === (sI = QI) || void 0 === sI ? void 0 : sI.has(II)) && void 0 !== RI && RI
    }
  },
  43028: (II, RI, sI) => {
    sI.d(RI, {
      d: () => WI,
      h: () => TI,
      i: () => QI
    });
    const WI = 128;

    function QI(II, RI, sI, WI) {
      const QI = 2 * RI - 1,
        TI = 1 - 2 * sI,
        eI = II(0) - QI * II(3),
        gI = II(4) - QI * II(7),
        MI = II(8) - QI * II(11),
        OI = II(1) - TI * II(3),
        lI = II(5) - TI * II(7),
        AI = II(9) - TI * II(11);
      WI[0] = gI * AI - MI * lI, WI[1] = MI * OI - eI * AI, WI[2] = eI * lI - gI * OI;
      const cI = WI[0] * II(3) + WI[1] * II(7) + WI[2] * II(11) < 0 ? -1 : 1,
        zI = Math.hypot(WI[0], WI[1], WI[2]) * cI;
      return WI[0] /= zI, WI[1] /= zI, WI[2] /= zI, WI
    }

    function TI(II, RI, sI, WI, QI, TI) {
      const eI = [Math.floor(RI[0]), Math.floor(RI[1]), Math.floor(RI[2])],
        gI = [0, 0, 0],
        MI = [1 / 0, 1 / 0, 1 / 0],
        OI = [1 / 0, 1 / 0, 1 / 0];
      for (let cI = 0; cI < 3; cI++) gI[cI] = Math.sign(sI[cI]), 0 !== gI[cI] && (OI[cI] = Math.abs(1 / sI[cI]), MI[cI] = (eI[cI] + (gI[cI] > 0 ? 1 : 0) - RI[cI]) / sI[cI]);
      let lI = 0,
        AI = Math.abs(sI[0]) > Math.abs(sI[1]) ? 0 : 1;
      for (Math.abs(sI[2]) > Math.abs(sI[AI]) && (AI = 2); lI <= WI;) {
        if (II(eI[0], eI[1], eI[2])) return QI[0] = eI[0], QI[1] = eI[1], QI[2] = eI[2], TI[0] = 0, TI[1] = 0, TI[2] = 0, TI[AI] = -gI[AI], !0;
        AI = MI[0] < MI[1] ? 0 : 1, MI[2] < MI[AI] && (AI = 2), lI = MI[AI], eI[AI] += gI[AI], MI[AI] += OI[AI]
      }
      return !1
    }
  },
  36429: (II, RI, sI) => {
    sI.d(RI, {
      d: () => JI,
      f: () => zI,
      g: () => lI,
      h: () => AI,
      i: () => MI,
      j: () => OI,
      l: () => gI
    });
    var WI = sI(4371),
      QI = sI(35);
    const TI = {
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

    function eI() {
      return (0, WI.w)("frame")
    }

    function gI(II, RI) {
      if (!eI()) return RI();
      const sI = performance.now();
      try {
        return RI()
      } finally {
        const RI = performance.now() - sI;
        TI[II] += RI, TI.maxMs = Math.max(TI.maxMs, RI)
      }
    }

    function MI(II) {
      eI() && (II ? TI.modelPageDraws++ : TI.pageDraws++)
    }

    function OI() {
      eI() && TI.workerDraws++
    }

    function lI() {
      eI() && TI.workerAskedMs < 0 && (TI.workerAskedMs = performance.now())
    }

    function AI() {
      eI() && TI.workerStartedMs < 0 && (TI.workerStartedMs = performance.now())
    }
    let cI = null;

    function zI() {
      return cI
    }

    function JI() {
      return {
        ...TI
      }
    }
    QI.m.subscribe("gameJoined", (() => {
      eI() && (TI.maxMs = 0, cI = {
        atJoin: JI(),
        joinedMs: performance.now()
      })
    }))
  },
  39520: (II, RI, sI) => {
    sI.d(RI, {
      b: () => dI,
      c: () => jI,
      d: () => SI,
      e: () => bI,
      f: () => HI
    });
    var WI = sI(329),
      QI = sI(117);
    const TI = new(sI(39111).b)(new URL(sI.p + sI.u(3), sI.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var eI = sI(928),
      gI = sI(2778),
      MI = sI(36429);
    const OI = 1e4,
      lI = 3e4;
    let AI = null,
      cI = null,
      zI = null,
      JI = !1,
      qI = 0;
    const XI = new Map;
    let wI = null;
    const EI = new Map,
      kI = new Map;

    function bI(II) {
      const RI = new Promise(((RI, sI) => {
        const WI = new Image;
        WI.crossOrigin = "anonymous", WI.fetchPriority = "high", WI.onload = () => {
          RI(WI)
        }, WI.onerror = () => {
          sI(new Error(`A block icon's texture did not load: ${II.slice(0,100)}`))
        }, WI.src = II
      }));
      return (0, gI.g)(RI)
    }

    function xI(II) {
      var RI, sI;
      JI || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${II}`), JI = !0, null === (RI = AI) || void 0 === RI || RI.terminate(), AI = null, cI = null, EI.clear(), kI.clear();
      for (const WI of XI.values()) WI(null);
      XI.clear(), null === (sI = wI) || void 0 === sI || sI()
    }

    function SI() {
      return null !== cI
    }

    function HI() {
      return (0, MI.g)(), zI ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === WI.b.ios_icon_worker_v1 && (0, QI.isWebKit)()) return;
        try {
          AI = await async function() {
            return await TI.ready(), TI.start()
          }()
        } catch (gI) {
          return void xI(`did not start (${String(gI)})`)
        }
        let II = () => {};
        const RI = new Promise((RI => {
          II = RI
        }));
        AI.onmessage = RI => {
          let {
            data: sI
          } = RI;
          if ("started" === sI.type) cI = AI, (0, MI.h)(), II();
          else if ("failed" === sI.type) xI(`failed a draw (${sI.message})`);
          else {
            var WI;
            const II = XI.get(sI.id);
            II && ((0, MI.j)(), II(sI.url), XI.delete(sI.id)), null === (WI = wI) || void 0 === WI || WI()
          }
        }, AI.onerror = RI => {
          RI.preventDefault(), xI(`stopped (${RI.message||"its script did not load or run"})`), II()
        };
        const sI = `did not start in ${lI/1e3} s`;
        await (0, eI.o)(RI, lI, sI).catch((() => {
          xI(sI)
        }))
      }(), zI
    }

    function pI() {
      if (null !== wI || 0 === XI.size) return;
      const II = new Promise((II => {
          wI = II
        })),
        RI = `did not answer in ${OI/1e3} s`;
      (0, eI.o)(II, OI, RI).then((() => {
        wI = null, pI()
      }), (() => {
        wI = null, xI(RI)
      }))
    }

    function vI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      II.postMessage(RI, sI)
    }

    function KI(II, RI, sI, WI) {
      let QI = RI.get(sI);
      return void 0 === QI && (QI = WI().then((async RI => {
        let {
          image: sI,
          request: WI
        } = RI;
        try {
          const RI = await createImageBitmap(sI);
          vI(II, WI(RI), [RI])
        } catch (QI) {
          xI(`could not take an image (${String(QI)})`)
        }
      })), QI.catch((() => {
        RI.get(sI) === QI && RI.delete(sI)
      })), RI.set(sI, QI)), QI
    }
    async function rI(II, RI) {
      HI();
      const sI = cI;
      if (null === sI) return null;
      if (await II(sI), cI !== sI) return null;
      const WI = ++qI;
      return new Promise((II => {
        XI.set(WI, II), vI(sI, RI(WI)), pI()
      }))
    }

    function dI(II, RI, sI) {
      return rI((RI => Promise.all([II.top, II.left, II.right].map((II => function(II, RI) {
        return KI(II, EI, RI, (async () => ({
          image: await bI(RI),
          request: II => ({
            type: "texture",
            url: RI,
            bitmap: II
          })
        })))
      }(RI, II))))), (WI => ({
        type: "draw",
        id: WI,
        ...II,
        size: RI,
        outlineWidth: sI
      })))
    }

    function jI(II, RI, sI, WI) {
      return rI((sI => function(II, RI, sI) {
        return KI(II, kI, RI, (async () => {
          const {
            texture: II,
            ...WI
          } = await sI();
          return {
            image: await bI(II),
            request: II => ({
              type: "model",
              name: RI,
              bitmap: II,
              geometry: WI
            })
          }
        }))
      }(sI, II, RI)), (RI => ({
        type: "drawModel",
        id: RI,
        name: II,
        size: sI,
        outlineWidth: WI
      })))
    }
  },
  43015: (II, RI, sI) => {
    sI.d(RI, {
      e: () => QI
    });
    var WI = sI(2399);

    function QI(II, RI, sI) {
      return (0, WI.m)(II, RI) < sI
    }
  },
  41562: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI,
      g: () => QI
    });
    const WI = 100;
    class QI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = II
      }
      read(II, RI, sI) {
        const WI = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          QI = Math.max(0, this.shown - Math.max(0, II - WI) / 1500);
        if (RI) {
          II - this.lastBreakingAt > 200 && (this.breakingSince = II), this.lastBreakingAt = II;
          const RI = Math.min(1, Math.max(0, sI));
          this.shown = II - this.breakingSince < this.settleMs ? Math.min(QI, RI) : RI
        } else this.shown = QI;
        return this.lastReadAt = II, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  10721: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI
    });
    var WI = sI(1532);

    function QI(II, RI) {
      var sI, QI;
      try {
        const sI = (0, WI.d)();
        if ("function" === typeof sI) {
          const WI = new sI(II, RI);
          if (WI.type === II) return WI
        }
      } catch {}
      const TI = document.createEvent("Event");
      return TI.initEvent(II, null !== (sI = null === RI || void 0 === RI ? void 0 : RI.bubbles) && void 0 !== sI && sI, null !== (QI = null === RI || void 0 === RI ? void 0 : RI.cancelable) && void 0 !== QI && QI), TI
    }
  },
  39601: (II, RI, sI) => {
    sI.d(RI, {
      b: () => cI,
      e: () => lI,
      h: () => zI,
      l: () => AI
    });
    var WI = sI(421),
      QI = sI(786),
      TI = sI(803),
      eI = sI(43);
    const gI = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      MI = "playSessionGameNameWithVariation",
      OI = "wasMatchmakePlayer";

    function lI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eI.n;
      (0, TI.h)(II, gI)
    }

    function AI() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eI.n).setItem(OI, !0)
    }

    function cI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eI.n;
      return (0, TI.b)(II, gI)
    }

    function zI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eI.n;
      const sI = (0, TI.b)(RI, gI),
        lI = function(II) {
          const RI = II.getItem(MI);
          return "string" !== typeof RI ? null : RI
        }(RI),
        AI = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eI.n).getItem(OI)
        }(RI);
      let cI;
      return cI = null !== sI && null !== lI && (0, TI.d)(RI, gI) && function(II, RI, sI) {
          const QI = (0, WI.gc)(II),
            TI = (0, WI.gc)(RI),
            eI = (0, WI.bc)(II),
            gI = (0, WI.bc)(RI);
          return !(QI !== TI || !sI) || QI === TI && eI === gI
        }(lI, II, AI) ? sI : (0, QI.h)(), (0, TI.i)(RI, gI, cI), RI.setItem(MI, II),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eI.n).removeItem(OI)
        }(RI), cI
    }
  },
  42242: (II, RI, sI) => {
    sI.d(RI, {
      e: () => lI
    });
    var WI = sI(1498),
      QI = sI(1697),
      TI = sI(30),
      eI = sI(1672),
      gI = sI(1686),
      MI = sI(1918),
      OI = sI(39601);

    function lI(II) {
      let {
        VR: RI,
        DR: sI
      } = II;
      const lI = null !== RI && void 0 !== RI ? RI : (0, gI.b)().gameNameWithVariation;
      (0, WI.I)(lI) && ((0, OI.l)(), (0, eI.ab)((() => {
        console.log("Received matchmaking order from game server to game", RI), (0, TI.j)("inGameReplay"), (0, MI.navigatePreserveSearch)((0, QI.c)(lI, null !== sI && void 0 !== sI ? sI : void 0))
      }), "video_start"))
    }
  },
  42405: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI
    });
    var WI = sI(35),
      QI = sI(2421);

    function TI(II) {
      var RI, sI;
      const TI = (0, QI.n)(null !== (RI = null === (sI = QI.w.toggleFreeCam) || void 0 === sI ? void 0 : sI[0]) && void 0 !== RI ? RI : null);
      WI.m.QA("showBottomMessage", {
        message: `Free Camera ${II?"Enabled":"Disabled"}${TI?` - Press ${TI} to toggle`:""}`,
        timeoutLength: 2e3,
        type: "Warning"
      })
    }
  },
  42237: (II, RI, sI) => {
    sI.d(RI, {
      e: () => lI,
      i: () => MI,
      k: () => OI,
      o: () => AI
    });
    var WI = sI(2452),
      QI = sI(35),
      TI = sI(1703),
      eI = sI(1535);
    const gI = new Map;

    function MI(II, RI) {
      QI.m.QA("newUiRequest", {
        id: II,
        clientParameters: RI
      }, !0)
    }

    function OI(II) {
      QI.m.QA("removeUiRequest", II, !0);
      const RI = gI.get(II);
      RI && (RI.tearDownNotification(), gI.delete(II))
    }

    function lI() {
      QI.m.QA("clearUiRequests");
      for (const II of gI.values()) II.tearDownNotification();
      gI.clear()
    }

    function AI(II, RI, sI, QI) {
      const MI = "string" === typeof RI ? {
          translationKey: RI
        } : RI,
        OI = TI.NotificationProvider.showPromptPopup({
          title: MI.translationKey,
          textOpts: {
            title: (0, eI.f)(MI.params, WI.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: sI,
          unlockPointerKey: "uiRequestPopup"
        });
      gI.set(II, OI), OI.getResult().then((RI => {
        gI.delete(II), "notificationTornDown" !== RI && QI(RI)
      }))
    }
  },
  43035: (II, RI, sI) => {
    sI.d(RI, {
      d: () => AI,
      e: () => cI
    });
    var WI = sI(237),
      QI = sI(43042);
    const TI = 20;

    function eI(II) {
      return II.map(Math.floor).join(" ")
    }

    function gI(II) {
      return null === II.amount || 1 === II.amount ? II.name : `${II.amount} ${II.name}`
    }
    var MI = sI(43050),
      OI = sI(2473),
      lI = sI(1686);

    function AI(II, RI) {
      if (!II) return MI.c;
      const sI = II.playerFeet();
      if (!sI) return "The player isn't in the world yet, so no blocks can be seen.";
      const TI = WI.i.kA,
        eI = (0, QI.g)(null !== RI && void 0 !== RI ? RI : sI, TI),
        gI = II.chunkBlocks(eI);
      return gI ? (0, QI.b)(eI, TI, ((RI, sI, WI) => {
        const QI = gI(RI, sI, WI);
        return 0 === QI ? null : II.blockName(QI).split("|")[0]
      }), sI) : `The chunk from ${eI.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${sI.map(Math.floor).join(" ")}.`
    }

    function cI(II) {
      var RI, sI, WI;
      if (!II) return MI.g;
      const QI = II.playerFeet();
      if (!QI) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: AI,
        heldSlot: cI
      } = II.inventory();
      return function(II) {
        const RI = [];
        null !== II.game && RI.push(`Game: ${II.game}.`);
        const sI = null === II.health ? "" : `, health ${Math.round(II.health)}${null===II.maxHealth?"":` of ${Math.round(II.maxHealth)}`}`;
        RI.push(`The player (the creator) stands at ${eI(II.position)}${sI}, ${II.creative?"in":"not in"} creative mode.`);
        const WI = II.slots[II.heldSlot];
        RI.push(WI ? `Holding (slot ${II.heldSlot}): ${gI(WI)}.` : `Holding nothing (slot ${II.heldSlot} is empty).`);
        const QI = II.slots.flatMap(((II, RI) => II ? [`slot ${RI}: ${gI(II)}`] : []));
        RI.push(QI.length > 0 ? `Inventory: ${QI.join(", ")}.` : "Inventory: empty.");
        const MI = RI => Math.hypot(RI.position[0] - II.position[0], RI.position[1] - II.position[1], RI.position[2] - II.position[2]),
          OI = [...II.nearby].sort(((II, RI) => MI(II) - MI(RI)));
        if (0 === OI.length) RI.push("No other players or mobs are near enough to see.");
        else {
          RI.push("Near them, nearest first:");
          for (const II of OI.slice(0, TI)) {
            const sI = "player" === II.kind ? `player "${II.name||"?"}"` : II.name && II.name !== II.kind ? `${II.kind} "${II.name}"` : II.kind,
              WI = Math.round(MI(II));
            RI.push(`- ${sI} at ${eI(II.position)}, ${WI} block${1===WI?"":"s"} away`)
          }
          OI.length > TI && RI.push(`- and ${OI.length-TI} more further away`)
        }
        return II.droppedItems > 0 && RI.push(`${II.droppedItems} dropped item${1===II.droppedItems?" is":"s are"} on the ground nearby.`), RI.join("\n")
      }({
        game: null !== (RI = (0, lI.b)().gameNameWithVariation) && void 0 !== RI ? RI : null,
        position: QI,
        health: null !== (sI = OI.c.get("_health")) && void 0 !== sI ? sI : null,
        maxHealth: null !== (WI = OI.c.get("_totalMaxHealth")) && void 0 !== WI ? WI : null,
        creative: !0 === OI.c.get("creative"),
        heldSlot: cI,
        slots: AI,
        nearby: II.nearby(),
        droppedItems: II.droppedItems()
      })
    }
  },
  44333: (II, RI, sI) => {
    sI.d(RI, {
      B: () => mI,
      F: () => nI,
      H: () => iI,
      L: () => jI,
      M: () => UI,
      Q: () => YI,
      U: () => LI,
      d: () => GI,
      h: () => DI,
      j: () => rI,
      l: () => uI,
      n: () => dI,
      o: () => KI,
      p: () => VI,
      t: () => ZI,
      v: () => FI,
      w: () => CI,
      x: () => oI
    });
    var WI = sI(1766),
      QI = sI(35),
      TI = sI(1587),
      eI = sI(3823),
      gI = sI(6466),
      MI = sI(6431),
      OI = sI(5393);
    let lI, AI = !1,
      cI = !1,
      zI = !1,
      JI = !1;
    const qI = 1300,
      XI = 3e3;
    let wI = 0,
      EI = !1,
      kI = !1,
      bI = 0;
    const xI = 2;
    let SI = !1,
      HI = !1;
    const pI = new Set,
      vI = new Set;

    function KI() {
      return AI
    }

    function rI() {
      return kI
    }

    function dI() {
      return HI
    }

    function jI() {
      return (0, TI.y)() && !HI
    }

    function nI(II) {
      let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (II !== HI) {
        HI = II;
        for (const II of [...vI]) II(HI);
        RI && YI()
      }
    }

    function ZI(II) {
      return vI.add(II), () => {
        vI.delete(II)
      }
    }

    function LI() {
      (0, gI.h)(eI.x.Menu, (0, TI.y)() ? 0 : eI.x.Menu)
    }

    function CI() {
      kI = !1, bI = 0, LI(), YI()
    }

    function FI(II) {
      return pI.add(II), () => {
        pI.delete(II)
      }
    }

    function iI(II) {
      cI = !1, II !== AI && (AI = II, JI = !1, clearTimeout(lI), zI = !AI && SI, AI ? (EI = !1, kI = !1, bI = 0) : jI() && !SI && (kI = !0), SI = !1, AI && !jI() && aI(), PI(), zI && YI())
    }

    function mI(II) {
      II !== EI && (EI = II, II || YI())
    }

    function VI() {
      cI = !1, JI || !0 !== (0, OI.f)() || (JI = !0, clearTimeout(lI), lI = setTimeout(BI, qI))
    }

    function DI() {
      return (!cI || performance.now() - wI > XI) && (cI = (0, MI.K)().lockPointer(), wI = performance.now()), cI
    }

    function BI() {
      tI() && fI() && DI()
    }

    function tI() {
      return jI() && !AI && !EI && !(0, WI.h)()
    }

    function fI() {
      return zI && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, OI.c)()
    }

    function YI() {
      jI() ? tI() && !kI && fI() && DI() : AI && !SI && aI()
    }

    function UI() {
      kI ? (0, OI.d)() ? NI() : bI = xI : YI()
    }

    function GI() {
      bI > 0 && 0 === --bI && NI()
    }

    function uI() {
      bI = 0
    }

    function NI() {
      tI() && !0 === (0, OI.f)() && DI()
    }

    function aI() {
      SI = !0, (0, MI.K)().unlockPointer()
    }

    function oI() {
      cI = !1, zI = !1, JI = !1, clearTimeout(lI), EI = !1, kI = !1, bI = 0, SI = !1;
      const II = AI;
      AI = !1, II && PI()
    }

    function PI() {
      for (const II of [...pI]) II(AI);
      QI.m.QA("pointerLockUpdate", AI)
    }
  },
  44318: (II, RI, sI) => {
    sI.d(RI, {
      c: () => cI,
      f: () => gI,
      j: () => AI,
      n: () => OI,
      r: () => eI,
      v: () => lI,
      x: () => MI
    });
    let WI = null,
      QI = null,
      TI = null;

    function eI(II) {
      WI = II
    }

    function gI() {
      return WI
    }

    function MI(II) {
      QI = II
    }

    function OI() {
      return QI
    }

    function lI(II) {
      TI = II
    }

    function AI() {
      return TI
    }

    function cI() {
      var II, RI;
      return !0 === (null === (II = QI) || void 0 === II || null === (RI = II.currentViewer) || void 0 === RI ? void 0 : RI.inPlayback)
    }
  },
  44456: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      attachPlayGameSources: () => aW,
      playGameSources: () => NW
    });
    var WI = sI(2452),
      QI = sI(44318),
      TI = sI(6431),
      eI = sI(39247),
      gI = sI(44433),
      MI = sI(43018),
      OI = sI(35),
      lI = sI(6453),
      AI = sI(6446),
      cI = sI(44241),
      zI = sI(44267),
      JI = sI(44463),
      qI = sI(44254);
    (0, qI.j)(lI.kc.Chat, (II => {
      if (II.payloadKind !== AI.Ac.Msgpack) return;
      const RI = function(II) {
        if (null === II || "object" !== typeof II || !("content" in II)) return null;
        const {
          chatMsgId: RI,
          worldCodeLineId: sI,
          content: WI,
          chatterEId: QI,
          chatterObjectsToReplay: TI
        } = II;
        return {
          serverChatMsgId: null !== RI && void 0 !== RI ? RI : void 0,
          worldCodeLineId: null !== sI && void 0 !== sI ? sI : void 0,
          content: WI,
          chatterEId: void 0 === QI || null === QI ? void 0 : String(QI),
          chatterObjectsToReplay: TI
        }
      }((0, cI.d)(II.payload));
      null !== RI && OI.m.QA("chat", RI, !0)
    })), (0, qI.j)(lI.kc.ChatRemoved, (II => {
      if (II.payloadKind === AI.Ac.Msgpack) {
        const {
          chatMsgId: RI
        } = (0, cI.d)(II.payload);
        OI.m.QA("chatRemoved", RI, !0)
      }
    }));
    const XI = {
        chatReceived: (0, MI.l)((function(II) {
          var RI, sI, WI;
          return {
            id: II,
            name: null !== (RI = JI.i.getName(II)) && void 0 !== RI ? RI : null,
            local: (0, zI.g)() === II,
            profileEffect: null !== (sI = null === (WI = (0, JI.m)(II)) || void 0 === WI ? void 0 : WI.profileEffect) && void 0 !== sI ? sI : null
          }
        })),
        chatRemoved: MI.o
      },
      wI = {
        sendChatMessage(II) {
          var RI, sI;
          let {
            BM: WI,
            channelName: QI
          } = II;
          return null !== (RI = null === (sI = (0, eI.k)()) || void 0 === sI ? void 0 : sI.clientApi.sendChat(WI, QI)) && void 0 !== RI && RI
        }
      };
    var EI = sI(237),
      kI = sI(2473),
      bI = sI(44198),
      xI = sI(43015);
    const SI = [0, 0, 0],
      HI = {
        codeBlockClickable(II) {
          var RI;
          const sI = (0, eI.k)();
          if (null === sI || void 0 === sI || !sI.isSessionLive) return !1;
          const WI = sI.api;
          if (0 !== (bI.p.playerFlags(WI.apiView, 0) & bI.od.Crouching)) return !1;
          const QI = WI.queries.directorEntity(WI.localId) >= bI.hb.BYTES ? WI.memoryData(WI.scratch(), bI.hb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === QI) return !1;
          for (let TI = 0; TI < 3; TI++) SI[TI] = bI.hb.feet(QI, 0, TI);
          return SI[1] += bI.hb.eyeHeight(QI, 0), (0, xI.e)(SI, II, null !== (RI = kI.c.get("blockReach")) && void 0 !== RI ? RI : EI.i.Ow)
        }
      },
      pI = {
        clickCodeBlock(II) {
          var RI;
          null === (RI = (0, eI.k)()) || void 0 === RI || RI.clickCodeBlock(II)
        }
      };
    var vI = sI(44219),
      KI = sI(44467),
      rI = sI(1326),
      dI = sI(42256),
      jI = sI(6423),
      nI = sI(44234),
      ZI = sI(44210),
      LI = sI(44239);

    function CI(II) {
      if (null === II) return null;
      const RI = [];
      for (const sI of II) {
        const II = Object.keys(sI)[0];
        if ("gQ" === II) {
          const {
            str: II,
            style: WI,
            clickableUrl: QI
          } = sI.gQ, TI = Object.keys(II)[0], eI = II[TI];
          "string" !== TI && "styledEntityName" !== TI && "styledTranslatedText" !== TI || RI.push({
            str: eI,
            style: WI,
            clickableUrl: QI
          })
        } else RI.push(sI[II])
      }
      return RI
    }
    const FI = {
      screenPos(II) {
        var RI, sI;
        return null !== (RI = null === (sI = (0, eI.k)()) || void 0 === sI ? void 0 : sI.renderFrame.projectWorldPosToScreenPos(II)) && void 0 !== RI ? RI : {
          x: 0,
          y: 0
        }
      }
    };
    let iI = !1;

    function mI() {
      iI || (iI = !0, (0, qI.j)(lI.kc.ProgressBarUpdate, (II => {
        const RI = (0, LI.f)(II);
        (0, LI.b)(RI) && OI.m.QA("progressBarUpdate", RI, !0)
      })), (0, qI.j)(nI.x, (II => {
        const RI = (0, LI.d)(nI.x, II);
        RI && OI.m.QA("middleScreenBarInitiate", {
          duration: RI.FW,
          iW: RI.iW,
          horizBarRemOffset: RI.mW
        }, !0)
      })), (0, qI.j)(lI.kc.RemoveMiddleScreenBar, (() => {
        OI.m.QA("middleScreenBarRemove")
      })), (0, qI.j)(nI.fb, (II => {
        const RI = (0, LI.d)(nI.fb, II);
        if (RI) {
          var sI;
          const II = RI.sR ? null === (sI = (0, eI.k)()) || void 0 === sI ? void 0 : sI.renderFrame.projectDirectionToScreenPos(RI.sR) : void 0;
          OI.m.QA("sendHitmarker", {
            PR: RI.PR,
            screenPos: II
          }, !0)
        }
      })), (0, qI.j)(nI.ib, (II => {
        const RI = (0, LI.d)(nI.ib, II);
        if (RI) {
          const {
            id: II,
            position: sI,
            style: WI,
            ge: QI,
            Oe: TI
          } = RI;
          OI.m.QA("setDirectionArrow", {
            id: II,
            position: sI,
            style: WI,
            text: CI(QI),
            Oe: TI
          }, !0)
        }
      })), (0, qI.j)(nI.e, (II => {
        const RI = (0, LI.d)(nI.e, II);
        RI && OI.m.QA("clearDirectionArrow", {
          id: RI.id
        }, !0)
      })), (0, qI.j)(nI.q, (II => {
        const RI = (0, LI.d)(nI.q, II);
        RI && OI.m.QA("flyingMiddleMessage", {
          content: CI(RI.tQ),
          fQ: RI.fQ,
          YQ: RI.YQ
        }, !0)
      })), (0, qI.j)(lI.kc.WorldVariation, (II => {
        const RI = (0, LI.f)(II);
        if ("string" === typeof RI) {
          const II = RI === rI.e ? null : {
            message: `Currently loaded as variation: ${RI}`,
            type: "Warning"
          };
          OI.m.QA("showPermanentBottomMessage", II, !0)
        }
      })), (0, qI.j)(nI.K, (II => {
        const RI = (0, LI.d)(nI.K, II);
        RI && function(II, RI) {
          const {
            type: sI,
            params: WI
          } = (0, dI.f)(RI), QI = {
            ...WI
          };
          for (const TI of dI.e) QI[TI] && (QI[TI] = CI(QI[TI]));
          jI.d.queueQTE(II, sI, QI).getResult().then((RI => {
            var sI;
            "boolean" === typeof RI && (null === (sI = (0, eI.k)()) || void 0 === sI || sI.send(ZI.d.QteResponse, {
              qteId: II,
              qteResponse: RI
            }))
          }))
        }(RI.id, RI.hW)
      })), (0, qI.j)(nI.Z, (II => {
        const RI = (0, LI.d)(nI.Z, II);
        "number" === typeof RI && jI.d.cancelQTE(RI)
      })), (0, qI.f)((() => {
        jI.d.reset()
      })), (0, qI.h)((() => {
        jI.d.reset()
      })), (0, qI.j)(lI.kc.EditItemCraftingRecipes, (II => {
        const RI = (0, LI.f)(II);
        (0, LI.b)(RI) && OI.m.QA("craftingRecipesEdited", {
          itemName: RI.craftingRecipeItemName,
          recipesForItem: RI.recipesForItem
        })
      })), (0, qI.j)(nI.V, (II => {
        const RI = (0, LI.d)(nI.V, II);
        RI && OI.m.QA("craftingRecipesEdited", {
          itemName: RI.cR,
          recipesForItem: []
        })
      })))
    }
    var VI = sI(30);
    const DI = [{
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

    function BI(II) {
      return bI.p.playerFlags(II.api.apiView, 0)
    }
    const tI = {
        freeCamera: (0, zI.d)((II => () => {
          const RI = II.isSessionLive && 0 !== (BI(II) & bI.od.FreeCamMoves),
            sI = II.freeCameraAllowed() && null === VI.b.get("scriptedCameraFacing");
          return DI[(sI ? 2 : 0) + (RI ? 1 : 0)]
        }), DI[0], (II => (0, TI.r)(II)))
      },
      fI = {
        setFreeCameraMovesFly: II => {
          var RI;
          null === (RI = (0, eI.k)()) || void 0 === RI || RI.setFreeCameraMovesFly(II)
        }
      },
      YI = {
        freeCameraPos: () => {
          const II = (0, eI.k)();
          return null !== II && void 0 !== II && II.isSessionLive && II.renderFrame.hasView && 0 !== (BI(II) & bI.od.FreeCam) ? II.renderFrame.cameraPosition : null
        }
      };
    var UI = sI(42405);
    let GI = !1,
      uI = !1;

    function NI() {
      const II = (0, eI.k)();
      if (null === II || void 0 === II || !II.isSessionLive) return void(GI = !1);
      const RI = 0 !== (bI.p.playerFlags(II.api.apiView, 0) & bI.od.FreeCam);
      RI !== GI && (GI = RI, (0, UI.b)(RI))
    }
    var aI = sI(421),
      oI = sI(40176),
      PI = sI(2477);
    var yI = sI(41562),
      hI = sI(44475),
      IR = sI(44258);
    const RR = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let sR = "off";

    function WR(II) {
      var RI;
      return null === II ? null : {
        label: null !== (RI = (0, hI.e)(II, "interactionPrompt")) && void 0 !== RI ? RI : null
      }
    }
    const QR = new Map([
      [bI.$b.Open, {
        label: MI.d.open
      }],
      [bI.$b.Close, {
        label: MI.d.close
      }],
      [bI.$b.Milk, {
        label: MI.d.milk
      }],
      [bI.$b.Shear, {
        label: MI.d.shear
      }],
      [bI.$b.Tame, {
        label: MI.d.tame
      }],
      [bI.$b.Feed, {
        label: MI.d.feed
      }],
      [bI.$b.Ride, {
        label: MI.d.ride
      }]
    ]);
    class TR {
      constructor() {
        this.target = RR, this.Hl = bI.Hc, this.optionName = null, this.pickaxe = new MI.b
      }
      read(II) {
        var RI;
        const sI = bI.p.targetBlockId(II.api.apiView, 0);
        sI !== this.Hl && (this.Hl = sI, this.optionName = sI === bI.Hc ? null : `${II.tables.getMetaInfo(sI).rootName}CrosshairText`);
        const WI = null === this.optionName ? null : null !== (RI = II.tables.getClientOption(this.optionName)) && void 0 !== RI ? RI : null;
        this.pickaxe.update(function(II, RI) {
          var sI, WI, QI;
          if (0 === (bI.p.playerFlags(II.api.apiView, 0) & bI.od.Breaking) || RI === bI.Hc || 0 === RI) return null;
          const {
            tables: TI
          } = II;
          if (!0 === TI.getClientOption("creative")) return null;
          const eI = TI.nameOfId(RI),
            gI = null === (sI = II.items.GO()) || void 0 === sI ? void 0 : sI.name,
            MI = null !== (WI = TI.getItemStat(eI, "harvestLevel")) && void 0 !== WI ? WI : 0;
          return (0, aI._c)({
            blockHarvestType: TI.getDefaultItemStat(eI, "harvestType"),
            blockHarvestLevel: TI.getDefaultItemStat(eI, "harvestLevel"),
            harvestLevel: MI,
            heldToolType: void 0 === gI ? void 0 : TI.getDefaultItemStat(gI, "harvests"),
            heldToolLevel: void 0 === gI ? void 0 : TI.getDefaultItemStat(gI, "level")
          }) && null !== (QI = oI.u[MI]) && void 0 !== QI ? QI : null
        }(II, sI)), II.watchPromptPick(sR);
        const QI = "touch" === sR ? function(II) {
          var RI;
          const sI = II.interactLabel;
          return sI === bI.$b.Entity ? WR(II.promptEntity) : sI === bI.$b.TameWith ? {
            label: (0, MI.u)(II.tables.nameOfId(II.interactIcon))
          } : null !== (RI = QR.get(sI)) && void 0 !== RI ? RI : null
        }(II) : WR(II.promptEntity);
        return this.target = (0, PI.s)(this.target, {
          interactPrompt: QI,
          blockText: WI,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let eR = null;
    const gR = {
        current: () => {
          var II, RI;
          return null !== (II = null === (RI = eR) || void 0 === RI ? void 0 : RI.target) && void 0 !== II ? II : RR
        },
        watch: II => {
          const RI = new TR;
          eR = RI;
          const sI = (0, zI.k)((sI => {
            let WI = RI.read(sI);
            II(WI);
            const QI = (0, TI.v)((() => {
              const QI = RI.read(sI);
              QI !== WI && (WI = QI, II(QI))
            }));
            return () => {
              QI(), sI.watchPromptPick("off")
            }
          }));
          return () => {
            sI(), eR === RI && (eR = null)
          }
        }
      },
      MR = new yI.g(yI.c);
    const OR = {
        health: MI.r,
        aura: MI.h,
        hotbar: IR.c.states.hotbar,
        heldItemAim: IR.c.states.heldItemAim,
        crouching: (0, zI.d)((II => function(II) {
          const RI = () => 0 !== (bI.p.playerFlags(II.apiView, 0) & bI.od.Crouching);
          return {
            current: RI,
            watch(II) {
              let sI = RI();
              return (0, TI.r)((() => {
                const WI = RI();
                WI !== sI && (sI = WI, II(WI))
              }))
            }
          }
        }(II.api).current), !1, (II => (0, TI.r)(II))),
        flight: (0, zI.d)((II => () => function(II) {
          const RI = bI.p.playerFlags(II.apiView, 0);
          return (0, MI.p)(0 !== (RI & bI.od.CanFly), 0 !== (RI & bI.od.Flying))
        }(II.api)), (0, MI.p)(!1, !1), (II => (0, TI.r)(II))),
        gliderBoostFuel: (0, zI.d)((II => () => bI.p.gliderBoostFuel(II.api.apiView, 0)), 0, (II => (0, TI.r)(II))),
        crosshairTarget: gR
      },
      lR = {
        hotbarSlotRequested: IR.c.events.hotbarSlotRequested,
        hotbarScrolled: IR.c.events.hotbarScrolled,
        numberKeyPressed: IR.c.events.numberKeyPressed,
        shotDamageToShow: (0, MI.s)((II => !0 === (0, hI.e)(II, "showDamageAmounts")))
      },
      AR = {
        selectHotbarSlot: IR.c.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: II => {
          sR = II
        }
      },
      cR = {
        momentumFrac: function() {
          var II, RI, sI;
          const WI = (0, eI.k)(),
            QI = null === WI || void 0 === WI || null === (II = WI.items.GO()) || void 0 === II || null === (RI = II.attributes) || void 0 === RI || null === (sI = RI.customAttributes) || void 0 === sI ? void 0 : sI.enchantments;
          if (null === WI || null === QI || void 0 === QI || !QI.Momentum) return MR.reset(), 0;
          const TI = WI.api.apiView,
            gI = 0 !== (bI.p.playerFlags(TI, 0) & bI.od.Breaking);
          return MR.read(performance.now(), gI, bI.p.momentumFrac(TI, 0))
        }
      };
    var zR = sI(44202);
    const JR = {
      lobbyManage(II) {
        var RI;
        null === (RI = (0, eI.k)()) || void 0 === RI || RI.send(ZI.d.LobbyManage, II)
      }
    };
    var qR = sI(1511),
      XR = sI(39618),
      wR = sI(10815),
      ER = sI(2068),
      kR = sI(3823),
      bR = sI(6455);
    let xR = !1;

    function SR(II) {
      xR = II
    }

    function HR() {
      "inGame" !== VI.b.get("gameState") || (0, ER.n)() || OI.m.QA("ctrlCrouchWithoutFullscreen")
    }
    let pR = !1;
    const vR = {
        OpenEmoteWheel: () => {
          SR(!0), pR = !0, queueMicrotask((() => {
            pR && (pR = !1, OI.m.QA("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          OI.m.QA("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, XR.d)() || OI.m.QA("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, XR.d)() || OI.m.QA("XKeyPressed")
        },
        CtrlCrouch: HR,
        "primary-fire": () => {
          OI.m.QA("mouseState", {
            mO: qR.e.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          OI.m.QA("mouseState", {
            mO: qR.e.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          OI.m.QA("mouseState", {
            mO: qR.e.TouchDownLong,
            isDown: !0
          })
        }
      },
      KR = {
        OpenEmoteWheel: () => {
          SR(!1), pR ? (pR = !1, (0, wR.d)() || OI.m.QA("requestEmoteWheelHoldOpen")) : OI.m.QA("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: HR,
        "primary-fire": () => {
          OI.m.QA("mouseState", {
            mO: qR.e.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          OI.m.QA("mouseState", {
            mO: qR.e.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          OI.m.QA("mouseState", {
            mO: qR.e.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let rR = !1;

    function dR() {
      rR || (rR = !0, (0, bR.i)((II => {
        if ((0, QI.c)()) return;
        const RI = (0, bR.e)(II) ? "primary-fire" : II.action;
        var sI;
        if (II.down) {
          if (0 === (II.flags & kR.d.Synthetic)) {
            var WI;
            null === (WI = vR[RI]) || void 0 === WI || WI.call(vR)
          }
        } else null === (sI = KR[RI]) || void 0 === sI || sI.call(KR)
      })))
    }
    var jR = sI(406),
      nR = sI(117),
      ZR = sI(43),
      LR = sI(44333),
      CR = sI(1686),
      FR = sI(3839);
    let iR = !1;
    const mR = {
      sendCodeCollab(II) {
        var RI;
        null === (RI = (0, eI.k)()) || void 0 === RI || RI.send(ZI.d.CodeCollab, (0, ZI.u)(II), (0, FR.h)(II))
      }
    };
    var VR = sI(42313),
      DR = sI(10721);
    let BR = null,
      tR = !1,
      fR = null;

    function YR() {
      return "inGame" === VI.b.get("gameState") && !(0, XR.d)()
    }
    const UR = {
        OpenInventory: II => {
          (0, ER.E)(II, "inventory", (0, zR.k)())
        },
        OpenShop: II => {
          BR && YR() && (0, ER.D)(II, jR.p.SHOP, !BR.shopIsEmpty(kI.c.get("shopInfo")))
        },
        OpenLobbyLeaderboard: II => {
          var RI, sI;
          YR() && (0, ER.G)(II, (0, VR.e)({
            lobbyLeaderboardInfo: kI.c.get("lobbyLeaderboardInfo"),
            lobbyManage: kI.c.get("lobbyManage")
          }), null !== (RI = null === (sI = BR) || void 0 === sI ? void 0 : sI.getClientGameLeaderboardKey()) && void 0 !== RI ? RI : null)
        },
        OpenTasksAndLeaderboard: II => {
          var RI;
          const sI = null === (RI = BR) || void 0 === RI ? void 0 : RI.getClientGameMapKey();
          sI ? (0, ER.J)(II, !0, sI) : (0, ER.E)(II, "retentionFeatures", !(!kI.c.get("_tasks") && !kI.c.get("_availableLeaderboards")))
        },
        OpenInviteLink: II => {
          (0, ER.E)(II, "inviteLink", nR.featureFlags.canUseInviteLinks)
        },
        OpenCodeEditor: II => {
          YR() && function(II) {
            const RI = (0, eI.k)(),
              sI = null !== RI && void 0 !== RI && RI.isSessionLive ? RI.api : null,
              WI = sI ? sI.Fk(sI.localId) : null;
            (0, ER.J)(II, null !== WI && (0, FR.d)((0, CR.b)()), (() => {
              (0, FR.k)(WI, "key")
            }))
          }(II)
        },
        HideUi: () => {
          OI.m.QA("showUi", !1)
        }
      },
      GR = {
        HideUi: () => {
          OI.m.QA("showUi", !0)
        }
      };

    function uR() {
      tR || (tR = !0, sI.e(183).then((() => sI(67024))).then((II => {
        BR = II
      }), (II => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", II)
      })), (0, LR.v)((II => {
        II || !(0, LR.j)() || (0, nR.isMobile)() || !ZR.j.getItem("disableFullscreen") || (0, ER.k)() || VI.b.set({
          openEverythingMenuName: jR.p.SETTINGS
        })
      })), (0, bR.i)((II => {
        let {
          action: RI,
          down: sI,
          press: WI
        } = II;
        var TI, eI;
        (0, QI.c)() || (sI ? null === (TI = UR[RI]) || void 0 === TI || TI.call(UR, function(II) {
          var RI;
          if (0 === II || (null === (RI = fR) || void 0 === RI ? void 0 : RI.press) !== II) {
            const RI = {
              press: II,
              event: (0, DR.c)("inputAction")
            };
            fR = RI, queueMicrotask((() => {
              fR === RI && (fR = null)
            }))
          }
          return fR.event
        }(WI)) : null === (eI = GR[RI]) || void 0 === eI || eI.call(GR))
      })))
    }
    var NR = sI(42250),
      aR = sI(42242),
      oR = sI(42237);
    const PR = {
      completeTask(II) {
        var RI;
        null === (RI = (0, eI.k)()) || void 0 === RI || RI.send(ZI.d.CompleteTask, (0, ZI.w)(II))
      },
      setServerCookie(II) {
        var RI;
        let {
          key: sI,
          value: WI
        } = II;
        null === (RI = (0, eI.k)()) || void 0 === RI || RI.send(ZI.d.GeneralCookieSet, (0, ZI.F)({
          rO: sI,
          dO: WI
        }))
      },
      achievementRequest(II) {
        var RI;
        null === (RI = (0, eI.k)()) || void 0 === RI || RI.send(ZI.d.AchievementRequest, (0, ZI.h)(JSON.stringify(II)))
      },
      answerUiRequest(II) {
        var RI;
        let {
          id: sI,
          QO: WI
        } = II;
        null === (RI = (0, eI.k)()) || void 0 === RI || RI.send(ZI.d.UiRequestResp, (0, ZI.$)({
          Vl: sI,
          Dl: WI,
          Bl: 5
        }))
      },
      chooseRewardedAd(II) {
        var RI;
        let {
          id: sI,
          QO: WI
        } = II;
        null === (RI = (0, eI.k)()) || void 0 === RI || RI.send(ZI.d.UiRequestResponded, (0, ZI.Z)({
          id: sI,
          QO: WI
        }))
      },
      requestLeaderboard(II) {
        var RI;
        let {
          category: sI,
          timeframe: WI,
          seeTop: QI
        } = II;
        null === (RI = (0, eI.k)()) || void 0 === RI || RI.send(ZI.d.LeaderboardRequest, {
          category: sI,
          timeframe: WI,
          seeTop: QI
        })
      }
    };
    let yR = !1;
    const hR = EI.i.ew / 2,
      Is = [hR, -hR, -hR, -hR, hR, hR, -hR, hR],
      Rs = [0, 0, 0];

    function ss(II, RI, sI) {
      for (let WI = 0; WI < II.length; WI += 2)
        if (II[WI] === RI && II[WI + 1] === sI) return !0;
      return !1
    }
    const Ws = {
      blocksStandingOn: function() {
        const II = (0, eI.k)();
        if (null === II) return [];
        const {
          api: RI,
          chunks: sI,
          tables: WI
        } = II;
        if (!RI.readPosition(RI.localId, Rs)) return [];
        const [QI, TI, gI] = Rs, MI = Math.ceil(TI) - 1, OI = [], lI = [];
        for (let eI = 0; eI < Is.length; eI += 2) {
          const II = QI + Is[eI],
            RI = gI + Is[eI + 1];
          if (Number.isInteger(II) || Number.isInteger(RI)) continue;
          const TI = Math.floor(II),
            AI = Math.floor(RI);
          if (ss(lI, TI, AI)) continue;
          const cI = sI.Hl(TI, MI, AI);
          WI.isSolidBlockId(cI) && (lI.push(TI, AI), OI.push(WI.nameOfId(cI)))
        }
        return OI
      },
      dropAhead: function() {
        const II = (0, eI.k)();
        return null !== II && 0 !== (bI.p.playerFlags(II.api.apiView, 0) & bI.od.DropAhead)
      }
    };
    var Qs = sI(40086),
      Ts = sI(42293),
      es = sI(36768),
      gs = sI(1703),
      Ms = sI(44271);
    const Os = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      ls = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function As() {
      const II = new Set;
      return {
        add: RI => (II.add(RI), () => {
          II.delete(RI)
        }),
        fire() {
          for (const RI of II) RI()
        }
      }
    }
    const cs = Object.freeze([]);

    function zs(II, RI) {
      let sI, {
        rereads: WI,
        followLocalId: QI
      } = RI;
      const eI = () => (sI = (0, PI.s)(sI, II()), sI);
      return {
        current: eI,
        watch(II) {
          const RI = (0, JI.e)((RI => {
            WI(RI) && II(eI())
          }));
          if (!QI) return RI;
          let sI = (0, zI.g)();
          const gI = (0, TI.v)((() => {
            const RI = (0, zI.g)();
            RI !== sI && (sI = RI, II(eI()))
          }));
          return () => {
            RI(), gI()
          }
        }
      }
    }
    const qs = {
        players: zs((function() {
          const II = JI.i.ids(),
            RI = {};
          for (const TI of II) {
            var sI, WI, QI;
            RI[TI] = {
              name: null !== (sI = JI.i.getName(TI)) && void 0 !== sI ? sI : null,
              ranks: null !== (WI = JI.i.getSetting(TI, "ranks")) && void 0 !== WI ? WI : cs,
              cosmetics: null !== (QI = (0, JI.m)(TI)) && void 0 !== QI ? QI : null
            }
          }
          return {
            ids: II,
            byId: RI,
            localId: (0, zI.g)()
          }
        }), {
          rereads: II => "roster" !== II.kind || II.members || II.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: zs((function() {
          const II = {};
          for (const QI of JI.i.ids()) {
            var RI, sI, WI;
            II[QI] = {
              colour: null !== (RI = JI.i.getSetting(QI, "colorInLobbyLeaderboard")) && void 0 !== RI ? RI : null,
              values: null !== (sI = JI.i.getSetting(QI, "lobbyLeaderboardValues")) && void 0 !== sI ? sI : null,
              tags: null !== (WI = JI.i.getSetting(QI, "lobbyLeaderboardTags")) && void 0 !== WI ? WI : null
            }
          }
          return II
        }), {
          rereads: function(II) {
            if ("roster" !== II.kind) return "reset" === II.kind;
            const {
              members: RI,
              settings: sI
            } = II;
            return RI || sI.has("colorInLobbyLeaderboard") || sI.has("lobbyLeaderboardValues") || sI.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      Xs = {
        cosmeticsUpdated: {
          watch: II => (0, JI.e)((RI => {
            if ("cosmetics" !== RI.kind) return;
            const sI = (0, zI.g)();
            II(RI.updates.map((II => {
              let {
                pI: RI,
                vI: WI,
                KI: QI
              } = II;
              return {
                local: RI === sI,
                vI: WI,
                KI: QI
              }
            })))
          }))
        }
      };
    var ws = sI(4653),
      Es = sI(2200),
      ks = sI(795),
      bs = sI(44382);
    let xs = !1,
      Ss = null;
    const Hs = {
      setShopOpen(II) {
        var RI;
        null === (RI = (0, eI.k)()) || void 0 === RI || RI.send(ZI.d.ShopMenuChanged, (0, ZI.U)(II))
      },
      buyShopItem(II) {
        var RI;
        let {
          categoryKey: sI,
          itemKey: WI,
          userInput: QI
        } = II;
        null === (RI = (0, eI.k)()) || void 0 === RI || RI.send(ZI.d.ItemBought, {
          categoryKey: sI,
          itemKey: WI,
          shopVersion: kI.c.get("_shopVersion"),
          userInput: QI
        })
      }
    };
    let ps = !1;
    var vs = sI(6466);
    const Ks = kR.x.LookFrozen | kR.x.ClicksSuppressed;

    function rs(II, RI) {
      var sI;
      null !== (sI = (0, eI.k)()) && void 0 !== sI && sI.send(II, RI) || console.warn(`[bloxd-wasm-client] message ${II} not sent: no live game or the core's command ring is full`)
    }(0, qI.j)(nI.kb, (II => {
      const RI = (0, LI.d)(nI.kb, II);
      void 0 !== RI && OI.m.QA("setDiscordReportKey", RI)
    }));
    const ds = {
      ignorePlayer(II) {
        rs(ZI.d.IgnoreUser, (0, ZI.I)({
          Ve: II
        }))
      },
      reportPlayer(II) {
        let {
          playerId: RI,
          chatMsgId: sI,
          contextChatMsgIds: WI,
          policy: QI,
          details: TI
        } = II;
        rs(ZI.d.UserReport, (0, ZI.eb)({
          tO: RI,
          fO: sI,
          policy: QI,
          fM: TI,
          YO: WI
        }))
      },
      reportWorldCodeChat(II) {
        let {
          chatMsgId: RI,
          policy: sI,
          details: WI
        } = II;
        rs(ZI.d.UserReport, (0, ZI.eb)({
          tO: "",
          fO: RI,
          policy: sI,
          fM: WI,
          YO: []
        }))
      },
      requestDiscordReportKey(II) {
        rs(ZI.d.ReqDiscordReportKey, (0, ZI.N)(II))
      },
      reportLobbyOrGame(II) {
        let {
          target: RI,
          policy: sI,
          details: WI
        } = II;
        "customGame" === RI ? rs(ZI.d.CustomGameReport, (0, ZI.y)({
          policy: sI,
          fM: WI
        })) : rs(ZI.d.LobbyReport, (0, ZI.K)({
          policy: sI,
          fM: WI
        }))
      },
      updateMyCosmetic(II) {
        rs(ZI.d.UpdateMyCosmetic, (0, ZI.cb)(II))
      },
      holdEmoteWheel(II) {
        !II || xR ? (0, vs.h)(Ks, II ? Ks : 0) : OI.m.QA("requestEmoteWheelHoldRelease")
      }
    };
    var ns = sI(44481),
      Zs = sI(11309),
      Ls = sI(43028);
    const Cs = [0, 0, 0],
      Fs = [0, 0, 0],
      is = [0, 0, 0],
      ms = {
        blockAtViewPoint(II) {
          let {
            x: RI,
            y: sI
          } = II;
          const WI = (0, eI.k)();
          if (null === WI || void 0 === WI || !WI.renderFrame.hasView) return null;
          const {
            renderFrame: QI,
            clientApi: TI,
            api: gI
          } = WI;
          let MI = 0;
          return (0, Ls.h)(((II, RI, sI) => (MI = TI.getBlockId(II, RI, sI), 0 !== MI)), QI.cameraPosition, (0, Ls.i)((II => bI.p.viewProj(gI.apiView, 0, II)), RI, sI, Cs), Ls.d, Fs, is) ? {
            pos: [Fs[0], Fs[1], Fs[2]],
            normal: [is[0], is[1], is[2]],
            name: (0, Zs.i)(MI)
          } : null
        }
      },
      Vs = {
        setBlockHighlight(II) {
          var RI;
          null === (RI = (0, eI.k)()) || void 0 === RI || RI.setBlockHighlight(II)
        }
      };
    var Ds = sI(2461),
      Bs = sI(39520),
      ts = sI(44364),
      fs = sI(44483),
      Ys = sI(2584),
      Us = sI(299);
    const Gs = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      us = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * Gs.fallbackRem,
        asked: new Set
      },
      Ns = 2e3,
      as = 4;
    let os = [],
      Ps = !1,
      ys = !1,
      hs = !1;
    const IW = new Set,
      RW = [];
    let sW = 0,
      WW = null;

    function QW() {
      return Ps && (0, Bs.d)()
    }

    function TW() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WI.gameBridge.latest("inventory");
      if (hs && !ys) {
        for (const sI of II.player) {
          var RI;
          if (null !== sI) eW(null !== (RI = sI.icon) && void 0 !== RI ? RI : sI.name, Gs)
        }
        for (const II of [...bI.E, ...os]) eW(II, us);
        MW()
      }
    }

    function eW(II, RI) {
      RI.asked.has(II) || IW.has(II) || ("model" === WI.gameBridge.lookup("itemIcon", II).kind ? (RI.asked.add(II), RW.push({
        name: II,
        slot: RI
      })) : IW.add(II))
    }

    function gW(II) {
      os = II, TW()
    }

    function MW() {
      !hs || ys || null !== WW || 0 === RW.length || sW >= as || (WW = (0, Us.e)((() => {
        WW = null;
        const II = RW.shift();
        void 0 !== II && hs && (sW++, async function(II, RI) {
          var sI, QI;
          if (await (0, Bs.f)(), !hs) return void RI.asked.delete(II);
          if (!(0, Bs.d)()) return void(ys = !0);
          const TI = window.devicePixelRatio,
            eI = null !== (sI = null === (QI = document.querySelector(RI.icon)) || void 0 === QI ? void 0 : QI.getBoundingClientRect().width) && void 0 !== sI ? sI : 0,
            gI = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            MI = Math.round((eI > 0 ? eI : RI.fallbackRem * gI) * TI);
          try {
            await WI.gameBridge.query("blockIcon", {
              name: II,
              size: MI,
              lineWidth: (0, Ys.c)(TI)
            }) || RI.asked.delete(II)
          } catch {
            RI.asked.delete(II)
          }
        }(II.name, II.slot).finally((() => {
          sW--, MW()
        })), MW())
      }), {
        timeoutMs: Ns
      }))
    }
    var OW = sI(5996),
      lW = sI(5969),
      AW = sI(44485),
      cW = sI(5214),
      zW = sI(5221);
    let JW = null,
      qW = null;

    function XW(II) {
      const RI = II.startsWith(zW.n),
        [sI, WI = sI, QI = sI] = (RI ? II.slice(zW.n.length) : II).split(zW.j);
      return {
        top: sI,
        left: WI,
        right: QI,
        half: RI
      }
    }

    function wW(II) {
      const RI = null === JW ? void 0 : (0, cW.d)(II),
        sI = void 0 === RI ? 0 : JW.codes[RI];
      return 0 === sI ? void 0 : JW.pool[sI - 1]
    }
    var EW = sI(5211),
      kW = sI(5956),
      bW = sI(5992),
      xW = sI(39083),
      SW = sI(39101);
    const HW = "item:";
    let pW = null,
      vW = null,
      KW = null,
      rW = null,
      dW = !1,
      jW = !1;

    function nW() {
      return jW || (jW = !0, (0, bW.i)().then((II => {
        II && (0, Ds.e)()
      }))), KW ??= Promise.all([(0, EW.f)(), (qW ??= sI.e(1).then((() => sI(67041))).then((II => {
        let {
          BLOCK_FACE_RUNS: RI,
          BLOCK_FACES: sI,
          MAX_FACE_ITEM_ID: WI
        } = II;
        JW = {
          codes: (0, zW.D)(RI, WI + 1),
          pool: sI.split(zW.w).map(XW)
        }
      }), (II => {
        throw qW = null, II
      })), qW), (0, SW.d)(), sI.e(242).then((() => sI(36625)))]).then((II => {
        let [, , RI, sI] = II;
        RI.followBundledTextures(), pW = RI, vW = sI, (0, Ds.e)()
      }), (II => {
        KW = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", II)
      })), KW
    }

    function ZW(II) {
      var RI, sI;
      return null !== (RI = null === (sI = (0, xW.i)()) || void 0 === sI ? void 0 : sI.textureUrl(II)) && void 0 !== RI ? RI : pW.itemSpriteUrl(II)
    }

    function LW(II) {
      var RI, sI;
      return null !== (RI = null === (sI = (0, xW.i)()) || void 0 === sI ? void 0 : sI.textureUrl(II)) && void 0 !== RI ? RI : pW.blockTextureUrl(II)
    }

    function CW(II) {
      var RI;
      return null !== (RI = (0, EW.b)(II)) && void 0 !== RI ? RI : II
    }

    function FW(II, RI) {
      var sI, WI, QI;
      return null !== (sI = null !== (WI = null !== (QI = LW(II)) && void 0 !== QI ? QI : null === RI || void 0 === RI ? void 0 : RI.rotated[II]) && void 0 !== WI ? WI : null === RI || void 0 === RI ? void 0 : RI.animated[II]) && void 0 !== sI ? sI : pW.notFoundUrl()
    }

    function iW(II) {
      return void 0 !== (0, cW.d)(II) ? II : /^[1-9][0-9]*$/.test(II) ? (0, cW.f)(Number(II)) : void 0
    }

    function mW(II) {
      var RI;
      if (II.startsWith(HW)) {
        var sI;
        const RI = (0, EW.b)(II.slice(5));
        return null !== (sI = void 0 === RI ? null : ZW(RI)) && void 0 !== sI ? sI : pW.notFoundUrl()
      }
      return null !== (RI = pW.particleUrl(II)) && void 0 !== RI ? RI : pW.notFoundUrl()
    }

    function VW(II, RI) {
      return "StairsBlock" === II ? II : RI ? "SlabBlock" : "CubeBlock"
    }
    const DW = {
        async blockIcon(II) {
          var RI;
          let {
            name: WI,
            size: QI,
            lineWidth: TI
          } = II;
          await nW();
          const eI = null !== (RI = iW(WI)) && void 0 !== RI ? RI : WI,
            gI = (0, bW.c)(eI, QI, TI);
          if (null !== gI) return gI;
          const MI = wW(eI),
            OI = (0, cW.d)(eI),
            lI = void 0 === OI || null === vW ? void 0 : vW.itemTypeNameOf(OI);
          if (null === pW || void 0 === MI) return "";
          const AI = [MI.top, MI.left, MI.right].some((II => null === LW(II))),
            cI = AI ? await (rW ??= sI.e(259).then((() => sI(36822))).then((II => (dW && (dW = !1, (0, Ds.e)()), {
              rotated: II.rotatedBlockTextures,
              animated: II.animatedBlockTextures
            })), (II => (rW = null, dW = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", II), null))), rW) : null;
          if (AI && null === cI) return "";
          const zI = {
              top: FW(MI.top, cI),
              left: FW(MI.left, cI),
              right: FW(MI.right, cI),
              itemType: VW(lI, MI.half)
            },
            JI = (0, xW.f)(),
            qI = 0 === JI ? eI : `${eI}#${JI}`;
          return (await (0, kW.d)()).drawBlockIconUrl(qI, QI, TI, (() => zI))
        }
      },
      BW = {
        itemIcon: function(II) {
          var RI, sI, QI, TI;
          if (null === pW) return nW(), WI.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(II);
          if ((0, lW.k)(II)) return {
            kind: "icon",
            url: null !== (sI = null !== (QI = null === (TI = (0, xW.i)()) || void 0 === TI ? void 0 : TI.textureUrl(II)) && void 0 !== QI ? QI : pW.ingameIconUrl(II)) && void 0 !== sI ? sI : pW.notFoundUrl()
          };
          if (II.startsWith(lW.e)) return {
            kind: "icon",
            url: mW(II.slice(lW.e.length))
          };
          if (0 === (0, cW.h)()) return (0, AW.e)(), WI.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(II);
          const eI = null !== (RI = iW(II)) && void 0 !== RI ? RI : II,
            gI = (0, cW.d)(eI),
            MI = void 0 === gI ? void 0 : vW.itemTypeNameOf(gI);
          if (void 0 !== wW(eI)) return {
            kind: "drawnBlock"
          };
          const OI = function(II) {
            var RI;
            return null !== (RI = ZW(CW(II))) && void 0 !== RI ? RI : pW.notFoundUrl()
          }(eI);
          if ((0, bW.g)(eI) && ! function(II) {
              const RI = (0, xW.i)();
              return null !== RI && (null !== RI.textureUrl(CW(II)) || (0, bW.b)(II).some((II => null !== RI.modelUrl(II))))
            }(eI)) return {
            kind: "model",
            url: OI,
            drawn: (0, bW.f)(eI)
          };
          if ("Gun" === MI) return {
            kind: "gun",
            url: OI
          };
          if (void 0 !== gI && "GrayscaleArmour" === vW.itemTypeOf(gI) || Object.hasOwn(OW.e, eI)) {
            var lI;
            const RI = null !== (lI = (0, OW.h)(II)) && void 0 !== lI ? lI : (0, OW.h)(eI);
            if (RI) return {
              kind: "item",
              url: OI,
              tint: RI
            }
          }
          return {
            kind: "item",
            url: OI
          }
        },
        hasIcon: function(II) {
          return void 0 !== iW(II) || (0, lW.k)(II) || II.startsWith(lW.e)
        },
        isItemName: function(II) {
          return void 0 !== iW(II)
        }
      };

    function tW() {
      (0, WI.installPageSources)({
        commands: {
          ...WI.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: ts.n,
          prewarmCreativeIcons: gW
        },
        queries: DW,
        lookups: {
          ...WI.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...BW,
          Hx: ts.f,
          drawCallStats: fs.h,
          iconsDrawAhead: QW
        }
      }), (0, Ds.e)(), nW(), (0, nR.isWebKit)() || (0, Bs.f)(), Ps || (Ps = !0, OI.m.subscribe("gameJoined", (() => {
        var II;
        hs = !1, null === (II = WW) || void 0 === II || II(), WW = null;
        for (const {
            name: RI,
            slot: sI
          }
          of RW.splice(0)) sI.asked.delete(RI)
      })), OI.m.subscribe("gamePlayable", (() => {
        hs = !0, TW()
      })), WI.gameBridge.subscribe("inventory", TW), WI.gameBridge.subscribe("itemIconsVersion", (() => {
        IW.clear(), TW()
      })))
    }
    var fW = sI(727),
      YW = sI(43035);

    function UW(II) {
      if (null === II || void 0 === II || !II.isCoreRunning) return null;
      const {
        api: RI,
        chunks: sI,
        items: WI,
        tables: QI
      } = II;
      return {
        playerFeet() {
          const II = RI.Fk(RI.localId);
          return null !== II && void 0 !== II && II.every(Number.isFinite) ? II : null
        },
        chunkBlocks: II => sI.isLoaded(II[0], II[1], II[2]) ? (II, RI, WI) => sI.Hl(II, RI, WI) : null,
        blockName: II => QI.nameOfId(II),
        inventory: () => ({
          slots: WI.playerItems().map((II => II ? {
            name: II.name,
            amount: II.amount
          } : null)),
          heldSlot: WI.selectedSlot
        }),
        nearby() {
          const sI = [];
          for (let QI = 0; QI < RI.idStr.length; QI++) {
            var WI;
            const TI = RI.idStr[QI],
              eI = RI.serverIds[QI],
              gI = RI.kinds[QI];
            if (null === TI || RI.isLocal(eI) || gI >>> bI.e !== bI.o.Lifeform) continue;
            const MI = RI.Fk(eI),
              OI = fW.m[gI & bI.f];
            MI && void 0 !== OI && sI.push({
              kind: "Player" === OI ? "player" : OI,
              name: null !== (WI = II.clientApi.getEntityName(TI)) && void 0 !== WI ? WI : null,
              position: MI
            })
          }
          return sI
        },
        droppedItems() {
          let II = 0;
          for (let sI = 0; sI < RI.idStr.length; sI++) null !== RI.idStr[sI] && RI.kinds[sI] >>> bI.e === bI.o.Item && II++;
          return II
        }
      }
    }
    const GW = {
        worldCodeAiChunk: II => Promise.resolve((0, YW.d)(UW((0, eI.k)()), II)),
        worldCodeAiGameState: () => Promise.resolve((0, YW.e)(UW((0, eI.k)())))
      },
      uW = function(II) {
        const RI = As(),
          WI = As(),
          QI = new Set,
          TI = new Set,
          eI = () => {
            var RI, sI;
            return null !== (RI = null === (sI = II.runtime()) || void 0 === sI ? void 0 : sI.currentViewer) && void 0 !== RI ? RI : null
          };
        let gI = null,
          MI = null;
        const lI = (II, RI) => ({
            current: II,
            watch(sI) {
              let WI = II();
              return RI.add((() => {
                const RI = II();
                RI !== WI && (WI = RI, sI(RI))
              }))
            }
          }),
          cI = II => ({
            watch: RI => (II.add(RI), () => {
              II.delete(RI)
            })
          }),
          zI = II => {
            const RI = eI(),
              sI = null === RI || void 0 === RI ? void 0 : RI.view;
            RI && sI && RI.seek(Math.max(0, Math.min(sI.totalTicks - 1, sI.nA + II * AI.Od)))
          },
          JI = {
            replay: lI((() => {
              var II;
              const RI = eI(),
                sI = null !== (II = null === RI || void 0 === RI ? void 0 : RI.view) && void 0 !== II ? II : null;
              return null === RI || null === sI || sI.state === AI.xd.None ? (gI = null, null) : (gI = (0, PI.s)(gI, {
                id: RI.id,
                nA: sI.nA,
                totalTicks: sI.totalTicks,
                tX: AI.Od,
                playing: sI.state === AI.xd.Playing,
                speed: sI.speed,
                cameraMode: sI.cameraMode,
                freecam: "freecam" === sI.cameraMode
              }), gI)
            }), RI),
            replayEdits: lI((() => {
              var II;
              const RI = eI(),
                sI = null !== (II = null === RI || void 0 === RI ? void 0 : RI.view) && void 0 !== II ? II : null;
              return null === RI || null === sI || sI.state === AI.xd.None ? (MI = null, null) : (MI = (0, PI.s)(MI, {
                cameraKeyframes: [...RI.keyframes],
                playbackMark: sI.mark,
                fileName: RI.fileName,
                unsavedChanges: RI.unsavedChanges,
                suggestSaveAs: RI.suggestSaveAs
              }), MI)
            }), RI),
            replayRecorder: lI((() => {
              var RI, sI;
              return null !== (RI = null === (sI = II.runtime()) || void 0 === sI ? void 0 : sI.recorder.current) && void 0 !== RI ? RI : Ms.c.states.replayRecorder.current()
            }), WI),
            replayVideoExporting: {
              current: Ts.d,
              watch: II => (0, OI.o)("replayViewer|videoExportChanged", (() => {
                II((0, Ts.d)())
              }))
            }
          },
          qI = {
            replayUiActionRequested: cI(TI),
            replayViewerRequested: cI(QI)
          },
          XI = II => {
            for (const RI of QI) RI(II)
          },
          wI = () => {
            var WI;
            !0 === (null === (WI = eI()) || void 0 === WI ? void 0 : WI.isOpen) && Promise.all([sI.e(123), sI.e(86)]).then((() => sI(67031))).then((sI => {
              let {
                startWasmReplayVideoExport: WI
              } = sI;
              return WI({
                viewer: eI,
                canvas: () => {
                  var RI, sI;
                  return null !== (RI = null === (sI = II.canvas) || void 0 === sI ? void 0 : sI.call(II)) && void 0 !== RI ? RI : null
                },
                watchViewer: RI.add,
                requestViewer: XI
              })
            }), (II => {
              console.error("Couldn't load the video export", II), gs.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((II => {
              console.error("The video export failed", II)
            }))
          },
          EI = {
            replayAction(II) {
              if ((0, Ts.d)()) return;
              const RI = eI();
              switch (II) {
                case "replaySkipBack":
                  zI(-1);
                  break;
                case "replaySkipForward":
                  zI(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== RI && void 0 !== RI && RI.view && RI.setSpeed((0, Qs.e)(RI.view.speed, "replaySpeedUp" === II ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === RI || void 0 === RI || RI.addKeyframe()
              }
            },
            setReplayPlaying(II) {
              var RI, sI;
              (0, Ts.d)() || (II ? null === (RI = eI()) || void 0 === RI || RI.play() : null === (sI = eI()) || void 0 === sI || sI.pause())
            },
            seekReplay(II) {
              var RI;
              let {
                nA: sI,
                ignorePlaybackMark: WI
              } = II;
              null === (RI = eI()) || void 0 === RI || RI.seek(sI, null !== WI && void 0 !== WI && WI)
            },
            setReplayCameraMode(II) {
              var RI;
              null === (RI = eI()) || void 0 === RI || RI.setCameraMode(II)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(II) {
              var RI;
              null === (RI = eI()) || void 0 === RI || RI.setKeyframe(II)
            },
            moveReplayCameraKeyframe(II) {
              var RI;
              let {
                from: sI,
                to: WI
              } = II;
              null === (RI = eI()) || void 0 === RI || RI.moveKeyframe(sI, WI)
            },
            deleteReplayCameraKeyframes(II) {
              var RI;
              let {
                start: sI,
                end: WI
              } = II;
              null === (RI = eI()) || void 0 === RI || RI.deleteKeyframes(sI, WI)
            },
            setReplayPlaybackMark(II) {
              var RI;
              null === (RI = eI()) || void 0 === RI || RI.setMark(II)
            },
            cropReplay(II) {
              var RI, sI;
              let {
                start: WI,
                end: QI
              } = II;
              return !(0, Ts.d)() && (null !== (RI = null === (sI = eI()) || void 0 === sI ? void 0 : sI.crop(WI, QI)) && void 0 !== RI && RI)
            },
            holdReplayForShaderPackFailure(II) {
              const RI = eI();
              RI && (RI.holdForShaderPackFailure(), function(II) {
                Promise.resolve().then((() => sI(4503))).then((RI => {
                  let {
                    shaderPackPage: sI
                  } = RI;
                  sI.block(II)
                })).catch((II => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", II)
                }))
              }(II))
            },
            exportReplayVideo() {
              wI()
            },
            toggleRecording() {
              var RI;
              null === (RI = II.runtime()) || void 0 === RI || RI.recorder.toggleRecording()
            },
            saveClip() {
              var RI;
              null === (RI = II.runtime()) || void 0 === RI || RI.recorder.saveClip()
            },
            setRecorderPrefs(RI) {
              var sI;
              let {
                clipping: WI,
                clipSeconds: QI
              } = RI;
              null === (sI = II.runtime()) || void 0 === sI || sI.recorder.setPrefs(WI, QI)
            },
            setReplayViewerOpen(RI) {
              var sI;
              (0, XR.f)(RI) && (null === (sI = II.runtime()) || void 0 === sI || sI.recorder.viewerShown(RI))
            },
            recordFlyingMiddleText(RI) {
              var sI;
              let {
                content: WI,
                fQ: QI,
                angle: TI,
                YQ: eI
              } = RI;
              null === (sI = II.runtime()) || void 0 === sI || sI.recorder.recordFlyingText(JSON.stringify(WI), QI, TI, eI)
            },
            dragReplayCamera(RI) {
              var sI;
              let {
                dx: WI,
                dy: QI
              } = RI;
              null === (sI = II.freecam()) || void 0 === sI || sI.drag(WI, QI)
            },
            moveReplayFreecam(RI) {
              var sI;
              null === (sI = II.freecam()) || void 0 === sI || sI.move(RI)
            },
            holdReplayFreecamVertical(RI) {
              var sI;
              let {
                action: WI,
                GO: QI
              } = RI;
              null === (sI = II.freecam()) || void 0 === sI || sI.holdVertical(WI, QI)
            }
          },
          kI = II => {
            var RI;
            const sI = eI(),
              WI = null !== (RI = null === sI || void 0 === sI ? void 0 : sI.view) && void 0 !== RI ? RI : null;
            Os.has(II) ? (II => {
              for (const RI of TI) RI(II)
            })(II) : ls.has(II) ? EI.replayAction(II) : "replayPlayPause" === II ? sI && WI && WI.state !== AI.xd.None && EI.setReplayPlaying(WI.state !== AI.xd.Playing) : "replayChangeCameraMode" === II ? null === sI || void 0 === sI || sI.cycleCameraMode() : "replayExit" === II ? !0 === (null === sI || void 0 === sI ? void 0 : sI.inPlayback) && (0, CR.h)((0, es.c)()) : "replayExportVideo" === II && wI()
          };
        let bI = !1;
        return {
          states: JI,
          events: qI,
          commands: EI,
          lookups: {
            replayCamera() {
              var RI, sI, WI;
              return !0 !== (null === (RI = eI()) || void 0 === RI ? void 0 : RI.isOpen) ? null : null !== (sI = null === (WI = II.cameraView) || void 0 === WI ? void 0 : WI.call(II)) && void 0 !== sI ? sI : null
            },
            leaveGameReloadsPage() {
              var II;
              return !0 === (null === (II = eI()) || void 0 === II ? void 0 : II.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var II;
              const sI = !0 === (null === (II = eI()) || void 0 === II ? void 0 : II.inPlayback);
              sI !== bI && (bI = sI, OI.m.QA("connectedGameChanged")), RI.fire()
            },
            recorderChanged: WI.fire,
            keyDown: II => {
              var RI;
              switch (II) {
                case "recordGame":
                  return void EI.toggleRecording();
                case "recordClip":
                  return void((0, XR.d)() || EI.saveClip())
              }(0, Ts.d)() || ("replayViewerOpen" !== II ? II.startsWith("replay") && ((0, XR.d)() || !0 === (null === (RI = eI()) || void 0 === RI ? void 0 : RI.inPlayback)) && kI(II) : XI("toggle"))
            }
          }
        }
      }({
        runtime: QI.n,
        cameraView: () => {
          var II;
          const RI = null === (II = (0, eI.k)()) || void 0 === II ? void 0 : II.renderFrame;
          if (!RI) return null;
          const [sI, WI, QI] = RI.cameraPosition, [TI, gI, MI] = RI.cameraDirection;
          return {
            position: [sI, WI, QI],
            direction: [TI, gI, MI]
          }
        },
        canvas: () => {
          var II, RI, sI;
          return null !== (II = null === (RI = (sI = (0, TI.K)()).canvas) || void 0 === RI ? void 0 : RI.call(sI)) && void 0 !== II ? II : null
        },
        freecam: QI.j
      }),
      NW = {
        states: {
          ...OR,
          ...zR.g,
          ...uW.states,
          ...qs,
          ...tI
        },
        events: {
          ...lR,
          ...XI,
          ...zR.d,
          ...KI.b,
          ...ns.f,
          ...uW.events,
          ...Xs,
          ...vI.h
        },
        commands: {
          ...pI,
          ...AR,
          ...wI,
          ...zR.c,
          ...PR,
          ...ds,
          ...vI.e,
          ...mR,
          ...uW.commands,
          ...Hs,
          ...fI,
          ...Vs,
          ...JR
        },
        queries: {
          ...zR.e,
          ...GW
        },
        lookups: {
          ...cR,
          ...FI,
          ...ns.j,
          ...uW.lookups,
          ...HI,
          ...Ws,
          ...ms,
          ...YI
        }
      };

    function aW() {
      (0, gI.i)(qI.l), (0, QI.r)(uW.feed), (0, KI.e)(), yR || (yR = !0, (0, qI.j)(nI.l, (II => {
        const RI = (0, LI.d)(nI.l, II);
        "string" === typeof RI && Promise.resolve().then((() => sI(5594))).then((II => {
          let {
            onCosmeticPackGranted: sI
          } = II;
          sI(RI)
        }))
      })), (0, qI.j)(nI.gb, (II => {
        const RI = (0, LI.d)(nI.gb, II);
        "number" === typeof RI && OI.m.QA("serverUpdating", Date.now() + RI, !0)
      })), (0, qI.j)(nI.G, (II => {
        const RI = (0, LI.d)(nI.G, II);
        if ((0, LI.b)(RI)) {
          const {
            VR: II,
            DR: sI
          } = RI;
          (0, aR.e)({
            VR: "string" === typeof II ? II : null,
            DR: "string" === typeof sI ? sI : null
          })
        }
      })), (0, qI.j)(lI.kc.NewUiRequest, (II => {
        const RI = (0, LI.f)(II);
        (0, LI.b)(RI) && "number" === typeof RI.id && (0, LI.b)(RI.clientParameters) && (0, oR.i)(RI.id, RI.clientParameters)
      })), (0, qI.j)(nI.$, (II => {
        const RI = (0, LI.d)(nI.$, II);
        "number" === typeof RI && (0, oR.k)(RI)
      })), (0, qI.h)(oR.e), (0, qI.j)(lI.kc.UiRequestPopup, (II => {
        const RI = (0, LI.f)(II);
        if ((0, LI.b)(RI) && "number" === typeof RI.id && ("string" === typeof RI.text || (0, LI.b)(RI.text) && "string" === typeof RI.text.translationKey)) {
          const II = RI.id;
          (0, oR.o)(II, RI.text, !0 === RI.destructive, (RI => {
            PR.answerUiRequest({
              id: II,
              QO: RI
            })
          }))
        }
      })), (0, qI.j)(lI.kc.TopRightHelper, (II => {
        const RI = (0, LI.f)(II);
        void 0 !== RI && OI.m.QA("TopRightHelper", RI, !0)
      })), (0, qI.j)(lI.kc.TaskProgress, (II => {
        const RI = (0, LI.f)(II);
        (0, LI.b)(RI) && "string" === typeof RI.taskId && "number" === typeof RI.progress && (0, NR.e)({
          taskId: RI.taskId,
          progress: RI.progress
        })
      }))), ps || (ps = !0, (0, qI.j)(nI.r, (II => {
        const RI = (0, LI.d)(nI.r, II);
        (0, LI.b)(RI) && OI.m.QA("showShopFromServer", {
          toggle: RI.ZW,
          LW: RI.LW
        }, !0)
      })), (0, qI.j)(lI.kc.OverShopInfo, (II => {
        const RI = (0, LI.f)(II);
        (0, LI.b)(RI) && OI.m.QA("overShopInfo", RI.info, !0)
      })), (0, qI.j)(lI.kc.ShowShopTutorial, (() => {
        OI.m.QA("showShopTutorial", null, !0)
      }))), xs || (xs = !0, (0, qI.f)((() => {
        var II;
        (0, ws.resetLeaveEvents)(), null === (II = Ss) || void 0 === II || II(), Ss = (0, qI.b)() ? (0, ks.onVisitSessionGameServerConnected)(qI.b) : null, (0, qI.b)() || OI.m.TE()
      })), (0, qI.j)(lI.kc.SetCookie, (II => {
        const RI = (0, LI.f)(II),
          sI = (0, CR.b)().gameNameWithVariation;
        (0, LI.b)(RI) && "string" === typeof RI.key && null !== sI && (0, Es.setCookie)(sI, RI.key, RI.value)
      })), (0, qI.j)(lI.kc.LeaveValues, (II => {
        const RI = (0, LI.f)(II);
        if ((0, LI.b)(RI) && "string" === typeof RI.leaveEventType) {
          const {
            leaveEventType: II,
            category: sI,
            subCategory: WI,
            value: QI
          } = RI;
          (0, ws.updateLeaveValue)({
            leaveEventType: II,
            category: sI,
            subCategory: WI,
            value: QI
          })
        }
      })), (0, qI.j)(lI.kc.CustomAnalyticsEvent, (II => {
        const RI = (0, LI.f)(II);
        if ((0, LI.b)(RI) && "string" === typeof RI.cat1) {
          const {
            cat1: II,
            cat2: sI,
            cat3: WI,
            value: QI
          } = RI;
          (0, ws.logCustomAnalyticsEvent)({
            cat1: II,
            cat2: sI,
            cat3: WI,
            value: QI
          })
        }
      })), (0, qI.j)(lI.kc.ProgressionEvent, (II => {
        const RI = (0, LI.f)(II);
        if ((0, LI.b)(RI)) {
          const {
            type: II,
            location1: sI,
            location2: WI,
            location3: QI,
            score: TI
          } = RI;
          (0, ws.logProgressionEvent)({
            type: II,
            location1: sI,
            location2: WI,
            location3: QI,
            score: TI
          })
        }
      })), (0, qI.j)(lI.kc.ResourceEvent, (II => {
        const RI = (0, LI.f)(II);
        if ((0, LI.b)(RI)) {
          const {
            type: II,
            resourceType: sI,
            amount: WI,
            category: QI,
            itemName: TI
          } = RI;
          (0, ws.logResourceEvent)({
            type: II,
            resourceType: sI,
            amount: WI,
            category: QI,
            itemName: TI
          })
        }
      })), (0, qI.j)(lI.kc.LeaderboardResponse, (II => {
        const RI = (0, LI.f)(II);
        if ((0, LI.b)(RI)) {
          const {
            category: II,
            timeframe: sI,
            data: WI
          } = RI;
          OI.m.QA("leaderboardResponse", {
            category: II,
            timeframe: sI,
            data: WI
          })
        }
      })), (0, qI.j)(nI.z, (II => {
        const RI = (0, LI.d)(nI.z, II);
        "string" === typeof RI && (0, bs.d)(II.conn, RI)
      })), (0, qI.j)(nI.A, (II => {
        const RI = (0, LI.d)(nI.A, II);
        "string" === typeof RI && console.error(`[logErrorToConsole]: ${RI}`)
      }))), mI(), (0, ns.b)(), iR || (iR = !0, (0, qI.j)(nI.i, (II => {
        const RI = (0, LI.d)(nI.i, II);
        void 0 !== RI && (0, FR.l)(RI)
      }))), uR(), dR(), uI || (uI = !0, (0, TI.r)(NI)), WI.gameBridge.attach(NW), tW()
    }
  },
  39101: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI,
      d: () => gI
    });
    var WI = sI(39103);
    let QI = null,
      TI = null;

    function eI() {
      return QI ??= sI.e(81).then((() => sI(44809))).catch((II => {
        throw QI = null, II
      })), QI
    }

    function gI() {
      return TI ??= Promise.all([eI(), (0, WI.g)()]).then((II => {
        let [RI] = II;
        return RI
      }), (II => {
        throw TI = null, II
      })), TI
    }
  },
  39111: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI
    });
    const WI = {
      wait: function(II) {
        return new Promise((RI => {
          setTimeout(RI, II)
        }))
      },
      stallMs: 2e4
    };
    class QI {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : WI;
        this.url = II, this.options = RI, this.timing = sI, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = II
      }
      ready() {
        if (null === this.fetched) {
          const II = new AbortController;
          this.fetchAbort = II, this.fetched = this.fetchWithRetries(II.signal).then((RI => (this.fetchAbort === II && (this.fetchAbort = null), RI)))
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
      async fetchWithRetries(II) {
        for (let RI = 0;; RI++) {
          const sI = new URL(this.url);
          if (RI > 0 && sI.searchParams.set("cache-bust", `${Date.now()}-${RI}`), await this.fetchWhole(sI, II)) return this.scriptUrl = sI, !0;
          if (RI >= 3 || II.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** RI), II.aborted) return !1
        }
      }
      async fetchWhole(II, RI) {
        const sI = new AbortController;
        let WI;
        const QI = () => {
            clearTimeout(WI), WI = setTimeout((() => {
              sI.abort()
            }), this.timing.stallMs)
          },
          TI = () => {
            sI.abort()
          };
        RI.addEventListener("abort", TI, {
          once: !0
        }), QI();
        try {
          var eI;
          const RI = await fetch(II, {
            signal: sI.signal
          });
          if (!RI.ok) return !1;
          const WI = null === (eI = RI.body) || void 0 === eI ? void 0 : eI.getReader();
          if (!WI) return !1;
          for (;;) {
            const {
              done: II
            } = await WI.read();
            if (II) return !0;
            QI()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(WI), RI.removeEventListener("abort", TI)
        }
      }
    }
  },
  40211: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    const WI = {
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
  42256: (II, RI, sI) => {
    sI.d(RI, {
      e: () => WI,
      f: () => QI
    });
    const WI = ["description", "label"];

    function QI(II) {
      const RI = II.type;
      return {
        type: RI,
        params: II[RI]
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);