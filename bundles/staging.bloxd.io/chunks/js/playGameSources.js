export const id = 60;
export const ids = [60];
export const modules = {
  43216: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => NU,
      g: () => gU,
      i: () => aU
    });
    const tU = 6e3;

    function aU(UU, uU) {
      return [Math.floor(UU[0] / uU) * uU, Math.floor(UU[1] / uU) * uU, Math.floor(UU[2] / uU) * uU]
    }

    function gU(UU) {
      const uU = (null !== UU && void 0 !== UU ? UU : "").match(/-?\d+(?:\.\d+)?/g);
      return uU && uU.length >= 3 ? [Number(uU[0]), Number(uU[1]), Number(uU[2])] : null
    }

    function pU(UU, uU) {
      return UU === uU ? String(UU) : `${UU}-${uU}`
    }

    function nU(UU, uU, FU, tU) {
      const aU = [];
      let gU = new Map;
      for (let pU = UU[2]; pU < UU[2] + uU; pU++) {
        const nU = new Map;
        let NU = UU[0];
        for (; NU < UU[0] + uU;) {
          const aU = tU(NU, FU, pU);
          let dU = NU;
          for (; dU + 1 < UU[0] + uU && tU(dU + 1, FU, pU) === aU;) dU++;
          if (null !== aU) {
            const UU = `${NU} ${dU} ${aU}`,
              uU = gU.get(UU);
            uU ? (uU.z1 = pU, gU.delete(UU), nU.set(UU, uU)) : nU.set(UU, {
              x0: NU,
              x1: dU,
              z0: pU,
              z1: pU,
              name: aU
            })
          }
          NU = dU + 1
        }
        aU.push(...gU.values()), gU = nU
      }
      return aU.push(...gU.values()), aU.sort(((UU, uU) => UU.z0 - uU.z0 || UU.x0 - uU.x0)).map((UU => `x${pU(UU.x0,UU.x1)} z${pU(UU.z0,UU.z1)} ${UU.name}`))
    }

    function NU(UU, uU, FU, aU) {
      let gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tU;
      const NU = [UU[0] + uU - 1, UU[1] + uU - 1, UU[2] + uU - 1],
        dU = null !== aU && aU.every(((uU, FU) => Math.floor(uU) >= UU[FU] && Math.floor(uU) <= NU[FU])),
        AU = [`The chunk from ${UU.join(" ")} to ${NU.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== aU && AU.push(`The player's feet are at ${aU.map(Math.floor).join(" ")}, ${dU?"in this chunk":"outside this chunk"}.`);
      const oU = [];
      for (let tU = UU[1]; tU <= NU[1]; tU++) {
        const aU = nU(UU, uU, tU, FU).join("; "),
          gU = oU[oU.length - 1];
        (null === gU || void 0 === gU ? void 0 : gU.boxes) === aU ? gU.to = tU : oU.push({
          from: tU,
          to: tU,
          boxes: aU
        })
      }
      const WU = oU.filter((UU => "" !== UU.boxes));
      0 === WU.length && AU.push("It is all air.");
      let KU = AU.join("\n").length;
      for (const tU of WU) {
        const UU = `y${pU(tU.from,tU.to)}: ${tU.boxes}`;
        if (KU += UU.length + 1, KU > gU) {
          AU.push(`Cut short: the layers from y${tU.from} up aren't shown, as there are too many blocks.`);
          break
        }
        AU.push(UU)
      }
      return AU.join("\n")
    }
  },
  10802: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU
    });
    var tU = FU(22);

    function aU() {
      return !tU.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  40251: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU,
      e: () => gU,
      g: () => aU
    });
    const tU = [.25, .5, 1, 2, 4, 8, 16];

    function aU(UU, uU) {
      const FU = tU;
      let aU = FU.indexOf(UU);
      return -1 === aU && (aU = FU.findIndex((uU => uU >= UU)), -1 === aU && (aU = FU.length - 1)), "up" === uU ? FU[Math.min(aU + 1, FU.length - 1)] : FU[Math.max(aU - 1, 0)]
    }

    function gU(UU) {
      return UU <= tU[0]
    }

    function pU(UU) {
      return UU >= tU[tU.length - 1]
    }
  },
  42438: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU,
      e: () => pU
    });
    var tU = FU(25);
    let aU = !1;

    function gU() {
      return aU
    }

    function pU(UU) {
      aU !== UU && (aU = UU, tU.h.ao("replayViewer|videoExportChanged"))
    }
  },
  39814: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU,
      e: () => gU
    });
    let tU = !1;

    function aU() {
      return tU
    }

    function gU(UU) {
      return tU !== UU && (tU = UU, !0)
    }
  },
  42397: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU
    });
    var tU = FU(25),
      aU = FU(2430);

    function gU(UU) {
      let {
        taskId: uU,
        progress: FU
      } = UU;
      const tU = aU.d.get("_tasks");
      null !== tU && void 0 !== tU && tU[uU] && aU.d.apply({
        _tasks: {
          ...tU,
          [uU]: {
            ...tU[uU],
            progress: FU
          }
        }
      })
    }
    tU.h.subscribe("clientTaskProgress", (UU => {
      gU(UU)
    }))
  },
  43191: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => KU,
      f: () => LU,
      g: () => dU,
      j: () => oU,
      n: () => WU,
      p: () => NU,
      s: () => pU,
      t: () => AU,
      w: () => eU
    });
    var tU = FU(2430),
      aU = FU(25),
      gU = FU(2441);
    const pU = (0, gU.k)((function() {
        var UU, uU, FU, aU;
        return {
          health: null !== (UU = tU.d.get("_health")) && void 0 !== UU ? UU : null,
          maxHealth: null !== (uU = tU.d.get("_totalMaxHealth")) && void 0 !== uU ? uU : null,
          shield: null !== (FU = tU.d.get("_shield")) && void 0 !== FU ? FU : null,
          maxShield: null !== (aU = tU.d.get("maxShield")) && void 0 !== aU ? aU : null
        }
      }), [], (0, gU.g)("_health", "_totalMaxHealth", "_shield", "maxShield")),
      nU = [{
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

    function NU(UU, uU) {
      return nU[(UU ? 2 : 0) + (uU ? 1 : 0)]
    }
    const dU = (0, gU.k)((function() {
      var UU;
      return null !== (UU = tU.d.get("_aura")) && void 0 !== UU ? UU : null
    }), [], (0, gU.g)("_aura"));

    function AU(UU) {
      return {
        watch: uU => (0, aU.j)("shotPlayer", (FU => {
          let {
            playerId: tU,
            damage: aU,
            wasCrit: gU,
            distance: pU
          } = FU;
          UU(tU) && uU({
            damage: aU,
            wasCrit: gU,
            distance: pU
          })
        }))
      }
    }

    function oU(UU) {
      return (0, gU.d)("chat", (uU => {
        let {
          serverChatMsgId: FU,
          worldCodeLineId: tU,
          content: aU,
          chatterEId: gU,
          chatterObjectsToReplay: pU
        } = uU;
        return {
          serverChatMsgId: null !== FU && void 0 !== FU ? FU : null,
          worldCodeLineId: null !== tU && void 0 !== tU ? tU : null,
          content: aU,
          author: gU ? UU(gU) : null,
          hiddenFromReplay: !0 === pU
        }
      }))
    }
    const WU = (0, gU.d)("chatRemoved");
    class KU {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const FU = this.shown;
        return UU !== this.needed && (this.needed = UU, this.neededSince = uU, null === UU && (this.shown = null)), this.shown !== this.needed && uU - this.neededSince > 200 && (this.shown = this.needed), this.shown !== FU
      }
    }

    function xU(UU) {
      return [{
        translationKey: `touchKeys:${UU}`
      }]
    }
    const LU = {
      open: xU("open"),
      close: xU("close"),
      milk: xU("milk"),
      shear: xU("shear"),
      tame: xU("tame"),
      feed: xU("feed"),
      ride: xU("ride")
    };

    function eU(UU) {
      return [{
        translationKey: "touchKeys:tameWith"
      }, " ", {
        icon: UU
      }]
    }
  },
  39240: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => nU,
      e: () => pU
    });
    var tU = FU(5300);
    let aU = null,
      gU = null;

    function pU() {
      return gU ??= FU.e(267).then((() => FU(39086))).then((UU => {
        let {
          ITEM_SPRITES: uU,
          ITEM_SPRITES_WITHOUT_FILE: FU,
          ITEM_FILES_WITHOUT_SPRITE: gU
        } = UU;
        aU = function(UU, uU, FU) {
          const aU = new Set,
            gU = (0, tU.y)(uU);
          let pU = 0;
          for (const [tU, nU] of UU.entries()) tU === gU[pU] ? pU++ : aU.add(nU);
          if ("" !== FU)
            for (const nU of FU.split(tU.s)) aU.add(nU);
          return aU
        }(uU.split(tU.s), FU, gU)
      }), (UU => {
        throw gU = null, UU
      })), gU
    }

    function nU(UU) {
      var uU, FU;
      return null !== (uU = null === (FU = aU) || void 0 === FU ? void 0 : FU.has(UU)) && void 0 !== uU && uU
    }
  },
  43205: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU,
      f: () => gU,
      i: () => aU
    });
    const tU = 128;

    function aU(UU, uU, FU, tU) {
      const aU = 2 * uU - 1,
        gU = 1 - 2 * FU,
        pU = UU(0) - aU * UU(3),
        nU = UU(4) - aU * UU(7),
        NU = UU(8) - aU * UU(11),
        dU = UU(1) - gU * UU(3),
        AU = UU(5) - gU * UU(7),
        oU = UU(9) - gU * UU(11);
      tU[0] = nU * oU - NU * AU, tU[1] = NU * dU - pU * oU, tU[2] = pU * AU - nU * dU;
      const WU = tU[0] * UU(3) + tU[1] * UU(7) + tU[2] * UU(11) < 0 ? -1 : 1,
        KU = Math.hypot(tU[0], tU[1], tU[2]) * WU;
      return tU[0] /= KU, tU[1] /= KU, tU[2] /= KU, tU
    }

    function gU(UU, uU, FU, tU, aU, gU) {
      const pU = [Math.floor(uU[0]), Math.floor(uU[1]), Math.floor(uU[2])],
        nU = [0, 0, 0],
        NU = [1 / 0, 1 / 0, 1 / 0],
        dU = [1 / 0, 1 / 0, 1 / 0];
      for (let WU = 0; WU < 3; WU++) nU[WU] = Math.sign(FU[WU]), 0 !== nU[WU] && (dU[WU] = Math.abs(1 / FU[WU]), NU[WU] = (pU[WU] + (nU[WU] > 0 ? 1 : 0) - uU[WU]) / FU[WU]);
      let AU = 0,
        oU = Math.abs(FU[0]) > Math.abs(FU[1]) ? 0 : 1;
      for (Math.abs(FU[2]) > Math.abs(FU[oU]) && (oU = 2); AU <= tU;) {
        if (UU(pU[0], pU[1], pU[2])) return aU[0] = pU[0], aU[1] = pU[1], aU[2] = pU[2], gU[0] = 0, gU[1] = 0, gU[2] = 0, gU[oU] = -nU[oU], !0;
        oU = NU[0] < NU[1] ? 0 : 1, NU[2] < NU[oU] && (oU = 2), AU = NU[oU], pU[oU] += nU[oU], NU[oU] += dU[oU]
      }
      return !1
    }
  },
  36579: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => xU,
      i: () => KU,
      k: () => AU,
      l: () => oU,
      m: () => NU,
      n: () => dU,
      q: () => nU
    });
    var tU = FU(4437),
      aU = FU(25);
    const gU = {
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

    function pU() {
      return (0, tU.q)("frame")
    }

    function nU(UU, uU) {
      if (!pU()) return uU();
      const FU = performance.now();
      try {
        return uU()
      } finally {
        const uU = performance.now() - FU;
        gU[UU] += uU, gU.maxMs = Math.max(gU.maxMs, uU)
      }
    }

    function NU(UU) {
      pU() && (UU ? gU.modelPageDraws++ : gU.pageDraws++)
    }

    function dU() {
      pU() && gU.workerDraws++
    }

    function AU() {
      pU() && gU.workerAskedMs < 0 && (gU.workerAskedMs = performance.now())
    }

    function oU() {
      pU() && gU.workerStartedMs < 0 && (gU.workerStartedMs = performance.now())
    }
    let WU = null;

    function KU() {
      return WU
    }

    function xU() {
      return {
        ...gU
      }
    }
    aU.h.subscribe("gameJoined", (() => {
      pU() && (gU.maxMs = 0, WU = {
        atJoin: xU(),
        joinedMs: performance.now()
      })
    }))
  },
  39737: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => cU,
      h: () => zU,
      l: () => sU,
      o: () => vU,
      s: () => GU
    });
    var tU = FU(301),
      aU = FU(101);
    const gU = new(FU(39243).d)(new URL(FU.p + FU.u(3), FU.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var pU = FU(888),
      nU = FU(2760),
      NU = FU(36579);
    const dU = 1e4,
      AU = 3e4;
    let oU = null,
      WU = null,
      KU = null,
      xU = !1,
      LU = 0;
    const eU = new Map;
    let bU = null;
    const qU = new Map,
      CU = new Map;

    function vU(UU) {
      const uU = new Promise(((uU, FU) => {
        const tU = new Image;
        tU.crossOrigin = "anonymous", tU.fetchPriority = "high", tU.onload = () => {
          uU(tU)
        }, tU.onerror = () => {
          FU(new Error(`A block icon's texture did not load: ${UU.slice(0,100)}`))
        }, tU.src = UU
      }));
      return (0, nU.h)(uU)
    }

    function iU(UU) {
      var uU, FU;
      xU || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${UU}`), xU = !0, null === (uU = oU) || void 0 === uU || uU.terminate(), oU = null, WU = null, qU.clear(), CU.clear();
      for (const tU of eU.values()) tU(null);
      eU.clear(), null === (FU = bU) || void 0 === FU || FU()
    }

    function sU() {
      return null !== WU
    }

    function GU() {
      return (0, NU.k)(), KU ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === tU.d.ios_icon_worker_v1 && (0, aU.isWebKit)()) return;
        try {
          oU = await async function() {
            return await gU.ready(), gU.start()
          }()
        } catch (nU) {
          return void iU(`did not start (${String(nU)})`)
        }
        let UU = () => {};
        const uU = new Promise((uU => {
          UU = uU
        }));
        oU.onmessage = uU => {
          let {
            data: FU
          } = uU;
          if ("started" === FU.type) WU = oU, (0, NU.l)(), UU();
          else if ("failed" === FU.type) iU(`failed a draw (${FU.message})`);
          else {
            var tU;
            const UU = eU.get(FU.id);
            UU && ((0, NU.n)(), UU(FU.url), eU.delete(FU.id)), null === (tU = bU) || void 0 === tU || tU()
          }
        }, oU.onerror = uU => {
          uU.preventDefault(), iU(`stopped (${uU.message||"its script did not load or run"})`), UU()
        };
        const FU = `did not start in ${AU/1e3} s`;
        await (0, pU.h)(uU, AU, FU).catch((() => {
          iU(FU)
        }))
      }(), KU
    }

    function PU() {
      if (null !== bU || 0 === eU.size) return;
      const UU = new Promise((UU => {
          bU = UU
        })),
        uU = `did not answer in ${dU/1e3} s`;
      (0, pU.h)(UU, dU, uU).then((() => {
        bU = null, PU()
      }), (() => {
        bU = null, iU(uU)
      }))
    }

    function hU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      UU.postMessage(uU, FU)
    }

    function EU(UU, uU, FU, tU) {
      let aU = uU.get(FU);
      return void 0 === aU && (aU = tU().then((async uU => {
        let {
          image: FU,
          request: tU
        } = uU;
        try {
          const uU = await createImageBitmap(FU);
          hU(UU, tU(uU), [uU])
        } catch (aU) {
          iU(`could not take an image (${String(aU)})`)
        }
      })), aU.catch((() => {
        uU.get(FU) === aU && uU.delete(FU)
      })), uU.set(FU, aU)), aU
    }
    async function yU(UU, uU) {
      GU();
      const FU = WU;
      if (null === FU) return null;
      if (await UU(FU), WU !== FU) return null;
      const tU = ++LU;
      return new Promise((UU => {
        eU.set(tU, UU), hU(FU, uU(tU)), PU()
      }))
    }

    function cU(UU, uU, FU) {
      return yU((uU => Promise.all([UU.top, UU.left, UU.right].map((UU => function(UU, uU) {
        return EU(UU, qU, uU, (async () => ({
          image: await vU(uU),
          request: UU => ({
            type: "texture",
            url: uU,
            bitmap: UU
          })
        })))
      }(uU, UU))))), (tU => ({
        type: "draw",
        id: tU,
        ...UU,
        size: uU,
        outlineWidth: FU
      })))
    }

    function zU(UU, uU, FU, tU) {
      return yU((FU => function(UU, uU, FU) {
        return EU(UU, CU, uU, (async () => {
          const {
            texture: UU,
            ...tU
          } = await FU();
          return {
            image: await vU(UU),
            request: UU => ({
              type: "model",
              name: uU,
              bitmap: UU,
              geometry: tU
            })
          }
        }))
      }(FU, UU, uU)), (uU => ({
        type: "drawModel",
        id: uU,
        name: UU,
        size: FU,
        outlineWidth: tU
      })))
    }
  },
  43184: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU
    });
    var tU = FU(2358);

    function aU(UU, uU, FU) {
      return (0, tU.q)(UU, uU) < FU
    }
  },
  41699: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU,
      h: () => aU
    });
    const tU = 100;
    class aU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = UU
      }
      read(UU, uU, FU) {
        const tU = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          aU = Math.max(0, this.shown - Math.max(0, UU - tU) / 1500);
        if (uU) {
          UU - this.lastBreakingAt > 200 && (this.breakingSince = UU), this.lastBreakingAt = UU;
          const uU = Math.min(1, Math.max(0, FU));
          this.shown = UU - this.breakingSince < this.settleMs ? Math.min(aU, uU) : uU
        } else this.shown = aU;
        return this.lastReadAt = UU, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  10712: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => aU
    });
    var tU = FU(1506);

    function aU(UU, uU) {
      var FU, aU;
      try {
        const FU = (0, tU.e)();
        if ("function" === typeof FU) {
          const tU = new FU(UU, uU);
          if (tU.type === UU) return tU
        }
      } catch {}
      const gU = document.createEvent("Event");
      return gU.initEvent(UU, null !== (FU = null === uU || void 0 === uU ? void 0 : uU.bubbles) && void 0 !== FU && FU, null !== (aU = null === uU || void 0 === uU ? void 0 : uU.cancelable) && void 0 !== aU && aU), gU
    }
  },
  39794: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => WU,
      g: () => AU,
      k: () => KU,
      o: () => oU
    });
    var tU = FU(384),
      aU = FU(761),
      gU = FU(768),
      pU = FU(34);
    const nU = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      NU = "playSessionGameNameWithVariation",
      dU = "wasMatchmakePlayer";

    function AU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i;
      (0, gU.g)(UU, nU)
    }

    function oU() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i).setItem(dU, !0)
    }

    function WU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i;
      return (0, gU.d)(UU, nU)
    }

    function KU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pU.i;
      const FU = (0, gU.d)(uU, nU),
        AU = function(UU) {
          const uU = UU.getItem(NU);
          return "string" !== typeof uU ? null : uU
        }(uU),
        oU = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i).getItem(dU)
        }(uU);
      let WU;
      return WU = null !== FU && null !== AU && (0, gU.f)(uU, nU) && function(UU, uU, FU) {
          const aU = (0, tU.Yb)(UU),
            gU = (0, tU.Yb)(uU),
            pU = (0, tU.Ub)(UU),
            nU = (0, tU.Ub)(uU);
          return !(aU !== gU || !FU) || aU === gU && pU === nU
        }(AU, UU, oU) ? FU : (0, aU.h)(), (0, gU.k)(uU, nU, WU), uU.setItem(NU, UU),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i).removeItem(dU)
        }(uU), WU
    }
  },
  42386: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => AU
    });
    var tU = FU(1471),
      aU = FU(1663),
      gU = FU(22),
      pU = FU(1640),
      nU = FU(1646),
      NU = FU(1862),
      dU = FU(39794);

    function AU(UU) {
      let {
        Qu: uU,
        ru: FU
      } = UU;
      const AU = null !== uU && void 0 !== uU ? uU : (0, nU.c)().gameNameWithVariation;
      (0, tU.E)(AU) && ((0, dU.o)(), (0, pU.eb)((() => {
        console.log("Received matchmaking order from game server to game", uU), (0, gU.k)("inGameReplay"), (0, NU.navigatePreserveSearch)((0, aU.c)(AU, null !== FU && void 0 !== FU ? FU : void 0))
      }), "video_start"))
    }
  },
  42560: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(25),
      aU = FU(2371);

    function gU(UU) {
      var uU, FU;
      const gU = (0, aU.j)(null !== (uU = null === (FU = aU.s.toggleFreeCam) || void 0 === FU ? void 0 : FU[0]) && void 0 !== uU ? uU : null);
      tU.h.ao("showBottomMessage", {
        message: `Free Camera ${UU?"Enabled":"Disabled"}${gU?` - Press ${gU} to toggle`:""}`,
        timeoutLength: 2e3,
        type: "Warning"
      })
    }
  },
  42378: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => AU,
      e: () => NU,
      g: () => dU,
      h: () => oU
    });
    var tU = FU(2400),
      aU = FU(25),
      gU = FU(1667),
      pU = FU(1512);
    const nU = new Map;

    function NU(UU, uU) {
      aU.h.ao("newUiRequest", {
        id: UU,
        clientParameters: uU
      }, !0)
    }

    function dU(UU) {
      aU.h.ao("removeUiRequest", UU, !0);
      const uU = nU.get(UU);
      uU && (uU.tearDownNotification(), nU.delete(UU))
    }

    function AU() {
      aU.h.ao("clearUiRequests");
      for (const UU of nU.values()) UU.tearDownNotification();
      nU.clear()
    }

    function oU(UU, uU, FU, aU) {
      const NU = "string" === typeof uU ? {
          translationKey: uU
        } : uU,
        dU = gU.NotificationProvider.showPromptPopup({
          title: NU.translationKey,
          textOpts: {
            title: (0, pU.j)(NU.params, tU.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: FU,
          unlockPointerKey: "uiRequestPopup"
        });
      nU.set(UU, dU), dU.getResult().then((uU => {
        nU.delete(UU), "notificationTornDown" !== uU && aU(uU)
      }))
    }
  },
  43210: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => oU,
      e: () => WU
    });
    var tU = FU(221),
      aU = FU(43216);
    const gU = 20;

    function pU(UU) {
      return UU.map(Math.floor).join(" ")
    }

    function nU(UU) {
      return null === UU.amount || 1 === UU.amount ? UU.name : `${UU.amount} ${UU.name}`
    }
    var NU = FU(43222),
      dU = FU(2430),
      AU = FU(1646);

    function oU(UU, uU) {
      if (!UU) return NU.c;
      const FU = UU.playerFeet();
      if (!FU) return "The player isn't in the world yet, so no blocks can be seen.";
      const gU = tU.e.Eo,
        pU = (0, aU.i)(null !== uU && void 0 !== uU ? uU : FU, gU),
        nU = UU.chunkBlocks(pU);
      return nU ? (0, aU.d)(pU, gU, ((uU, FU, tU) => {
        const aU = nU(uU, FU, tU);
        return 0 === aU ? null : UU.blockName(aU).split("|")[0]
      }), FU) : `The chunk from ${pU.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${FU.map(Math.floor).join(" ")}.`
    }

    function WU(UU) {
      var uU, FU, tU;
      if (!UU) return NU.g;
      const aU = UU.playerFeet();
      if (!aU) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: oU,
        heldSlot: WU
      } = UU.inventory();
      return function(UU) {
        const uU = [];
        null !== UU.game && uU.push(`Game: ${UU.game}.`);
        const FU = null === UU.health ? "" : `, health ${Math.round(UU.health)}${null===UU.maxHealth?"":` of ${Math.round(UU.maxHealth)}`}`;
        uU.push(`The player (the creator) stands at ${pU(UU.position)}${FU}, ${UU.creative?"in":"not in"} creative mode.`);
        const tU = UU.slots[UU.heldSlot];
        uU.push(tU ? `Holding (slot ${UU.heldSlot}): ${nU(tU)}.` : `Holding nothing (slot ${UU.heldSlot} is empty).`);
        const aU = UU.slots.flatMap(((UU, uU) => UU ? [`slot ${uU}: ${nU(UU)}`] : []));
        uU.push(aU.length > 0 ? `Inventory: ${aU.join(", ")}.` : "Inventory: empty.");
        const NU = uU => Math.hypot(uU.position[0] - UU.position[0], uU.position[1] - UU.position[1], uU.position[2] - UU.position[2]),
          dU = [...UU.nearby].sort(((UU, uU) => NU(UU) - NU(uU)));
        if (0 === dU.length) uU.push("No other players or mobs are near enough to see.");
        else {
          uU.push("Near them, nearest first:");
          for (const UU of dU.slice(0, gU)) {
            const FU = "player" === UU.kind ? `player "${UU.name||"?"}"` : UU.name && UU.name !== UU.kind ? `${UU.kind} "${UU.name}"` : UU.kind,
              tU = Math.round(NU(UU));
            uU.push(`- ${FU} at ${pU(UU.position)}, ${tU} block${1===tU?"":"s"} away`)
          }
          dU.length > gU && uU.push(`- and ${dU.length-gU} more further away`)
        }
        return UU.droppedItems > 0 && uU.push(`${UU.droppedItems} dropped item${1===UU.droppedItems?" is":"s are"} on the ground nearby.`), uU.join("\n")
      }({
        game: null !== (uU = (0, AU.c)().gameNameWithVariation) && void 0 !== uU ? uU : null,
        position: aU,
        health: null !== (FU = dU.d.get("_health")) && void 0 !== FU ? FU : null,
        maxHealth: null !== (tU = dU.d.get("_totalMaxHealth")) && void 0 !== tU ? tU : null,
        creative: !0 === dU.d.get("creative"),
        heldSlot: WU,
        slots: oU,
        nearby: UU.nearby(),
        droppedItems: UU.droppedItems()
      })
    }
  },
  44540: (UU, uU, FU) => {
    FU.d(uU, {
      A: () => IU,
      E: () => JU,
      H: () => rU,
      L: () => zU,
      P: () => lU,
      S: () => fU,
      T: () => ZU,
      c: () => OU,
      f: () => BU,
      h: () => yU,
      l: () => TU,
      n: () => cU,
      p: () => EU,
      r: () => kU,
      u: () => SU,
      w: () => QU,
      x: () => jU,
      y: () => wU
    });
    var tU = FU(1727),
      aU = FU(25),
      gU = FU(1565),
      pU = FU(3850),
      nU = FU(6451),
      NU = FU(6420),
      dU = FU(5455);
    let AU, oU = !1,
      WU = !1,
      KU = !1,
      xU = !1;
    const LU = 1300,
      eU = 3e3;
    let bU = 0,
      qU = !1,
      CU = !1,
      vU = 0;
    const iU = 2;
    let sU = !1,
      GU = !1;
    const PU = new Set,
      hU = new Set;

    function EU() {
      return oU
    }

    function yU() {
      return CU
    }

    function cU() {
      return GU
    }

    function zU() {
      return (0, gU.C)() && !GU
    }

    function JU(UU) {
      let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (UU !== GU) {
        GU = UU;
        for (const UU of [...hU]) UU(GU);
        uU && fU()
      }
    }

    function SU(UU) {
      return hU.add(UU), () => {
        hU.delete(UU)
      }
    }

    function ZU() {
      (0, nU.h)(pU.D.Menu, (0, gU.C)() ? 0 : pU.D.Menu)
    }

    function jU() {
      CU = !1, vU = 0, ZU(), fU()
    }

    function QU(UU) {
      return PU.add(UU), () => {
        PU.delete(UU)
      }
    }

    function rU(UU) {
      WU = !1, UU !== oU && (oU = UU, xU = !1, clearTimeout(AU), KU = !oU && sU, oU ? (qU = !1, CU = !1, vU = 0) : zU() && !sU && (CU = !0), sU = !1, oU && !zU() && mU(), YU(), KU && fU())
    }

    function IU(UU) {
      UU !== qU && (qU = UU, UU || fU())
    }

    function kU() {
      WU = !1, xU || !0 !== (0, dU.i)() || (xU = !0, clearTimeout(AU), AU = setTimeout(MU, LU))
    }

    function BU() {
      return (!WU || performance.now() - bU > eU) && (WU = (0, NU.G)().lockPointer(), bU = performance.now()), WU
    }

    function MU() {
      XU() && RU() && BU()
    }

    function XU() {
      return zU() && !oU && !qU && !(0, tU.m)()
    }

    function RU() {
      return KU && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, dU.d)()
    }

    function fU() {
      zU() ? XU() && !CU && RU() && BU() : oU && !sU && mU()
    }

    function lU() {
      CU ? (0, dU.e)() ? HU() : vU = iU : fU()
    }

    function OU() {
      vU > 0 && 0 === --vU && HU()
    }

    function TU() {
      vU = 0
    }

    function HU() {
      XU() && !0 === (0, dU.i)() && BU()
    }

    function mU() {
      sU = !0, (0, NU.G)().unlockPointer()
    }

    function wU() {
      WU = !1, KU = !1, xU = !1, clearTimeout(AU), qU = !1, CU = !1, vU = 0, sU = !1;
      const UU = oU;
      oU = !1, UU && YU()
    }

    function YU() {
      for (const UU of [...PU]) UU(oU);
      aU.h.ao("pointerLockUpdate", oU)
    }
  },
  44517: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => WU,
      f: () => nU,
      j: () => oU,
      k: () => dU,
      l: () => pU,
      p: () => AU,
      r: () => NU
    });
    let tU = null,
      aU = null,
      gU = null;

    function pU(UU) {
      tU = UU
    }

    function nU() {
      return tU
    }

    function NU(UU) {
      aU = UU
    }

    function dU() {
      return aU
    }

    function AU(UU) {
      gU = UU
    }

    function oU() {
      return gU
    }

    function WU() {
      var UU, uU;
      return !0 === (null === (UU = aU) || void 0 === UU || null === (uU = UU.currentViewer) || void 0 === uU ? void 0 : uU.inPlayback)
    }
  },
  44653: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      attachPlayGameSources: () => Ht,
      playGameSources: () => Tt
    });
    var tU = FU(2400),
      aU = FU(44517),
      gU = FU(6420),
      pU = FU(39375),
      nU = FU(44637),
      NU = FU(43191),
      dU = FU(25),
      AU = FU(6434),
      oU = FU(6432),
      WU = FU(44420),
      KU = FU(44451),
      xU = FU(44658),
      LU = FU(44438);
    (0, LU.m)(AU.nc.Chat, (UU => {
      if (UU.payloadKind !== oU.mc.Msgpack) return;
      const uU = function(UU) {
        if (null === UU || "object" !== typeof UU || !("content" in UU)) return null;
        const {
          chatMsgId: uU,
          worldCodeLineId: FU,
          content: tU,
          chatterEId: aU,
          chatterObjectsToReplay: gU
        } = UU;
        return {
          serverChatMsgId: null !== uU && void 0 !== uU ? uU : void 0,
          worldCodeLineId: null !== FU && void 0 !== FU ? FU : void 0,
          content: tU,
          chatterEId: void 0 === aU || null === aU ? void 0 : String(aU),
          chatterObjectsToReplay: gU
        }
      }((0, WU.d)(UU.payload));
      null !== uU && dU.h.ao("chat", uU, !0)
    })), (0, LU.m)(AU.nc.ChatRemoved, (UU => {
      if (UU.payloadKind === oU.mc.Msgpack) {
        const {
          chatMsgId: uU
        } = (0, WU.d)(UU.payload);
        dU.h.ao("chatRemoved", uU, !0)
      }
    }));
    const eU = {
        chatReceived: (0, NU.j)((function(UU) {
          var uU, FU, tU;
          return {
            id: UU,
            name: null !== (uU = xU.g.getName(UU)) && void 0 !== uU ? uU : null,
            local: (0, KU.g)() === UU,
            profileEffect: null !== (FU = null === (tU = (0, xU.j)(UU)) || void 0 === tU ? void 0 : tU.profileEffect) && void 0 !== FU ? FU : null
          }
        })),
        chatRemoved: NU.n
      },
      bU = {
        sendChatMessage(UU) {
          var uU, FU;
          let {
            QN: tU,
            channelName: aU
          } = UU;
          return null !== (uU = null === (FU = (0, pU.l)()) || void 0 === FU ? void 0 : FU.clientApi.sendChat(tU, aU)) && void 0 !== uU && uU
        }
      };
    var qU = FU(221),
      CU = FU(2430),
      vU = FU(44372),
      iU = FU(43184);
    const sU = [0, 0, 0],
      GU = {
        codeBlockClickable(UU) {
          var uU;
          const FU = (0, pU.l)();
          if (null === FU || void 0 === FU || !FU.isSessionLive) return !1;
          const tU = FU.api;
          if (0 !== (vU.x.playerFlags(tU.apiView, 0) & vU.Md.Crouching)) return !1;
          const aU = tU.queries.directorEntity(tU.localId) >= vU.wb.BYTES ? tU.memoryData(tU.scratch(), vU.wb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === aU) return !1;
          for (let gU = 0; gU < 3; gU++) sU[gU] = vU.wb.feet(aU, 0, gU);
          return sU[1] += vU.wb.eyeHeight(aU, 0), (0, iU.e)(sU, UU, null !== (uU = CU.d.get("blockReach")) && void 0 !== uU ? uU : qU.e.cb)
        }
      },
      PU = {
        clickCodeBlock(UU) {
          var uU;
          null === (uU = (0, pU.l)()) || void 0 === uU || uU.clickCodeBlock(UU)
        }
      };
    var hU = FU(44389),
      EU = FU(44664),
      yU = FU(1299),
      cU = FU(42403),
      zU = FU(6415),
      JU = FU(44406),
      SU = FU(44383),
      ZU = FU(44411);

    function jU(UU) {
      if (null === UU) return null;
      const uU = [];
      for (const FU of UU) {
        const UU = Object.keys(FU)[0];
        if ("ua" === UU) {
          const {
            str: UU,
            style: tU,
            clickableUrl: aU
          } = FU.ua, gU = Object.keys(UU)[0], pU = UU[gU];
          "string" !== gU && "styledEntityName" !== gU && "styledTranslatedText" !== gU || uU.push({
            str: pU,
            style: tU,
            clickableUrl: aU
          })
        } else uU.push(FU[UU])
      }
      return uU
    }
    const QU = {
      screenPos(UU) {
        var uU, FU;
        return null !== (uU = null === (FU = (0, pU.l)()) || void 0 === FU ? void 0 : FU.renderFrame.projectWorldPosToScreenPos(UU)) && void 0 !== uU ? uU : {
          x: 0,
          y: 0
        }
      }
    };
    let rU = !1;

    function IU() {
      rU || (rU = !0, (0, LU.m)(AU.nc.ProgressBarUpdate, (UU => {
        const uU = (0, ZU.j)(UU);
        (0, ZU.d)(uU) && dU.h.ao("progressBarUpdate", uU, !0)
      })), (0, LU.m)(JU.t, (UU => {
        const uU = (0, ZU.f)(JU.t, UU);
        uU && dU.h.ao("middleScreenBarInitiate", {
          duration: uU.Et,
          yt: uU.yt,
          horizBarRemOffset: uU.ct
        }, !0)
      })), (0, LU.m)(AU.nc.RemoveMiddleScreenBar, (() => {
        dU.h.ao("middleScreenBarRemove")
      })), (0, LU.m)(JU.T, (UU => {
        const uU = (0, ZU.f)(JU.T, UU);
        if (uU) {
          var FU;
          const UU = uU.uu ? null === (FU = (0, pU.l)()) || void 0 === FU ? void 0 : FU.renderFrame.projectDirectionToScreenPos(uU.uu) : void 0;
          dU.h.ao("sendHitmarker", {
            Hu: uU.Hu,
            screenPos: UU
          }, !0)
        }
      })), (0, LU.m)(JU.Y, (UU => {
        const uU = (0, ZU.f)(JU.Y, UU);
        if (uU) {
          const {
            id: UU,
            position: FU,
            style: tU,
            Vg: aU,
            Up: gU
          } = uU;
          dU.h.ao("setDirectionArrow", {
            id: UU,
            position: FU,
            style: tU,
            text: jU(aU),
            Up: gU
          }, !0)
        }
      })), (0, LU.m)(JU.g, (UU => {
        const uU = (0, ZU.f)(JU.g, UU);
        uU && dU.h.ao("clearDirectionArrow", {
          id: uU.id
        }, !0)
      })), (0, LU.m)(JU.m, (UU => {
        const uU = (0, ZU.f)(JU.m, UU);
        uU && dU.h.ao("flyingMiddleMessage", {
          content: jU(uU.ja),
          Qa: uU.Qa,
          ra: uU.ra
        }, !0)
      })), (0, LU.m)(AU.nc.WorldVariation, (UU => {
        const uU = (0, ZU.j)(UU);
        if ("string" === typeof uU) {
          const UU = uU === yU.c ? null : {
            message: `Currently loaded as variation: ${uU}`,
            type: "Warning"
          };
          dU.h.ao("showPermanentBottomMessage", UU, !0)
        }
      })), (0, LU.m)(JU.B, (UU => {
        const uU = (0, ZU.f)(JU.B, UU);
        uU && function(UU, uU) {
          const {
            type: FU,
            params: tU
          } = (0, cU.f)(uU), aU = {
            ...tU
          };
          for (const gU of cU.e) aU[gU] && (aU[gU] = jU(aU[gU]));
          zU.b.queueQTE(UU, FU, aU).getResult().then((uU => {
            var FU;
            "boolean" === typeof uU && (null === (FU = (0, pU.l)()) || void 0 === FU || FU.send(SU.e.QteResponse, {
              qteId: UU,
              qteResponse: uU
            }))
          }))
        }(uU.id, uU.Ot)
      })), (0, LU.m)(JU.P, (UU => {
        const uU = (0, ZU.f)(JU.P, UU);
        "number" === typeof uU && zU.b.cancelQTE(uU)
      })), (0, LU.h)((() => {
        zU.b.reset()
      })), (0, LU.l)((() => {
        zU.b.reset()
      })), (0, LU.m)(AU.nc.EditItemCraftingRecipes, (UU => {
        const uU = (0, ZU.j)(UU);
        (0, ZU.d)(uU) && dU.h.ao("craftingRecipesEdited", {
          itemName: uU.craftingRecipeItemName,
          recipesForItem: uU.recipesForItem
        })
      })), (0, LU.m)(JU.M, (UU => {
        const uU = (0, ZU.f)(JU.M, UU);
        uU && dU.h.ao("craftingRecipesEdited", {
          itemName: uU.Au,
          recipesForItem: []
        })
      })))
    }
    var kU = FU(22);
    const BU = [{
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

    function MU(UU) {
      return vU.x.playerFlags(UU.api.apiView, 0)
    }
    const XU = {
        freeCamera: (0, KU.d)((UU => () => {
          const uU = UU.isSessionLive && 0 !== (MU(UU) & vU.Md.FreeCamMoves),
            FU = UU.freeCameraAllowed() && null === kU.d.get("scriptedCameraFacing");
          return BU[(FU ? 2 : 0) + (uU ? 1 : 0)]
        }), BU[0], (UU => (0, gU.v)(UU)))
      },
      RU = {
        setFreeCameraMovesFly: UU => {
          var uU;
          null === (uU = (0, pU.l)()) || void 0 === uU || uU.setFreeCameraMovesFly(UU)
        }
      },
      fU = {
        freeCameraPos: () => {
          const UU = (0, pU.l)();
          return null !== UU && void 0 !== UU && UU.isSessionLive && UU.renderFrame.hasView && 0 !== (MU(UU) & vU.Md.FreeCam) ? UU.renderFrame.cameraPosition : null
        }
      };
    var lU = FU(42560);
    let OU = !1,
      TU = !1;

    function HU() {
      const UU = (0, pU.l)();
      if (null === UU || void 0 === UU || !UU.isSessionLive) return void(OU = !1);
      const uU = 0 !== (vU.x.playerFlags(UU.api.apiView, 0) & vU.Md.FreeCam);
      uU !== OU && (OU = uU, (0, lU.e)(uU))
    }
    var mU = FU(384),
      wU = FU(40334),
      YU = FU(2441);
    var VU = FU(41699),
      DU = FU(44668),
      Uu = FU(44446);
    const uu = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let Fu = "off";

    function tu(UU) {
      var uU;
      return null === UU ? null : {
        label: null !== (uU = (0, DU.c)(UU, "interactionPrompt")) && void 0 !== uU ? uU : null
      }
    }
    const au = new Map([
      [vU.xc.Open, {
        label: NU.f.open
      }],
      [vU.xc.Close, {
        label: NU.f.close
      }],
      [vU.xc.Milk, {
        label: NU.f.milk
      }],
      [vU.xc.Shear, {
        label: NU.f.shear
      }],
      [vU.xc.Tame, {
        label: NU.f.tame
      }],
      [vU.xc.Feed, {
        label: NU.f.feed
      }],
      [vU.xc.Ride, {
        label: NU.f.ride
      }]
    ]);
    class gu {
      constructor() {
        this.target = uu, this.iA = vU.cd, this.optionName = null, this.pickaxe = new NU.e
      }
      read(UU) {
        var uU;
        const FU = vU.x.targetBlockId(UU.api.apiView, 0);
        FU !== this.iA && (this.iA = FU, this.optionName = FU === vU.cd ? null : `${UU.tables.getMetaInfo(FU).rootName}CrosshairText`);
        const tU = null === this.optionName ? null : null !== (uU = UU.tables.getClientOption(this.optionName)) && void 0 !== uU ? uU : null;
        this.pickaxe.update(function(UU, uU) {
          var FU, tU, aU;
          if (0 === (vU.x.playerFlags(UU.api.apiView, 0) & vU.Md.Breaking) || uU === vU.cd || 0 === uU) return null;
          const {
            tables: gU
          } = UU;
          if (!0 === gU.getClientOption("creative")) return null;
          const pU = gU.nameOfId(uU),
            nU = null === (FU = UU.items.ld()) || void 0 === FU ? void 0 : FU.name,
            NU = null !== (tU = gU.getItemStat(pU, "harvestLevel")) && void 0 !== tU ? tU : 0;
          return (0, mU.Lc)({
            blockHarvestType: gU.getDefaultItemStat(pU, "harvestType"),
            blockHarvestLevel: gU.getDefaultItemStat(pU, "harvestLevel"),
            harvestLevel: NU,
            heldToolType: void 0 === nU ? void 0 : gU.getDefaultItemStat(nU, "harvests"),
            heldToolLevel: void 0 === nU ? void 0 : gU.getDefaultItemStat(nU, "level")
          }) && null !== (aU = wU.q[NU]) && void 0 !== aU ? aU : null
        }(UU, FU)), UU.watchPromptPick(Fu);
        const aU = "touch" === Fu ? function(UU) {
          var uU;
          const FU = UU.interactLabel;
          return FU === vU.xc.Entity ? tu(UU.promptEntity) : FU === vU.xc.TameWith ? {
            label: (0, NU.w)(UU.tables.nameOfId(UU.interactIcon))
          } : null !== (uU = au.get(FU)) && void 0 !== uU ? uU : null
        }(UU) : tu(UU.promptEntity);
        return this.target = (0, YU.o)(this.target, {
          interactPrompt: aU,
          blockText: tU,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let pu = null;
    const nu = {
        current: () => {
          var UU, uU;
          return null !== (UU = null === (uU = pu) || void 0 === uU ? void 0 : uU.target) && void 0 !== UU ? UU : uu
        },
        watch: UU => {
          const uU = new gu;
          pu = uU;
          const FU = (0, KU.k)((FU => {
            let tU = uU.read(FU);
            UU(tU);
            const aU = (0, gU.x)((() => {
              const aU = uU.read(FU);
              aU !== tU && (tU = aU, UU(aU))
            }));
            return () => {
              aU(), FU.watchPromptPick("off")
            }
          }));
          return () => {
            FU(), pu === uU && (pu = null)
          }
        }
      },
      Nu = new VU.h(VU.e);
    const du = {
        health: NU.s,
        aura: NU.g,
        hotbar: Uu.d.states.hotbar,
        heldItemAim: Uu.d.states.heldItemAim,
        crouching: (0, KU.d)((UU => function(UU) {
          const uU = () => 0 !== (vU.x.playerFlags(UU.apiView, 0) & vU.Md.Crouching);
          return {
            current: uU,
            watch(UU) {
              let FU = uU();
              return (0, gU.v)((() => {
                const tU = uU();
                tU !== FU && (FU = tU, UU(tU))
              }))
            }
          }
        }(UU.api).current), !1, (UU => (0, gU.v)(UU))),
        flight: (0, KU.d)((UU => () => function(UU) {
          const uU = vU.x.playerFlags(UU.apiView, 0);
          return (0, NU.p)(0 !== (uU & vU.Md.CanFly), 0 !== (uU & vU.Md.Flying))
        }(UU.api)), (0, NU.p)(!1, !1), (UU => (0, gU.v)(UU))),
        gliderBoostFuel: (0, KU.d)((UU => () => vU.x.gliderBoostFuel(UU.api.apiView, 0)), 0, (UU => (0, gU.v)(UU))),
        crosshairTarget: nu
      },
      Au = {
        hotbarSlotRequested: Uu.d.events.hotbarSlotRequested,
        hotbarScrolled: Uu.d.events.hotbarScrolled,
        numberKeyPressed: Uu.d.events.numberKeyPressed,
        shotDamageToShow: (0, NU.t)((UU => !0 === (0, DU.c)(UU, "showDamageAmounts")))
      },
      ou = {
        selectHotbarSlot: Uu.d.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: UU => {
          Fu = UU
        }
      },
      Wu = {
        momentumFrac: function() {
          var UU, uU, FU;
          const tU = (0, pU.l)(),
            aU = null === tU || void 0 === tU || null === (UU = tU.items.ld()) || void 0 === UU || null === (uU = UU.attributes) || void 0 === uU || null === (FU = uU.customAttributes) || void 0 === FU ? void 0 : FU.enchantments;
          if (null === tU || null === aU || void 0 === aU || !aU.Momentum) return Nu.reset(), 0;
          const gU = tU.api.apiView,
            nU = 0 !== (vU.x.playerFlags(gU, 0) & vU.Md.Breaking);
          return Nu.read(performance.now(), nU, vU.x.momentumFrac(gU, 0))
        }
      };
    var Ku = FU(44379);
    const xu = {
      lobbyManage(UU) {
        var uU;
        null === (uU = (0, pU.l)()) || void 0 === uU || uU.send(SU.e.LobbyManage, UU)
      }
    };
    var Lu = FU(1487),
      eu = FU(39814),
      bu = FU(10802),
      qu = FU(1999),
      Cu = FU(3850),
      vu = FU(6443);
    let iu = !1;

    function su(UU) {
      iu = UU
    }

    function Gu() {
      "inGame" !== kU.d.get("gameState") || (0, qu.p)() || dU.h.ao("ctrlCrouchWithoutFullscreen")
    }
    let Pu = !1;
    const hu = {
        OpenEmoteWheel: () => {
          su(!0), Pu = !0, queueMicrotask((() => {
            Pu && (Pu = !1, dU.h.ao("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          dU.h.ao("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, eu.b)() || dU.h.ao("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, eu.b)() || dU.h.ao("XKeyPressed")
        },
        CtrlCrouch: Gu,
        "primary-fire": () => {
          dU.h.ao("mouseState", {
            rd: Lu.d.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          dU.h.ao("mouseState", {
            rd: Lu.d.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          dU.h.ao("mouseState", {
            rd: Lu.d.TouchDownLong,
            isDown: !0
          })
        }
      },
      Eu = {
        OpenEmoteWheel: () => {
          su(!1), Pu ? (Pu = !1, (0, bu.b)() || dU.h.ao("requestEmoteWheelHoldOpen")) : dU.h.ao("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: Gu,
        "primary-fire": () => {
          dU.h.ao("mouseState", {
            rd: Lu.d.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          dU.h.ao("mouseState", {
            rd: Lu.d.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          dU.h.ao("mouseState", {
            rd: Lu.d.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let yu = !1;

    function cu() {
      yu || (yu = !0, (0, vu.j)((UU => {
        if ((0, aU.d)()) return;
        const uU = (0, vu.f)(UU) ? "primary-fire" : UU.action;
        var FU;
        if (UU.down) {
          if (0 === (UU.flags & Cu.c.Synthetic)) {
            var tU;
            null === (tU = hu[uU]) || void 0 === tU || tU.call(hu)
          }
        } else null === (FU = Eu[uU]) || void 0 === FU || FU.call(Eu)
      })))
    }
    var zu = FU(371),
      Ju = FU(101),
      Su = FU(34),
      Zu = FU(44540),
      ju = FU(1646),
      Qu = FU(3875);
    let ru = !1;
    const Iu = {
      sendCodeCollab(UU) {
        var uU;
        null === (uU = (0, pU.l)()) || void 0 === uU || uU.send(SU.e.CodeCollab, (0, SU.w)(UU), (0, Qu.f)(UU))
      }
    };
    var ku = FU(42462),
      Bu = FU(10712);
    let Mu = null,
      Xu = !1,
      Ru = null;

    function fu() {
      return "inGame" === kU.d.get("gameState") && !(0, eu.b)()
    }
    const lu = {
        OpenInventory: UU => {
          (0, qu.K)(UU, "inventory", (0, Ku.l)())
        },
        OpenShop: UU => {
          Mu && fu() && (0, qu.J)(UU, zu.q.SHOP, !Mu.shopIsEmpty(CU.d.get("shopInfo")))
        },
        OpenLobbyLeaderboard: UU => {
          var uU, FU;
          fu() && (0, qu.L)(UU, (0, ku.d)({
            lobbyLeaderboardInfo: CU.d.get("lobbyLeaderboardInfo"),
            lobbyManage: CU.d.get("lobbyManage")
          }), null !== (uU = null === (FU = Mu) || void 0 === FU ? void 0 : FU.getClientGameLeaderboardKey()) && void 0 !== uU ? uU : null)
        },
        OpenTasksAndLeaderboard: UU => {
          var uU;
          const FU = null === (uU = Mu) || void 0 === uU ? void 0 : uU.getClientGameMapKey();
          FU ? (0, qu.P)(UU, !0, FU) : (0, qu.K)(UU, "retentionFeatures", !(!CU.d.get("_tasks") && !CU.d.get("_availableLeaderboards")))
        },
        OpenInviteLink: UU => {
          (0, qu.K)(UU, "inviteLink", Ju.featureFlags.canUseInviteLinks)
        },
        OpenCodeEditor: UU => {
          fu() && function(UU) {
            const uU = (0, pU.l)(),
              FU = null !== uU && void 0 !== uU && uU.isSessionLive ? uU.api : null,
              tU = FU ? FU.mC(FU.localId) : null;
            (0, qu.P)(UU, null !== tU && (0, Qu.c)((0, ju.c)()), (() => {
              (0, Qu.i)(tU, "key")
            }))
          }(UU)
        },
        HideUi: () => {
          dU.h.ao("showUi", !1)
        }
      },
      Ou = {
        HideUi: () => {
          dU.h.ao("showUi", !0)
        }
      };

    function Tu() {
      Xu || (Xu = !0, FU.e(183).then((() => FU(67247))).then((UU => {
        Mu = UU
      }), (UU => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", UU)
      })), (0, Zu.w)((UU => {
        UU || !(0, Zu.h)() || (0, Ju.isMobile)() || !Su.g.getItem("disableFullscreen") || (0, qu.n)() || kU.d.set({
          openEverythingMenuName: zu.q.SETTINGS
        })
      })), (0, vu.j)((UU => {
        let {
          action: uU,
          down: FU,
          press: tU
        } = UU;
        var gU, pU;
        (0, aU.d)() || (FU ? null === (gU = lu[uU]) || void 0 === gU || gU.call(lu, function(UU) {
          var uU;
          if (0 === UU || (null === (uU = Ru) || void 0 === uU ? void 0 : uU.press) !== UU) {
            const uU = {
              press: UU,
              event: (0, Bu.c)("inputAction")
            };
            Ru = uU, queueMicrotask((() => {
              Ru === uU && (Ru = null)
            }))
          }
          return Ru.event
        }(tU)) : null === (pU = Ou[uU]) || void 0 === pU || pU.call(Ou))
      })))
    }
    var Hu = FU(42397),
      mu = FU(42386),
      wu = FU(42378);
    const Yu = {
      completeTask(UU) {
        var uU;
        null === (uU = (0, pU.l)()) || void 0 === uU || uU.send(SU.e.CompleteTask, (0, SU.y)(UU))
      },
      setServerCookie(UU) {
        var uU;
        let {
          key: FU,
          value: tU
        } = UU;
        null === (uU = (0, pU.l)()) || void 0 === uU || uU.send(SU.e.GeneralCookieSet, (0, SU.I)({
          hd: FU,
          Ed: tU
        }))
      },
      achievementRequest(UU) {
        var uU;
        null === (uU = (0, pU.l)()) || void 0 === uU || uU.send(SU.e.AchievementRequest, (0, SU.i)(JSON.stringify(UU)))
      },
      answerUiRequest(UU) {
        var uU;
        let {
          id: FU,
          Ud: tU
        } = UU;
        null === (uU = (0, pU.l)()) || void 0 === uU || uU.send(SU.e.UiRequestResp, (0, SU.eb)({
          rA: FU,
          IA: tU,
          kA: 5
        }))
      },
      chooseRewardedAd(UU) {
        var uU;
        let {
          id: FU,
          Ud: tU
        } = UU;
        null === (uU = (0, pU.l)()) || void 0 === uU || uU.send(SU.e.UiRequestResponded, (0, SU.ab)({
          id: FU,
          Ud: tU
        }))
      },
      requestLeaderboard(UU) {
        var uU;
        let {
          category: FU,
          timeframe: tU,
          seeTop: aU
        } = UU;
        null === (uU = (0, pU.l)()) || void 0 === uU || uU.send(SU.e.LeaderboardRequest, {
          category: FU,
          timeframe: tU,
          seeTop: aU
        })
      }
    };
    let Vu = !1;
    const Du = qU.e.hb / 2,
      UF = [Du, -Du, -Du, -Du, Du, Du, -Du, Du],
      uF = [0, 0, 0];

    function FF(UU, uU, FU) {
      for (let tU = 0; tU < UU.length; tU += 2)
        if (UU[tU] === uU && UU[tU + 1] === FU) return !0;
      return !1
    }
    const tF = {
      blocksStandingOn: function() {
        const UU = (0, pU.l)();
        if (null === UU) return [];
        const {
          api: uU,
          chunks: FU,
          tables: tU
        } = UU;
        if (!uU.readPosition(uU.localId, uF)) return [];
        const [aU, gU, nU] = uF, NU = Math.ceil(gU) - 1, dU = [], AU = [];
        for (let pU = 0; pU < UF.length; pU += 2) {
          const UU = aU + UF[pU],
            uU = nU + UF[pU + 1];
          if (Number.isInteger(UU) || Number.isInteger(uU)) continue;
          const gU = Math.floor(UU),
            oU = Math.floor(uU);
          if (FF(AU, gU, oU)) continue;
          const WU = FU.iA(gU, NU, oU);
          tU.isSolidBlockId(WU) && (AU.push(gU, oU), dU.push(tU.nameOfId(WU)))
        }
        return dU
      },
      dropAhead: function() {
        const UU = (0, pU.l)();
        return null !== UU && 0 !== (vU.x.playerFlags(UU.api.apiView, 0) & vU.Md.DropAhead)
      }
    };
    var aF = FU(40251),
      gF = FU(42438),
      pF = FU(36915),
      nF = FU(1667),
      NF = FU(44458);
    const dF = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      AF = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function oF() {
      const UU = new Set;
      return {
        add: uU => (UU.add(uU), () => {
          UU.delete(uU)
        }),
        fire() {
          for (const uU of UU) uU()
        }
      }
    }
    const WF = Object.freeze([]);

    function KF(UU, uU) {
      let FU, {
        rereads: tU,
        followLocalId: aU
      } = uU;
      const pU = () => (FU = (0, YU.o)(FU, UU()), FU);
      return {
        current: pU,
        watch(UU) {
          const uU = (0, xU.d)((uU => {
            tU(uU) && UU(pU())
          }));
          if (!aU) return uU;
          let FU = (0, KU.g)();
          const nU = (0, gU.x)((() => {
            const uU = (0, KU.g)();
            uU !== FU && (FU = uU, UU(pU()))
          }));
          return () => {
            uU(), nU()
          }
        }
      }
    }
    const xF = {
        players: KF((function() {
          const UU = xU.g.ids(),
            uU = {};
          for (const gU of UU) {
            var FU, tU, aU;
            uU[gU] = {
              name: null !== (FU = xU.g.getName(gU)) && void 0 !== FU ? FU : null,
              ranks: null !== (tU = xU.g.getSetting(gU, "ranks")) && void 0 !== tU ? tU : WF,
              cosmetics: null !== (aU = (0, xU.j)(gU)) && void 0 !== aU ? aU : null
            }
          }
          return {
            ids: UU,
            byId: uU,
            localId: (0, KU.g)()
          }
        }), {
          rereads: UU => "roster" !== UU.kind || UU.members || UU.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: KF((function() {
          const UU = {};
          for (const aU of xU.g.ids()) {
            var uU, FU, tU;
            UU[aU] = {
              colour: null !== (uU = xU.g.getSetting(aU, "colorInLobbyLeaderboard")) && void 0 !== uU ? uU : null,
              values: null !== (FU = xU.g.getSetting(aU, "lobbyLeaderboardValues")) && void 0 !== FU ? FU : null,
              tags: null !== (tU = xU.g.getSetting(aU, "lobbyLeaderboardTags")) && void 0 !== tU ? tU : null
            }
          }
          return UU
        }), {
          rereads: function(UU) {
            if ("roster" !== UU.kind) return "reset" === UU.kind;
            const {
              members: uU,
              settings: FU
            } = UU;
            return uU || FU.has("colorInLobbyLeaderboard") || FU.has("lobbyLeaderboardValues") || FU.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      LF = {
        cosmeticsUpdated: {
          watch: UU => (0, xU.d)((uU => {
            if ("cosmetics" !== uU.kind) return;
            const FU = (0, KU.g)();
            UU(uU.updates.map((UU => {
              let {
                PU: uU,
                hU: tU,
                EU: aU
              } = UU;
              return {
                local: uU === FU,
                hU: tU,
                EU: aU
              }
            })))
          }))
        }
      };
    var eF = FU(4753),
      bF = FU(2155),
      qF = FU(763),
      CF = FU(44585);
    let vF = !1,
      iF = null;
    const sF = {
      setShopOpen(UU) {
        var uU;
        null === (uU = (0, pU.l)()) || void 0 === uU || uU.send(SU.e.ShopMenuChanged, (0, SU.X)(UU))
      },
      buyShopItem(UU) {
        var uU;
        let {
          categoryKey: FU,
          itemKey: tU,
          userInput: aU
        } = UU;
        null === (uU = (0, pU.l)()) || void 0 === uU || uU.send(SU.e.ItemBought, {
          categoryKey: FU,
          itemKey: tU,
          shopVersion: CU.d.get("_shopVersion"),
          userInput: aU
        })
      }
    };
    let GF = !1;
    var PF = FU(6451);
    const hF = Cu.D.LookFrozen | Cu.D.ClicksSuppressed;

    function EF(UU, uU) {
      var FU;
      null !== (FU = (0, pU.l)()) && void 0 !== FU && FU.send(UU, uU) || console.warn(`[bloxd-wasm-client] message ${UU} not sent: no live game or the core's command ring is full`)
    }(0, LU.m)(JU._, (UU => {
      const uU = (0, ZU.f)(JU._, UU);
      void 0 !== uU && dU.h.ao("setDiscordReportKey", uU)
    }));
    const yF = {
      ignorePlayer(UU) {
        EF(SU.e.IgnoreUser, (0, SU.K)({
          hp: UU
        }))
      },
      reportPlayer(UU) {
        let {
          playerId: uU,
          chatMsgId: FU,
          contextChatMsgIds: tU,
          policy: aU,
          details: gU
        } = UU;
        EF(SU.e.UserReport, (0, SU.qb)({
          Md: uU,
          Xd: FU,
          policy: aU,
          kN: gU,
          Rd: tU
        }))
      },
      reportWorldCodeChat(UU) {
        let {
          chatMsgId: uU,
          policy: FU,
          details: tU
        } = UU;
        EF(SU.e.UserReport, (0, SU.qb)({
          Md: "",
          Xd: uU,
          policy: FU,
          kN: tU,
          Rd: []
        }))
      },
      requestDiscordReportKey(UU) {
        EF(SU.e.ReqDiscordReportKey, (0, SU.S)(UU))
      },
      reportLobbyOrGame(UU) {
        let {
          target: uU,
          policy: FU,
          details: tU
        } = UU;
        "customGame" === uU ? EF(SU.e.CustomGameReport, (0, SU.A)({
          policy: FU,
          kN: tU
        })) : EF(SU.e.LobbyReport, (0, SU.L)({
          policy: FU,
          kN: tU
        }))
      },
      updateMyCosmetic(UU) {
        EF(SU.e.UpdateMyCosmetic, (0, SU.mb)(UU))
      },
      holdEmoteWheel(UU) {
        !UU || iu ? (0, PF.h)(hF, UU ? hF : 0) : dU.h.ao("requestEmoteWheelHoldRelease")
      }
    };
    var cF = FU(44671),
      zF = FU(11314),
      JF = FU(43205);
    const SF = [0, 0, 0],
      ZF = [0, 0, 0],
      jF = [0, 0, 0],
      QF = {
        blockAtViewPoint(UU) {
          let {
            x: uU,
            y: FU
          } = UU;
          const tU = (0, pU.l)();
          if (null === tU || void 0 === tU || !tU.renderFrame.hasView) return null;
          const {
            renderFrame: aU,
            clientApi: gU,
            api: nU
          } = tU;
          let NU = 0;
          return (0, JF.f)(((UU, uU, FU) => (NU = gU.getBlockId(UU, uU, FU), 0 !== NU)), aU.cameraPosition, (0, JF.i)((UU => vU.x.viewProj(nU.apiView, 0, UU)), uU, FU, SF), JF.c, ZF, jF) ? {
            pos: [ZF[0], ZF[1], ZF[2]],
            normal: [jF[0], jF[1], jF[2]],
            name: (0, zF.h)(NU)
          } : null
        }
      },
      rF = {
        setBlockHighlight(UU) {
          var uU;
          null === (uU = (0, pU.l)()) || void 0 === uU || uU.setBlockHighlight(UU)
        }
      };
    var IF = FU(2408),
      kF = FU(39737),
      BF = FU(44574),
      MF = FU(44674),
      XF = FU(2547),
      RF = FU(281);
    const fF = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      lF = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * fF.fallbackRem,
        asked: new Set
      },
      OF = 2e3,
      TF = 4;
    let HF = [],
      mF = !1,
      wF = !1,
      YF = !1;
    const VF = new Set,
      DF = [];
    let Ut = 0,
      ut = null;

    function Ft() {
      return mF && (0, kF.l)()
    }

    function tt() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tU.gameBridge.latest("inventory");
      if (YF && !wF) {
        for (const FU of UU.player) {
          var uU;
          if (null !== FU) gt(null !== (uU = FU.icon) && void 0 !== uU ? uU : FU.name, fF)
        }
        for (const UU of [...vU.I, ...HF]) gt(UU, lF);
        nt()
      }
    }

    function gt(UU, uU) {
      uU.asked.has(UU) || VF.has(UU) || ("model" === tU.gameBridge.lookup("itemIcon", UU).kind ? (uU.asked.add(UU), DF.push({
        name: UU,
        slot: uU
      })) : VF.add(UU))
    }

    function pt(UU) {
      HF = UU, tt()
    }

    function nt() {
      !YF || wF || null !== ut || 0 === DF.length || Ut >= TF || (ut = (0, RF.e)((() => {
        ut = null;
        const UU = DF.shift();
        void 0 !== UU && YF && (Ut++, async function(UU, uU) {
          var FU, aU;
          if (await (0, kF.s)(), !YF) return void uU.asked.delete(UU);
          if (!(0, kF.l)()) return void(wF = !0);
          const gU = window.devicePixelRatio,
            pU = null !== (FU = null === (aU = document.querySelector(uU.icon)) || void 0 === aU ? void 0 : aU.getBoundingClientRect().width) && void 0 !== FU ? FU : 0,
            nU = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            NU = Math.round((pU > 0 ? pU : uU.fallbackRem * nU) * gU);
          try {
            await tU.gameBridge.query("blockIcon", {
              name: UU,
              size: NU,
              lineWidth: (0, XF.d)(gU)
            }) || uU.asked.delete(UU)
          } catch {
            uU.asked.delete(UU)
          }
        }(UU.name, UU.slot).finally((() => {
          Ut--, nt()
        })), nt())
      }), {
        timeoutMs: OF
      }))
    }
    var Nt = FU(6011),
      dt = FU(5982),
      At = FU(44679),
      ot = FU(5294),
      Wt = FU(5300);
    let Kt = null,
      xt = null;

    function Lt(UU) {
      const uU = UU.startsWith(Wt.m),
        [FU, tU = FU, aU = FU] = (uU ? UU.slice(Wt.m.length) : UU).split(Wt.l);
      return {
        top: FU,
        left: tU,
        right: aU,
        half: uU
      }
    }

    function et(UU) {
      const uU = null === Kt ? void 0 : (0, ot.c)(UU),
        FU = void 0 === uU ? 0 : Kt.codes[uU];
      return 0 === FU ? void 0 : Kt.pool[FU - 1]
    }
    var bt = FU(5285),
      qt = FU(5971),
      Ct = FU(6003),
      vt = FU(39209),
      it = FU(39233);
    const st = "item:";
    let Gt = null,
      Pt = null,
      ht = null,
      Et = null,
      yt = !1,
      ct = !1;

    function zt() {
      return ct || (ct = !0, (0, Ct.i)().then((UU => {
        UU && (0, IF.e)()
      }))), ht ??= Promise.all([(0, bt.g)(), (xt ??= FU.e(1).then((() => FU(67261))).then((UU => {
        let {
          BLOCK_FACE_RUNS: uU,
          BLOCK_FACES: FU,
          MAX_FACE_ITEM_ID: tU
        } = UU;
        Kt = {
          codes: (0, Wt.z)(uU, tU + 1),
          pool: FU.split(Wt.s).map(Lt)
        }
      }), (UU => {
        throw xt = null, UU
      })), xt), (0, it.e)(), FU.e(242).then((() => FU(36762)))]).then((UU => {
        let [, , uU, FU] = UU;
        uU.followBundledTextures(), Gt = uU, Pt = FU, (0, IF.e)()
      }), (UU => {
        ht = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", UU)
      })), ht
    }

    function Jt(UU) {
      var uU, FU;
      return null !== (uU = null === (FU = (0, vt.i)()) || void 0 === FU ? void 0 : FU.textureUrl(UU)) && void 0 !== uU ? uU : Gt.itemSpriteUrl(UU)
    }

    function St(UU) {
      var uU, FU;
      return null !== (uU = null === (FU = (0, vt.i)()) || void 0 === FU ? void 0 : FU.textureUrl(UU)) && void 0 !== uU ? uU : Gt.blockTextureUrl(UU)
    }

    function Zt(UU) {
      var uU;
      return null !== (uU = (0, bt.d)(UU)) && void 0 !== uU ? uU : UU
    }

    function jt(UU, uU) {
      var FU, tU, aU;
      return null !== (FU = null !== (tU = null !== (aU = St(UU)) && void 0 !== aU ? aU : null === uU || void 0 === uU ? void 0 : uU.rotated[UU]) && void 0 !== tU ? tU : null === uU || void 0 === uU ? void 0 : uU.animated[UU]) && void 0 !== FU ? FU : Gt.notFoundUrl()
    }

    function Qt(UU) {
      return void 0 !== (0, ot.c)(UU) ? UU : /^[1-9][0-9]*$/.test(UU) ? (0, ot.f)(Number(UU)) : void 0
    }

    function rt(UU) {
      var uU;
      if (UU.startsWith(st)) {
        var FU;
        const uU = (0, bt.d)(UU.slice(5));
        return null !== (FU = void 0 === uU ? null : Jt(uU)) && void 0 !== FU ? FU : Gt.notFoundUrl()
      }
      return null !== (uU = Gt.particleUrl(UU)) && void 0 !== uU ? uU : Gt.notFoundUrl()
    }

    function It(UU, uU) {
      return "StairsBlock" === UU ? UU : uU ? "SlabBlock" : "CubeBlock"
    }
    const kt = {
        async blockIcon(UU) {
          var uU;
          let {
            name: tU,
            size: aU,
            lineWidth: gU
          } = UU;
          await zt();
          const pU = null !== (uU = Qt(tU)) && void 0 !== uU ? uU : tU,
            nU = (0, Ct.c)(pU, aU, gU);
          if (null !== nU) return nU;
          const NU = et(pU),
            dU = (0, ot.c)(pU),
            AU = void 0 === dU || null === Pt ? void 0 : Pt.itemTypeNameOf(dU);
          if (null === Gt || void 0 === NU) return "";
          const oU = [NU.top, NU.left, NU.right].some((UU => null === St(UU))),
            WU = oU ? await (Et ??= FU.e(259).then((() => FU(36979))).then((UU => (yt && (yt = !1, (0, IF.e)()), {
              rotated: UU.rotatedBlockTextures,
              animated: UU.animatedBlockTextures
            })), (UU => (Et = null, yt = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", UU), null))), Et) : null;
          if (oU && null === WU) return "";
          const KU = {
              top: jt(NU.top, WU),
              left: jt(NU.left, WU),
              right: jt(NU.right, WU),
              itemType: It(AU, NU.half)
            },
            xU = (0, vt.e)(),
            LU = 0 === xU ? pU : `${pU}#${xU}`;
          return (await (0, qt.d)()).drawBlockIconUrl(LU, aU, gU, (() => KU))
        }
      },
      Bt = {
        itemIcon: function(UU) {
          var uU, FU, aU, gU;
          if (null === Gt) return zt(), tU.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(UU);
          if ((0, dt.h)(UU)) return {
            kind: "icon",
            url: null !== (FU = null !== (aU = null === (gU = (0, vt.i)()) || void 0 === gU ? void 0 : gU.textureUrl(UU)) && void 0 !== aU ? aU : Gt.ingameIconUrl(UU)) && void 0 !== FU ? FU : Gt.notFoundUrl()
          };
          if (UU.startsWith(dt.c)) return {
            kind: "icon",
            url: rt(UU.slice(dt.c.length))
          };
          if (0 === (0, ot.i)()) return (0, At.e)(), tU.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(UU);
          const pU = null !== (uU = Qt(UU)) && void 0 !== uU ? uU : UU,
            nU = (0, ot.c)(pU),
            NU = void 0 === nU ? void 0 : Pt.itemTypeNameOf(nU);
          if (void 0 !== et(pU)) return {
            kind: "drawnBlock"
          };
          const dU = function(UU) {
            var uU;
            return null !== (uU = Jt(Zt(UU))) && void 0 !== uU ? uU : Gt.notFoundUrl()
          }(pU);
          if ((0, Ct.f)(pU) && ! function(UU) {
              const uU = (0, vt.i)();
              return null !== uU && (null !== uU.textureUrl(Zt(UU)) || (0, Ct.b)(UU).some((UU => null !== uU.modelUrl(UU))))
            }(pU)) return {
            kind: "model",
            url: dU,
            drawn: (0, Ct.e)(pU)
          };
          if ("Gun" === NU) return {
            kind: "gun",
            url: dU
          };
          if (void 0 !== nU && "GrayscaleArmour" === Pt.itemTypeOf(nU) || Object.hasOwn(Nt.b, pU)) {
            var AU;
            const uU = null !== (AU = (0, Nt.e)(UU)) && void 0 !== AU ? AU : (0, Nt.e)(pU);
            if (uU) return {
              kind: "item",
              url: dU,
              tint: uU
            }
          }
          return {
            kind: "item",
            url: dU
          }
        },
        hasIcon: function(UU) {
          return void 0 !== Qt(UU) || (0, dt.h)(UU) || UU.startsWith(dt.c)
        },
        isItemName: function(UU) {
          return void 0 !== Qt(UU)
        }
      };

    function Mt() {
      (0, tU.installPageSources)({
        commands: {
          ...tU.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: BF.o,
          prewarmCreativeIcons: pt
        },
        queries: kt,
        lookups: {
          ...tU.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...Bt,
          WG: BF.g,
          drawCallStats: MF.j,
          iconsDrawAhead: Ft
        }
      }), (0, IF.e)(), zt(), (0, Ju.isWebKit)() || (0, kF.s)(), mF || (mF = !0, dU.h.subscribe("gameJoined", (() => {
        var UU;
        YF = !1, null === (UU = ut) || void 0 === UU || UU(), ut = null;
        for (const {
            name: uU,
            slot: FU
          }
          of DF.splice(0)) FU.asked.delete(uU)
      })), dU.h.subscribe("gamePlayable", (() => {
        YF = !0, tt()
      })), tU.gameBridge.subscribe("inventory", tt), tU.gameBridge.subscribe("itemIconsVersion", (() => {
        VF.clear(), tt()
      })))
    }
    var Xt = FU(708),
      Rt = FU(43210);

    function ft(UU) {
      if (null === UU || void 0 === UU || !UU.isCoreRunning) return null;
      const {
        api: uU,
        chunks: FU,
        items: tU,
        tables: aU
      } = UU;
      return {
        playerFeet() {
          const UU = uU.mC(uU.localId);
          return null !== UU && void 0 !== UU && UU.every(Number.isFinite) ? UU : null
        },
        chunkBlocks: UU => FU.isLoaded(UU[0], UU[1], UU[2]) ? (UU, uU, tU) => FU.iA(UU, uU, tU) : null,
        blockName: UU => aU.nameOfId(UU),
        inventory: () => ({
          slots: tU.playerItems().map((UU => UU ? {
            name: UU.name,
            amount: UU.amount
          } : null)),
          heldSlot: tU.selectedSlot
        }),
        nearby() {
          const FU = [];
          for (let aU = 0; aU < uU.idStr.length; aU++) {
            var tU;
            const gU = uU.idStr[aU],
              pU = uU.serverIds[aU],
              nU = uU.kinds[aU];
            if (null === gU || uU.isLocal(pU) || nU >>> vU.c !== vU.t.Lifeform) continue;
            const NU = uU.mC(pU),
              dU = Xt.n[nU & vU.g];
            NU && void 0 !== dU && FU.push({
              kind: "Player" === dU ? "player" : dU,
              name: null !== (tU = UU.clientApi.getEntityName(gU)) && void 0 !== tU ? tU : null,
              position: NU
            })
          }
          return FU
        },
        droppedItems() {
          let UU = 0;
          for (let FU = 0; FU < uU.idStr.length; FU++) null !== uU.idStr[FU] && uU.kinds[FU] >>> vU.c === vU.t.Item && UU++;
          return UU
        }
      }
    }
    const lt = {
        worldCodeAiChunk: UU => Promise.resolve((0, Rt.d)(ft((0, pU.l)()), UU)),
        worldCodeAiGameState: () => Promise.resolve((0, Rt.e)(ft((0, pU.l)())))
      },
      Ot = function(UU) {
        const uU = oF(),
          tU = oF(),
          aU = new Set,
          gU = new Set,
          pU = () => {
            var uU, FU;
            return null !== (uU = null === (FU = UU.runtime()) || void 0 === FU ? void 0 : FU.currentViewer) && void 0 !== uU ? uU : null
          };
        let nU = null,
          NU = null;
        const AU = (UU, uU) => ({
            current: UU,
            watch(FU) {
              let tU = UU();
              return uU.add((() => {
                const uU = UU();
                uU !== tU && (tU = uU, FU(uU))
              }))
            }
          }),
          WU = UU => ({
            watch: uU => (UU.add(uU), () => {
              UU.delete(uU)
            })
          }),
          KU = UU => {
            const uU = pU(),
              FU = null === uU || void 0 === uU ? void 0 : uU.view;
            uU && FU && uU.seek(Math.max(0, Math.min(FU.totalTicks - 1, FU.Bo + UU * oU.Ad)))
          },
          xU = {
            replay: AU((() => {
              var UU;
              const uU = pU(),
                FU = null !== (UU = null === uU || void 0 === uU ? void 0 : uU.view) && void 0 !== UU ? UU : null;
              return null === uU || null === FU || FU.state === oU.md.None ? (nU = null, null) : (nU = (0, YU.o)(nU, {
                id: uU.id,
                Bo: FU.Bo,
                totalTicks: FU.totalTicks,
                pb: oU.Ad,
                playing: FU.state === oU.md.Playing,
                speed: FU.speed,
                cameraMode: FU.cameraMode,
                freecam: "freecam" === FU.cameraMode
              }), nU)
            }), uU),
            replayEdits: AU((() => {
              var UU;
              const uU = pU(),
                FU = null !== (UU = null === uU || void 0 === uU ? void 0 : uU.view) && void 0 !== UU ? UU : null;
              return null === uU || null === FU || FU.state === oU.md.None ? (NU = null, null) : (NU = (0, YU.o)(NU, {
                cameraKeyframes: [...uU.keyframes],
                playbackMark: FU.mark,
                fileName: uU.fileName,
                unsavedChanges: uU.unsavedChanges,
                suggestSaveAs: uU.suggestSaveAs
              }), NU)
            }), uU),
            replayRecorder: AU((() => {
              var uU, FU;
              return null !== (uU = null === (FU = UU.runtime()) || void 0 === FU ? void 0 : FU.recorder.current) && void 0 !== uU ? uU : NF.e.states.replayRecorder.current()
            }), tU),
            replayVideoExporting: {
              current: gF.b,
              watch: UU => (0, dU.j)("replayViewer|videoExportChanged", (() => {
                UU((0, gF.b)())
              }))
            }
          },
          LU = {
            replayUiActionRequested: WU(gU),
            replayViewerRequested: WU(aU)
          },
          eU = UU => {
            for (const uU of aU) uU(UU)
          },
          bU = () => {
            var tU;
            !0 === (null === (tU = pU()) || void 0 === tU ? void 0 : tU.isOpen) && Promise.all([FU.e(123), FU.e(86)]).then((() => FU(67250))).then((FU => {
              let {
                startWasmReplayVideoExport: tU
              } = FU;
              return tU({
                viewer: pU,
                canvas: () => {
                  var uU, FU;
                  return null !== (uU = null === (FU = UU.canvas) || void 0 === FU ? void 0 : FU.call(UU)) && void 0 !== uU ? uU : null
                },
                watchViewer: uU.add,
                requestViewer: eU
              })
            }), (UU => {
              console.error("Couldn't load the video export", UU), nF.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((UU => {
              console.error("The video export failed", UU)
            }))
          },
          qU = {
            replayAction(UU) {
              if ((0, gF.b)()) return;
              const uU = pU();
              switch (UU) {
                case "replaySkipBack":
                  KU(-1);
                  break;
                case "replaySkipForward":
                  KU(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== uU && void 0 !== uU && uU.view && uU.setSpeed((0, aF.g)(uU.view.speed, "replaySpeedUp" === UU ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === uU || void 0 === uU || uU.addKeyframe()
              }
            },
            setReplayPlaying(UU) {
              var uU, FU;
              (0, gF.b)() || (UU ? null === (uU = pU()) || void 0 === uU || uU.play() : null === (FU = pU()) || void 0 === FU || FU.pause())
            },
            seekReplay(UU) {
              var uU;
              let {
                Bo: FU,
                ignorePlaybackMark: tU
              } = UU;
              null === (uU = pU()) || void 0 === uU || uU.seek(FU, null !== tU && void 0 !== tU && tU)
            },
            setReplayCameraMode(UU) {
              var uU;
              null === (uU = pU()) || void 0 === uU || uU.setCameraMode(UU)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(UU) {
              var uU;
              null === (uU = pU()) || void 0 === uU || uU.setKeyframe(UU)
            },
            moveReplayCameraKeyframe(UU) {
              var uU;
              let {
                from: FU,
                to: tU
              } = UU;
              null === (uU = pU()) || void 0 === uU || uU.moveKeyframe(FU, tU)
            },
            deleteReplayCameraKeyframes(UU) {
              var uU;
              let {
                start: FU,
                end: tU
              } = UU;
              null === (uU = pU()) || void 0 === uU || uU.deleteKeyframes(FU, tU)
            },
            setReplayPlaybackMark(UU) {
              var uU;
              null === (uU = pU()) || void 0 === uU || uU.setMark(UU)
            },
            cropReplay(UU) {
              var uU, FU;
              let {
                start: tU,
                end: aU
              } = UU;
              return !(0, gF.b)() && (null !== (uU = null === (FU = pU()) || void 0 === FU ? void 0 : FU.crop(tU, aU)) && void 0 !== uU && uU)
            },
            holdReplayForShaderPackFailure(UU) {
              const uU = pU();
              uU && (uU.holdForShaderPackFailure(), function(UU) {
                Promise.resolve().then((() => FU(4578))).then((uU => {
                  let {
                    shaderPackPage: FU
                  } = uU;
                  FU.block(UU)
                })).catch((UU => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", UU)
                }))
              }(UU))
            },
            exportReplayVideo() {
              bU()
            },
            toggleRecording() {
              var uU;
              null === (uU = UU.runtime()) || void 0 === uU || uU.recorder.toggleRecording()
            },
            saveClip() {
              var uU;
              null === (uU = UU.runtime()) || void 0 === uU || uU.recorder.saveClip()
            },
            setRecorderPrefs(uU) {
              var FU;
              let {
                clipping: tU,
                clipSeconds: aU
              } = uU;
              null === (FU = UU.runtime()) || void 0 === FU || FU.recorder.setPrefs(tU, aU)
            },
            setReplayViewerOpen(uU) {
              var FU;
              (0, eu.e)(uU) && (null === (FU = UU.runtime()) || void 0 === FU || FU.recorder.viewerShown(uU))
            },
            recordFlyingMiddleText(uU) {
              var FU;
              let {
                content: tU,
                Qa: aU,
                angle: gU,
                ra: pU
              } = uU;
              null === (FU = UU.runtime()) || void 0 === FU || FU.recorder.recordFlyingText(JSON.stringify(tU), aU, gU, pU)
            },
            dragReplayCamera(uU) {
              var FU;
              let {
                dx: tU,
                dy: aU
              } = uU;
              null === (FU = UU.freecam()) || void 0 === FU || FU.drag(tU, aU)
            },
            moveReplayFreecam(uU) {
              var FU;
              null === (FU = UU.freecam()) || void 0 === FU || FU.move(uU)
            },
            holdReplayFreecamVertical(uU) {
              var FU;
              let {
                action: tU,
                ld: aU
              } = uU;
              null === (FU = UU.freecam()) || void 0 === FU || FU.holdVertical(tU, aU)
            }
          },
          CU = UU => {
            var uU;
            const FU = pU(),
              tU = null !== (uU = null === FU || void 0 === FU ? void 0 : FU.view) && void 0 !== uU ? uU : null;
            dF.has(UU) ? (UU => {
              for (const uU of gU) uU(UU)
            })(UU) : AF.has(UU) ? qU.replayAction(UU) : "replayPlayPause" === UU ? FU && tU && tU.state !== oU.md.None && qU.setReplayPlaying(tU.state !== oU.md.Playing) : "replayChangeCameraMode" === UU ? null === FU || void 0 === FU || FU.cycleCameraMode() : "replayExit" === UU ? !0 === (null === FU || void 0 === FU ? void 0 : FU.inPlayback) && (0, ju.j)((0, pF.i)()) : "replayExportVideo" === UU && bU()
          };
        let vU = !1;
        return {
          states: xU,
          events: LU,
          commands: qU,
          lookups: {
            replayCamera() {
              var uU, FU, tU;
              return !0 !== (null === (uU = pU()) || void 0 === uU ? void 0 : uU.isOpen) ? null : null !== (FU = null === (tU = UU.cameraView) || void 0 === tU ? void 0 : tU.call(UU)) && void 0 !== FU ? FU : null
            },
            leaveGameReloadsPage() {
              var UU;
              return !0 === (null === (UU = pU()) || void 0 === UU ? void 0 : UU.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var UU;
              const FU = !0 === (null === (UU = pU()) || void 0 === UU ? void 0 : UU.inPlayback);
              FU !== vU && (vU = FU, dU.h.ao("connectedGameChanged")), uU.fire()
            },
            recorderChanged: tU.fire,
            keyDown: UU => {
              var uU;
              switch (UU) {
                case "recordGame":
                  return void qU.toggleRecording();
                case "recordClip":
                  return void((0, eu.b)() || qU.saveClip())
              }(0, gF.b)() || ("replayViewerOpen" !== UU ? UU.startsWith("replay") && ((0, eu.b)() || !0 === (null === (uU = pU()) || void 0 === uU ? void 0 : uU.inPlayback)) && CU(UU) : eU("toggle"))
            }
          }
        }
      }({
        runtime: aU.k,
        cameraView: () => {
          var UU;
          const uU = null === (UU = (0, pU.l)()) || void 0 === UU ? void 0 : UU.renderFrame;
          if (!uU) return null;
          const [FU, tU, aU] = uU.cameraPosition, [gU, nU, NU] = uU.cameraDirection;
          return {
            position: [FU, tU, aU],
            direction: [gU, nU, NU]
          }
        },
        canvas: () => {
          var UU, uU, FU;
          return null !== (UU = null === (uU = (FU = (0, gU.G)()).canvas) || void 0 === uU ? void 0 : uU.call(FU)) && void 0 !== UU ? UU : null
        },
        freecam: aU.j
      }),
      Tt = {
        states: {
          ...du,
          ...Ku.j,
          ...Ot.states,
          ...xF,
          ...XU
        },
        events: {
          ...Au,
          ...eU,
          ...Ku.e,
          ...EU.c,
          ...cF.j,
          ...Ot.events,
          ...LF,
          ...hU.j
        },
        commands: {
          ...PU,
          ...ou,
          ...bU,
          ...Ku.c,
          ...Yu,
          ...yF,
          ...hU.h,
          ...Iu,
          ...Ot.commands,
          ...sF,
          ...RU,
          ...rF,
          ...xu
        },
        queries: {
          ...Ku.g,
          ...lt
        },
        lookups: {
          ...Wu,
          ...QU,
          ...cF.k,
          ...Ot.lookups,
          ...GU,
          ...tF,
          ...QF,
          ...fU
        }
      };

    function Ht() {
      (0, nU.e)(LU.p), (0, aU.l)(Ot.feed), (0, EU.g)(), Vu || (Vu = !0, (0, LU.m)(JU.i, (UU => {
        const uU = (0, ZU.f)(JU.i, UU);
        "string" === typeof uU && Promise.resolve().then((() => FU(5655))).then((UU => {
          let {
            onCosmeticPackGranted: FU
          } = UU;
          FU(uU)
        }))
      })), (0, LU.m)(JU.V, (UU => {
        const uU = (0, ZU.f)(JU.V, UU);
        "number" === typeof uU && dU.h.ao("serverUpdating", Date.now() + uU, !0)
      })), (0, LU.m)(JU.A, (UU => {
        const uU = (0, ZU.f)(JU.A, UU);
        if ((0, ZU.d)(uU)) {
          const {
            Qu: UU,
            ru: FU
          } = uU;
          (0, mu.d)({
            Qu: "string" === typeof UU ? UU : null,
            ru: "string" === typeof FU ? FU : null
          })
        }
      })), (0, LU.m)(AU.nc.NewUiRequest, (UU => {
        const uU = (0, ZU.j)(UU);
        (0, ZU.d)(uU) && "number" === typeof uU.id && (0, ZU.d)(uU.clientParameters) && (0, wu.e)(uU.id, uU.clientParameters)
      })), (0, LU.m)(JU.Q, (UU => {
        const uU = (0, ZU.f)(JU.Q, UU);
        "number" === typeof uU && (0, wu.g)(uU)
      })), (0, LU.l)(wu.c), (0, LU.m)(AU.nc.UiRequestPopup, (UU => {
        const uU = (0, ZU.j)(UU);
        if ((0, ZU.d)(uU) && "number" === typeof uU.id && ("string" === typeof uU.text || (0, ZU.d)(uU.text) && "string" === typeof uU.text.translationKey)) {
          const UU = uU.id;
          (0, wu.h)(UU, uU.text, !0 === uU.destructive, (uU => {
            Yu.answerUiRequest({
              id: UU,
              Ud: uU
            })
          }))
        }
      })), (0, LU.m)(AU.nc.TopRightHelper, (UU => {
        const uU = (0, ZU.j)(UU);
        void 0 !== uU && dU.h.ao("TopRightHelper", uU, !0)
      })), (0, LU.m)(AU.nc.TaskProgress, (UU => {
        const uU = (0, ZU.j)(UU);
        (0, ZU.d)(uU) && "string" === typeof uU.taskId && "number" === typeof uU.progress && (0, Hu.c)({
          taskId: uU.taskId,
          progress: uU.progress
        })
      }))), GF || (GF = !0, (0, LU.m)(JU.q, (UU => {
        const uU = (0, ZU.f)(JU.q, UU);
        (0, ZU.d)(uU) && dU.h.ao("showShopFromServer", {
          toggle: uU.Pt,
          ht: uU.ht
        }, !0)
      })), (0, LU.m)(AU.nc.OverShopInfo, (UU => {
        const uU = (0, ZU.j)(UU);
        (0, ZU.d)(uU) && dU.h.ao("overShopInfo", uU.info, !0)
      })), (0, LU.m)(AU.nc.ShowShopTutorial, (() => {
        dU.h.ao("showShopTutorial", null, !0)
      }))), vF || (vF = !0, (0, LU.h)((() => {
        var UU;
        (0, eF.resetLeaveEvents)(), null === (UU = iF) || void 0 === UU || UU(), iF = (0, LU.d)() ? (0, qF.onVisitSessionGameServerConnected)(LU.d) : null, (0, LU.d)() || dU.h.wq()
      })), (0, LU.m)(AU.nc.SetCookie, (UU => {
        const uU = (0, ZU.j)(UU),
          FU = (0, ju.c)().gameNameWithVariation;
        (0, ZU.d)(uU) && "string" === typeof uU.key && null !== FU && (0, bF.setCookie)(FU, uU.key, uU.value)
      })), (0, LU.m)(AU.nc.LeaveValues, (UU => {
        const uU = (0, ZU.j)(UU);
        if ((0, ZU.d)(uU) && "string" === typeof uU.leaveEventType) {
          const {
            leaveEventType: UU,
            category: FU,
            subCategory: tU,
            value: aU
          } = uU;
          (0, eF.updateLeaveValue)({
            leaveEventType: UU,
            category: FU,
            subCategory: tU,
            value: aU
          })
        }
      })), (0, LU.m)(AU.nc.CustomAnalyticsEvent, (UU => {
        const uU = (0, ZU.j)(UU);
        if ((0, ZU.d)(uU) && "string" === typeof uU.cat1) {
          const {
            cat1: UU,
            cat2: FU,
            cat3: tU,
            value: aU
          } = uU;
          (0, eF.logCustomAnalyticsEvent)({
            cat1: UU,
            cat2: FU,
            cat3: tU,
            value: aU
          })
        }
      })), (0, LU.m)(AU.nc.ProgressionEvent, (UU => {
        const uU = (0, ZU.j)(UU);
        if ((0, ZU.d)(uU)) {
          const {
            type: UU,
            location1: FU,
            location2: tU,
            location3: aU,
            score: gU
          } = uU;
          (0, eF.logProgressionEvent)({
            type: UU,
            location1: FU,
            location2: tU,
            location3: aU,
            score: gU
          })
        }
      })), (0, LU.m)(AU.nc.ResourceEvent, (UU => {
        const uU = (0, ZU.j)(UU);
        if ((0, ZU.d)(uU)) {
          const {
            type: UU,
            resourceType: FU,
            amount: tU,
            category: aU,
            itemName: gU
          } = uU;
          (0, eF.logResourceEvent)({
            type: UU,
            resourceType: FU,
            amount: tU,
            category: aU,
            itemName: gU
          })
        }
      })), (0, LU.m)(AU.nc.LeaderboardResponse, (UU => {
        const uU = (0, ZU.j)(UU);
        if ((0, ZU.d)(uU)) {
          const {
            category: UU,
            timeframe: FU,
            data: tU
          } = uU;
          dU.h.ao("leaderboardResponse", {
            category: UU,
            timeframe: FU,
            data: tU
          })
        }
      })), (0, LU.m)(JU.v, (UU => {
        const uU = (0, ZU.f)(JU.v, UU);
        "string" === typeof uU && (0, CF.b)(UU.conn, uU)
      })), (0, LU.m)(JU.w, (UU => {
        const uU = (0, ZU.f)(JU.w, UU);
        "string" === typeof uU && console.error(`[logErrorToConsole]: ${uU}`)
      }))), IU(), (0, cF.c)(), ru || (ru = !0, (0, LU.m)(JU.h, (UU => {
        const uU = (0, ZU.f)(JU.h, UU);
        void 0 !== uU && (0, Qu.m)(uU)
      }))), Tu(), cu(), TU || (TU = !0, (0, gU.v)(HU)), tU.gameBridge.attach(Tt), Mt()
    }
  },
  39233: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU,
      e: () => nU
    });
    var tU = FU(39240);
    let aU = null,
      gU = null;

    function pU() {
      return aU ??= FU.e(81).then((() => FU(44946))).catch((UU => {
        throw aU = null, UU
      })), aU
    }

    function nU() {
      return gU ??= Promise.all([pU(), (0, tU.e)()]).then((UU => {
        let [uU] = UU;
        return uU
      }), (UU => {
        throw gU = null, UU
      })), gU
    }
  },
  39243: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU
    });
    const tU = {
      wait: function(UU) {
        return new Promise((uU => {
          setTimeout(uU, UU)
        }))
      },
      stallMs: 2e4
    };
    class aU {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tU;
        this.url = UU, this.options = uU, this.timing = FU, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = UU
      }
      ready() {
        if (null === this.fetched) {
          const UU = new AbortController;
          this.fetchAbort = UU, this.fetched = this.fetchWithRetries(UU.signal).then((uU => (this.fetchAbort === UU && (this.fetchAbort = null), uU)))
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
      async fetchWithRetries(UU) {
        for (let uU = 0;; uU++) {
          const FU = new URL(this.url);
          if (uU > 0 && FU.searchParams.set("cache-bust", `${Date.now()}-${uU}`), await this.fetchWhole(FU, UU)) return this.scriptUrl = FU, !0;
          if (uU >= 3 || UU.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** uU), UU.aborted) return !1
        }
      }
      async fetchWhole(UU, uU) {
        const FU = new AbortController;
        let tU;
        const aU = () => {
            clearTimeout(tU), tU = setTimeout((() => {
              FU.abort()
            }), this.timing.stallMs)
          },
          gU = () => {
            FU.abort()
          };
        uU.addEventListener("abort", gU, {
          once: !0
        }), aU();
        try {
          var pU;
          const uU = await fetch(UU, {
            signal: FU.signal
          });
          if (!uU.ok) return !1;
          const tU = null === (pU = uU.body) || void 0 === pU ? void 0 : pU.getReader();
          if (!tU) return !1;
          for (;;) {
            const {
              done: UU
            } = await tU.read();
            if (UU) return !0;
            aU()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(tU), uU.removeEventListener("abort", gU)
        }
      }
    }
  },
  40361: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    const tU = {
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
  42403: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU,
      f: () => aU
    });
    const tU = ["description", "label"];

    function aU(UU) {
      const uU = UU.type;
      return {
        type: uU,
        params: UU[uU]
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);