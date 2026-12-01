export const id = 58;
export const ids = [58];
export const modules = {
  42218: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => KF,
      f: () => vF,
      j: () => oF
    });
    const HF = 6e3;

    function oF(FF, jF) {
      return [Math.floor(FF[0] / jF) * jF, Math.floor(FF[1] / jF) * jF, Math.floor(FF[2] / jF) * jF]
    }

    function vF(FF) {
      const jF = (null !== FF && void 0 !== FF ? FF : "").match(/-?\d+(?:\.\d+)?/g);
      return jF && jF.length >= 3 ? [Number(jF[0]), Number(jF[1]), Number(jF[2])] : null
    }

    function WF(FF, jF) {
      return FF === jF ? String(FF) : `${FF}-${jF}`
    }

    function tF(FF, jF, pF, HF) {
      const oF = [];
      let vF = new Map;
      for (let WF = FF[2]; WF < FF[2] + jF; WF++) {
        const tF = new Map;
        let KF = FF[0];
        for (; KF < FF[0] + jF;) {
          const oF = HF(KF, pF, WF);
          let zF = KF;
          for (; zF + 1 < FF[0] + jF && HF(zF + 1, pF, WF) === oF;) zF++;
          if (null !== oF) {
            const FF = `${KF} ${zF} ${oF}`,
              jF = vF.get(FF);
            jF ? (jF.z1 = WF, vF.delete(FF), tF.set(FF, jF)) : tF.set(FF, {
              x0: KF,
              x1: zF,
              z0: WF,
              z1: WF,
              name: oF
            })
          }
          KF = zF + 1
        }
        oF.push(...vF.values()), vF = tF
      }
      return oF.push(...vF.values()), oF.sort(((FF, jF) => FF.z0 - jF.z0 || FF.x0 - jF.x0)).map((FF => `x${WF(FF.x0,FF.x1)} z${WF(FF.z0,FF.z1)} ${FF.name}`))
    }

    function KF(FF, jF, pF, oF) {
      let vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : HF;
      const KF = [FF[0] + jF - 1, FF[1] + jF - 1, FF[2] + jF - 1],
        zF = null !== oF && oF.every(((jF, pF) => Math.floor(jF) >= FF[pF] && Math.floor(jF) <= KF[pF])),
        CF = [`The chunk from ${FF.join(" ")} to ${KF.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== oF && CF.push(`The player's feet are at ${oF.map(Math.floor).join(" ")}, ${zF?"in this chunk":"outside this chunk"}.`);
      const qF = [];
      for (let HF = FF[1]; HF <= KF[1]; HF++) {
        const oF = tF(FF, jF, HF, pF).join("; "),
          vF = qF[qF.length - 1];
        (null === vF || void 0 === vF ? void 0 : vF.boxes) === oF ? vF.to = HF : qF.push({
          from: HF,
          to: HF,
          boxes: oF
        })
      }
      const gF = qF.filter((FF => "" !== FF.boxes));
      0 === gF.length && CF.push("It is all air.");
      let iF = CF.join("\n").length;
      for (const HF of gF) {
        const FF = `y${WF(HF.from,HF.to)}: ${HF.boxes}`;
        if (iF += FF.length + 1, iF > vF) {
          CF.push(`Cut short: the layers from y${HF.from} up aren't shown, as there are too many blocks.`);
          break
        }
        CF.push(FF)
      }
      return CF.join("\n")
    }
  },
  10338: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF
    });
    var HF = pF(20);

    function oF() {
      return !HF.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  39283: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF,
      f: () => vF,
      j: () => oF
    });
    const HF = [.25, .5, 1, 2, 4, 8, 16];

    function oF(FF, jF) {
      const pF = HF;
      let oF = pF.indexOf(FF);
      return -1 === oF && (oF = pF.findIndex((jF => jF >= FF)), -1 === oF && (oF = pF.length - 1)), "up" === jF ? pF[Math.min(oF + 1, pF.length - 1)] : pF[Math.max(oF - 1, 0)]
    }

    function vF(FF) {
      return FF <= HF[0]
    }

    function WF(FF) {
      return FF >= HF[HF.length - 1]
    }
  },
  41483: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF,
      f: () => WF
    });
    var HF = pF(23);
    let oF = !1;

    function vF() {
      return oF
    }

    function WF(FF) {
      oF !== FF && (oF = FF, HF.l.Hq("replayViewer|videoExportChanged"))
    }
  },
  38874: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => oF,
      e: () => vF
    });
    let HF = !1;

    function oF() {
      return HF
    }

    function vF(FF) {
      return HF !== FF && (HF = FF, !0)
    }
  },
  41428: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF = pF(23),
      oF = pF(2247);

    function vF(FF) {
      let {
        taskId: jF,
        progress: pF
      } = FF;
      const HF = oF.c.get("_tasks");
      null !== HF && void 0 !== HF && HF[jF] && oF.c.apply({
        _tasks: {
          ...HF,
          [jF]: {
            ...HF[jF],
            progress: pF
          }
        }
      })
    }
    HF.l.subscribe("clientTaskProgress", (FF => {
      vF(FF)
    }))
  },
  42188: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => iF,
      e: () => sF,
      h: () => zF,
      k: () => qF,
      n: () => gF,
      p: () => KF,
      r: () => WF,
      s: () => CF,
      v: () => ZF
    });
    var HF = pF(2247),
      oF = pF(23),
      vF = pF(2255);
    const WF = (0, vF.j)((function() {
        var FF, jF, pF, oF;
        return {
          health: null !== (FF = HF.c.get("_health")) && void 0 !== FF ? FF : null,
          maxHealth: null !== (jF = HF.c.get("_totalMaxHealth")) && void 0 !== jF ? jF : null,
          shield: null !== (pF = HF.c.get("_shield")) && void 0 !== pF ? pF : null,
          maxShield: null !== (oF = HF.c.get("maxShield")) && void 0 !== oF ? oF : null
        }
      }), [], (0, vF.g)("_health", "_totalMaxHealth", "_shield", "maxShield")),
      tF = [{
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

    function KF(FF, jF) {
      return tF[(FF ? 2 : 0) + (jF ? 1 : 0)]
    }
    const zF = (0, vF.j)((function() {
      var FF;
      return null !== (FF = HF.c.get("_aura")) && void 0 !== FF ? FF : null
    }), [], (0, vF.g)("_aura"));

    function CF(FF) {
      return {
        watch: jF => (0, oF.p)("shotPlayer", (pF => {
          let {
            playerId: HF,
            damage: oF,
            wasCrit: vF,
            distance: WF
          } = pF;
          FF(HF) && jF({
            damage: oF,
            wasCrit: vF,
            distance: WF
          })
        }))
      }
    }

    function qF(FF) {
      return (0, vF.b)("chat", (jF => {
        let {
          serverChatMsgId: pF,
          worldCodeLineId: HF,
          content: oF,
          chatterEId: vF,
          chatterObjectsToReplay: WF
        } = jF;
        return {
          serverChatMsgId: null !== pF && void 0 !== pF ? pF : null,
          worldCodeLineId: null !== HF && void 0 !== HF ? HF : null,
          content: oF,
          author: vF ? FF(vF) : null,
          hiddenFromReplay: !0 === WF
        }
      }))
    }
    const gF = (0, vF.b)("chatRemoved");
    class iF {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const pF = this.shown;
        return FF !== this.needed && (this.needed = FF, this.neededSince = jF, null === FF && (this.shown = null)), this.shown !== this.needed && jF - this.neededSince > 200 && (this.shown = this.needed), this.shown !== pF
      }
    }

    function lF(FF) {
      return [{
        translationKey: `touchKeys:${FF}`
      }]
    }
    const sF = {
      open: lF("open"),
      close: lF("close"),
      milk: lF("milk"),
      shear: lF("shear"),
      tame: lF("tame"),
      feed: lF("feed"),
      ride: lF("ride")
    };

    function ZF(FF) {
      return [{
        translationKey: "touchKeys:tameWith"
      }, " ", {
        icon: FF
      }]
    }
  },
  38424: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF,
      g: () => WF
    });
    var HF = pF(4848);
    let oF = null,
      vF = null;

    function WF() {
      return vF ??= pF.e(257).then((() => pF(38299))).then((FF => {
        let {
          ITEM_SPRITES: jF,
          ITEM_SPRITES_WITHOUT_FILE: pF,
          ITEM_FILES_WITHOUT_SPRITE: vF
        } = FF;
        oF = function(FF, jF, pF) {
          const oF = new Set,
            vF = (0, HF.y)(jF);
          let WF = 0;
          for (const [HF, tF] of FF.entries()) HF === vF[WF] ? WF++ : oF.add(tF);
          if ("" !== pF)
            for (const tF of pF.split(HF.s)) oF.add(tF);
          return oF
        }(jF.split(HF.s), pF, vF)
      }), (FF => {
        throw vF = null, FF
      })), vF
    }

    function tF(FF) {
      var jF, pF;
      return null !== (jF = null === (pF = oF) || void 0 === pF ? void 0 : pF.has(FF)) && void 0 !== jF && jF
    }
  },
  42201: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF,
      h: () => vF,
      l: () => oF
    });
    const HF = 128;

    function oF(FF, jF, pF, HF) {
      const oF = 2 * jF - 1,
        vF = 1 - 2 * pF,
        WF = FF(0) - oF * FF(3),
        tF = FF(4) - oF * FF(7),
        KF = FF(8) - oF * FF(11),
        zF = FF(1) - vF * FF(3),
        CF = FF(5) - vF * FF(7),
        qF = FF(9) - vF * FF(11);
      HF[0] = tF * qF - KF * CF, HF[1] = KF * zF - WF * qF, HF[2] = WF * CF - tF * zF;
      const gF = HF[0] * FF(3) + HF[1] * FF(7) + HF[2] * FF(11) < 0 ? -1 : 1,
        iF = Math.hypot(HF[0], HF[1], HF[2]) * gF;
      return HF[0] /= iF, HF[1] /= iF, HF[2] /= iF, HF
    }

    function vF(FF, jF, pF, HF, oF, vF) {
      const WF = [Math.floor(jF[0]), Math.floor(jF[1]), Math.floor(jF[2])],
        tF = [0, 0, 0],
        KF = [1 / 0, 1 / 0, 1 / 0],
        zF = [1 / 0, 1 / 0, 1 / 0];
      for (let gF = 0; gF < 3; gF++) tF[gF] = Math.sign(pF[gF]), 0 !== tF[gF] && (zF[gF] = Math.abs(1 / pF[gF]), KF[gF] = (WF[gF] + (tF[gF] > 0 ? 1 : 0) - jF[gF]) / pF[gF]);
      let CF = 0,
        qF = Math.abs(pF[0]) > Math.abs(pF[1]) ? 0 : 1;
      for (Math.abs(pF[2]) > Math.abs(pF[qF]) && (qF = 2); CF <= HF;) {
        if (FF(WF[0], WF[1], WF[2])) return oF[0] = WF[0], oF[1] = WF[1], oF[2] = WF[2], vF[0] = 0, vF[1] = 0, vF[2] = 0, vF[qF] = -tF[qF], !0;
        qF = KF[0] < KF[1] ? 0 : 1, KF[2] < KF[qF] && (qF = 2), CF = KF[qF], WF[qF] += tF[qF], KF[qF] += zF[qF]
      }
      return !1
    }
  },
  35888: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => lF,
      d: () => iF,
      g: () => CF,
      k: () => qF,
      o: () => KF,
      q: () => zF,
      t: () => tF
    });
    var HF = pF(4155),
      oF = pF(23);
    const vF = {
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

    function WF() {
      return (0, HF.r)("frame")
    }

    function tF(FF, jF) {
      if (!WF()) return jF();
      const pF = performance.now();
      try {
        return jF()
      } finally {
        const jF = performance.now() - pF;
        vF[FF] += jF, vF.maxMs = Math.max(vF.maxMs, jF)
      }
    }

    function KF(FF) {
      WF() && (FF ? vF.modelPageDraws++ : vF.pageDraws++)
    }

    function zF() {
      WF() && vF.workerDraws++
    }

    function CF() {
      WF() && vF.workerAskedMs < 0 && (vF.workerAskedMs = performance.now())
    }

    function qF() {
      WF() && vF.workerStartedMs < 0 && (vF.workerStartedMs = performance.now())
    }
    let gF = null;

    function iF() {
      return gF
    }

    function lF() {
      return {
        ...vF
      }
    }
    oF.l.subscribe("gameJoined", (() => {
      WF() && (vF.maxMs = 0, gF = {
        atJoin: lF(),
        joinedMs: performance.now()
      })
    }))
  },
  38809: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => IF,
      i: () => MF,
      m: () => bF,
      p: () => DF,
      t: () => OF
    });
    var HF = pF(271),
      oF = pF(84);
    const vF = new(pF(38446).e)(new URL(pF.p + pF.u(3), pF.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var WF = pF(1897),
      tF = pF(2426),
      KF = pF(35888);
    const zF = 1e4,
      CF = 3e4;
    let qF = null,
      gF = null,
      iF = null,
      lF = !1,
      sF = 0;
    const ZF = new Map;
    let yF = null;
    const JF = new Map,
      RF = new Map;

    function DF(FF) {
      const jF = new Promise(((jF, pF) => {
        const HF = new Image;
        HF.crossOrigin = "anonymous", HF.fetchPriority = "high", HF.onload = () => {
          jF(HF)
        }, HF.onerror = () => {
          pF(new Error(`A block icon's texture did not load: ${FF.slice(0,100)}`))
        }, HF.src = FF
      }));
      return (0, tF.e)(jF)
    }

    function hF(FF) {
      var jF, pF;
      lF || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${FF}`), lF = !0, null === (jF = qF) || void 0 === jF || jF.terminate(), qF = null, gF = null, JF.clear(), RF.clear();
      for (const HF of ZF.values()) HF(null);
      ZF.clear(), null === (pF = yF) || void 0 === pF || pF()
    }

    function bF() {
      return null !== gF
    }

    function OF() {
      return (0, KF.g)(), iF ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === HF.d.ios_icon_worker_v1 && (0, oF.isWebKit)()) return;
        try {
          qF = await async function() {
            return await vF.ready(), vF.start()
          }()
        } catch (tF) {
          return void hF(`did not start (${String(tF)})`)
        }
        let FF = () => {};
        const jF = new Promise((jF => {
          FF = jF
        }));
        qF.onmessage = jF => {
          let {
            data: pF
          } = jF;
          if ("started" === pF.type) gF = qF, (0, KF.k)(), FF();
          else if ("failed" === pF.type) hF(`failed a draw (${pF.message})`);
          else {
            var HF;
            const FF = ZF.get(pF.id);
            FF && ((0, KF.q)(), FF(pF.url), ZF.delete(pF.id)), null === (HF = yF) || void 0 === HF || HF()
          }
        }, qF.onerror = jF => {
          jF.preventDefault(), hF(`stopped (${jF.message||"its script did not load or run"})`), FF()
        };
        const pF = `did not start in ${CF/1e3} s`;
        await (0, WF.f)(jF, CF, pF).catch((() => {
          hF(pF)
        }))
      }(), iF
    }

    function YF() {
      if (null !== yF || 0 === ZF.size) return;
      const FF = new Promise((FF => {
          yF = FF
        })),
        jF = `did not answer in ${zF/1e3} s`;
      (0, WF.f)(FF, zF, jF).then((() => {
        yF = null, YF()
      }), (() => {
        yF = null, hF(jF)
      }))
    }

    function XF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      FF.postMessage(jF, pF)
    }

    function QF(FF, jF, pF, HF) {
      let oF = jF.get(pF);
      return void 0 === oF && (oF = HF().then((async jF => {
        let {
          image: pF,
          request: HF
        } = jF;
        try {
          const jF = await createImageBitmap(pF);
          XF(FF, HF(jF), [jF])
        } catch (oF) {
          hF(`could not take an image (${String(oF)})`)
        }
      })), oF.catch((() => {
        jF.get(pF) === oF && jF.delete(pF)
      })), jF.set(pF, oF)), oF
    }
    async function mF(FF, jF) {
      OF();
      const pF = gF;
      if (null === pF) return null;
      if (await FF(pF), gF !== pF) return null;
      const HF = ++sF;
      return new Promise((FF => {
        ZF.set(HF, FF), XF(pF, jF(HF)), YF()
      }))
    }

    function IF(FF, jF, pF) {
      return mF((jF => Promise.all([FF.top, FF.left, FF.right].map((FF => function(FF, jF) {
        return QF(FF, JF, jF, (async () => ({
          image: await DF(jF),
          request: FF => ({
            type: "texture",
            url: jF,
            bitmap: FF
          })
        })))
      }(jF, FF))))), (HF => ({
        type: "draw",
        id: HF,
        ...FF,
        size: jF,
        outlineWidth: pF
      })))
    }

    function MF(FF, jF, pF, HF) {
      return mF((pF => function(FF, jF, pF) {
        return QF(FF, RF, jF, (async () => {
          const {
            texture: FF,
            ...HF
          } = await pF();
          return {
            image: await DF(FF),
            request: FF => ({
              type: "model",
              name: jF,
              bitmap: FF,
              geometry: HF
            })
          }
        }))
      }(pF, FF, jF)), (jF => ({
        type: "drawModel",
        id: jF,
        name: FF,
        size: pF,
        outlineWidth: HF
      })))
    }
  },
  42182: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => oF
    });
    var HF = pF(2197);

    function oF(FF, jF, pF) {
      return (0, HF.p)(FF, jF) < pF
    }
  },
  40685: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF,
      e: () => HF
    });
    const HF = 3e3,
      oF = HF - 500
  },
  10256: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF
    });
    var HF = pF(1393);

    function oF(FF, jF) {
      var pF, oF;
      try {
        const pF = (0, HF.e)();
        if ("function" === typeof pF) {
          const HF = new pF(FF, jF);
          if (HF.type === FF) return HF
        }
      } catch {}
      const vF = document.createEvent("Event");
      return vF.initEvent(FF, null !== (pF = null === jF || void 0 === jF ? void 0 : jF.bubbles) && void 0 !== pF && pF, null !== (oF = null === jF || void 0 === jF ? void 0 : jF.cancelable) && void 0 !== oF && oF), vF
    }
  },
  38862: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => gF,
      f: () => CF,
      g: () => iF,
      i: () => qF
    });
    var HF = pF(362),
      oF = pF(700),
      vF = pF(715),
      WF = pF(29);
    const tF = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      KF = "playSessionGameNameWithVariation",
      zF = "wasMatchmakePlayer";

    function CF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WF.l;
      (0, vF.i)(FF, tF)
    }

    function qF() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WF.l).setItem(zF, !0)
    }

    function gF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WF.l;
      return (0, vF.c)(FF, tF)
    }

    function iF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WF.l;
      const pF = (0, vF.c)(jF, tF),
        CF = function(FF) {
          const jF = FF.getItem(KF);
          return "string" !== typeof jF ? null : jF
        }(jF),
        qF = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WF.l).getItem(zF)
        }(jF);
      let gF;
      return gF = null !== pF && null !== CF && (0, vF.f)(jF, tF) && function(FF, jF, pF) {
          const oF = (0, HF.Yb)(FF),
            vF = (0, HF.Yb)(jF),
            WF = (0, HF.Tb)(FF),
            tF = (0, HF.Tb)(jF);
          return !(oF !== vF || !pF) || oF === vF && WF === tF
        }(CF, FF, qF) ? pF : (0, oF.c)(), (0, vF.k)(jF, tF, gF), jF.setItem(KF, FF),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WF.l).removeItem(zF)
        }(jF), gF
    }
  },
  41415: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => CF
    });
    var HF = pF(1348),
      oF = pF(1537),
      vF = pF(20),
      WF = pF(1508),
      tF = pF(1518),
      KF = pF(1730),
      zF = pF(38862);

    function CF(FF) {
      let {
        kj: jF,
        Pj: pF
      } = FF;
      const CF = null !== jF && void 0 !== jF ? jF : (0, tF.b)().gameNameWithVariation;
      (0, HF.J)(CF) && ((0, zF.i)(), (0, WF.$)((() => {
        console.log("Received matchmaking order from game server to game", jF), (0, vF.n)("inGameReplay"), (0, KF.navigatePreserveSearch)((0, oF.c)(CF, null !== pF && void 0 !== pF ? pF : void 0))
      }), "video_start"))
    }
  },
  41602: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF = pF(23),
      oF = pF(2273);

    function vF(FF) {
      var jF, pF;
      const vF = (0, oF.m)(null !== (jF = null === (pF = oF.v.toggleFreeCam) || void 0 === pF ? void 0 : pF[0]) && void 0 !== jF ? jF : null);
      HF.l.Hq("showBottomMessage", {
        message: `Free Camera ${FF?"Enabled":"Disabled"}${vF?` - Press ${vF} to toggle`:""}`,
        timeoutLength: 2e3,
        type: "Warning"
      })
    }
  },
  41410: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => CF,
      c: () => KF,
      d: () => zF,
      f: () => qF
    });
    var HF = pF(2223),
      oF = pF(23),
      vF = pF(1571),
      WF = pF(1396);
    const tF = new Map;

    function KF(FF, jF) {
      oF.l.Hq("newUiRequest", {
        id: FF,
        clientParameters: jF
      }, !0)
    }

    function zF(FF) {
      oF.l.Hq("removeUiRequest", FF, !0);
      const jF = tF.get(FF);
      jF && (jF.tearDownNotification(), tF.delete(FF))
    }

    function CF() {
      oF.l.Hq("clearUiRequests");
      for (const FF of tF.values()) FF.tearDownNotification();
      tF.clear()
    }

    function qF(FF, jF, pF, oF) {
      const KF = "string" === typeof jF ? {
          translationKey: jF
        } : jF,
        zF = vF.NotificationProvider.showPromptPopup({
          title: KF.translationKey,
          textOpts: {
            title: (0, WF.g)(KF.params, HF.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: pF,
          unlockPointerKey: "uiRequestPopup"
        });
      tF.set(FF, zF), zF.getResult().then((jF => {
        tF.delete(FF), "notificationTornDown" !== jF && oF(jF)
      }))
    }
  },
  42209: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => qF,
      g: () => gF
    });
    var HF = pF(182),
      oF = pF(42218);
    const vF = 20;

    function WF(FF) {
      return FF.map(Math.floor).join(" ")
    }

    function tF(FF) {
      return null === FF.amount || 1 === FF.amount ? FF.name : `${FF.amount} ${FF.name}`
    }
    var KF = pF(42223),
      zF = pF(2247),
      CF = pF(1518);

    function qF(FF, jF) {
      if (!FF) return KF.d;
      const pF = FF.playerFeet();
      if (!pF) return "The player isn't in the world yet, so no blocks can be seen.";
      const vF = HF.i.Jq,
        WF = (0, oF.j)(null !== jF && void 0 !== jF ? jF : pF, vF),
        tF = FF.chunkBlocks(WF);
      return tF ? (0, oF.d)(WF, vF, ((jF, pF, HF) => {
        const oF = tF(jF, pF, HF);
        return 0 === oF ? null : FF.blockName(oF).split("|")[0]
      }), pF) : `The chunk from ${WF.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${pF.map(Math.floor).join(" ")}.`
    }

    function gF(FF) {
      var jF, pF, HF;
      if (!FF) return KF.h;
      const oF = FF.playerFeet();
      if (!oF) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: qF,
        heldSlot: gF
      } = FF.inventory();
      return function(FF) {
        const jF = [];
        null !== FF.game && jF.push(`Game: ${FF.game}.`);
        const pF = null === FF.health ? "" : `, health ${Math.round(FF.health)}${null===FF.maxHealth?"":` of ${Math.round(FF.maxHealth)}`}`;
        jF.push(`The player (the creator) stands at ${WF(FF.position)}${pF}, ${FF.creative?"in":"not in"} creative mode.`);
        const HF = FF.slots[FF.heldSlot];
        jF.push(HF ? `Holding (slot ${FF.heldSlot}): ${tF(HF)}.` : `Holding nothing (slot ${FF.heldSlot} is empty).`);
        const oF = FF.slots.flatMap(((FF, jF) => FF ? [`slot ${jF}: ${tF(FF)}`] : []));
        jF.push(oF.length > 0 ? `Inventory: ${oF.join(", ")}.` : "Inventory: empty.");
        const KF = jF => Math.hypot(jF.position[0] - FF.position[0], jF.position[1] - FF.position[1], jF.position[2] - FF.position[2]),
          zF = [...FF.nearby].sort(((FF, jF) => KF(FF) - KF(jF)));
        if (0 === zF.length) jF.push("No other players or mobs are near enough to see.");
        else {
          jF.push("Near them, nearest first:");
          for (const FF of zF.slice(0, vF)) {
            const pF = "player" === FF.kind ? `player "${FF.name||"?"}"` : FF.name && FF.name !== FF.kind ? `${FF.kind} "${FF.name}"` : FF.kind,
              HF = Math.round(KF(FF));
            jF.push(`- ${pF} at ${WF(FF.position)}, ${HF} block${1===HF?"":"s"} away`)
          }
          zF.length > vF && jF.push(`- and ${zF.length-vF} more further away`)
        }
        return FF.droppedItems > 0 && jF.push(`${FF.droppedItems} dropped item${1===FF.droppedItems?" is":"s are"} on the ground nearby.`), jF.join("\n")
      }({
        game: null !== (jF = (0, CF.b)().gameNameWithVariation) && void 0 !== jF ? jF : null,
        position: oF,
        health: null !== (pF = zF.c.get("_health")) && void 0 !== pF ? pF : null,
        maxHealth: null !== (HF = zF.c.get("_totalMaxHealth")) && void 0 !== HF ? HF : null,
        creative: !0 === zF.c.get("creative"),
        heldSlot: gF,
        slots: qF,
        nearby: FF.nearby(),
        droppedItems: FF.droppedItems()
      })
    }
  },
  43624: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      attachPlayGameSources: () => cH,
      playGameSources: () => wH
    });
    var HF = pF(2223),
      oF = pF(43475),
      vF = pF(6058),
      WF = pF(38593),
      tF = pF(43605),
      KF = pF(42188),
      zF = pF(23),
      CF = pF(6070),
      qF = pF(6064),
      gF = pF(43390),
      iF = pF(43416),
      lF = pF(43631),
      sF = pF(43407);
    (0, sF.m)(CF.mc.Chat, (FF => {
      if (FF.payloadKind !== qF.oc.Msgpack) return;
      const jF = function(FF) {
        if (null === FF || "object" !== typeof FF || !("content" in FF)) return null;
        const {
          chatMsgId: jF,
          worldCodeLineId: pF,
          content: HF,
          chatterEId: oF,
          chatterObjectsToReplay: vF
        } = FF;
        return {
          serverChatMsgId: null !== jF && void 0 !== jF ? jF : void 0,
          worldCodeLineId: null !== pF && void 0 !== pF ? pF : void 0,
          content: HF,
          chatterEId: void 0 === oF || null === oF ? void 0 : String(oF),
          chatterObjectsToReplay: vF
        }
      }((0, gF.d)(FF.payload));
      null !== jF && zF.l.Hq("chat", jF, !0)
    })), (0, sF.m)(CF.mc.ChatRemoved, (FF => {
      if (FF.payloadKind === qF.oc.Msgpack) {
        const {
          chatMsgId: jF
        } = (0, gF.d)(FF.payload);
        zF.l.Hq("chatRemoved", jF, !0)
      }
    }));
    const ZF = {
        chatReceived: (0, KF.k)((function(FF) {
          var jF, pF, HF;
          return {
            id: FF,
            name: null !== (jF = lF.d.getName(FF)) && void 0 !== jF ? jF : null,
            local: (0, iF.d)() === FF,
            profileEffect: null !== (pF = null === (HF = (0, lF.e)(FF)) || void 0 === HF ? void 0 : HF.profileEffect) && void 0 !== pF ? pF : null
          }
        })),
        chatRemoved: KF.n
      },
      yF = {
        sendChatMessage(FF) {
          var jF, pF;
          let {
            fW: HF,
            channelName: oF
          } = FF;
          return null !== (jF = null === (pF = (0, WF.i)()) || void 0 === pF ? void 0 : pF.clientApi.sendChat(HF, oF)) && void 0 !== jF && jF
        }
      };
    var JF = pF(182),
      RF = pF(2247),
      DF = pF(43346),
      hF = pF(42182);
    const bF = [0, 0, 0],
      OF = {
        codeBlockClickable(FF) {
          var jF;
          const pF = (0, WF.i)();
          if (null === pF || void 0 === pF || !pF.isSessionLive) return !1;
          const HF = pF.api;
          if (0 !== (DF.v.playerFlags(HF.apiView, 0) & DF.Vd.Crouching)) return !1;
          const oF = HF.queries.directorEntity(HF.localId) >= DF.zb.BYTES ? HF.memoryData(HF.scratch(), DF.zb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === oF) return !1;
          for (let vF = 0; vF < 3; vF++) bF[vF] = DF.zb.feet(oF, 0, vF);
          return bF[1] += DF.zb.eyeHeight(oF, 0), (0, hF.b)(bF, FF, null !== (jF = RF.c.get("blockReach")) && void 0 !== jF ? jF : JF.i.Dy)
        }
      },
      YF = {
        clickCodeBlock(FF) {
          var jF;
          null === (jF = (0, WF.i)()) || void 0 === jF || jF.clickCodeBlock(FF)
        }
      };
    var XF = pF(43368),
      QF = pF(43636),
      mF = pF(1200),
      IF = pF(41435),
      MF = pF(6055),
      TF = pF(43381),
      LF = pF(43360),
      xF = pF(43383);

    function fF(FF) {
      if (null === FF) return null;
      const jF = [];
      for (const pF of FF) {
        const FF = Object.keys(pF)[0];
        if ("eF" === FF) {
          const {
            str: FF,
            style: HF,
            clickableUrl: oF
          } = pF.eF, vF = Object.keys(FF)[0], WF = FF[vF];
          "string" !== vF && "styledEntityName" !== vF && "styledTranslatedText" !== vF || jF.push({
            str: WF,
            style: HF,
            clickableUrl: oF
          })
        } else jF.push(pF[FF])
      }
      return jF
    }
    const aF = {
      screenPos(FF) {
        var jF, pF;
        return null !== (jF = null === (pF = (0, WF.i)()) || void 0 === pF ? void 0 : pF.renderFrame.projectWorldPosToScreenPos(FF)) && void 0 !== jF ? jF : {
          x: 0,
          y: 0
        }
      }
    };
    let VF = !1;

    function EF() {
      VF || (VF = !0, (0, sF.m)(CF.mc.ProgressBarUpdate, (FF => {
        const jF = (0, xF.i)(FF);
        (0, xF.b)(jF) && zF.l.Hq("progressBarUpdate", jF, !0)
      })), (0, sF.m)(TF.v, (FF => {
        const jF = (0, xF.f)(TF.v, FF);
        jF && zF.l.Hq("middleScreenBarInitiate", {
          duration: jF.Tp,
          Lp: jF.Lp,
          horizBarRemOffset: jF.xp
        }, !0)
      })), (0, sF.m)(CF.mc.RemoveMiddleScreenBar, (() => {
        zF.l.Hq("middleScreenBarRemove")
      })), (0, sF.m)(TF.Z, (FF => {
        const jF = (0, xF.f)(TF.Z, FF);
        if (jF) {
          var pF;
          const FF = jF.NF ? null === (pF = (0, WF.i)()) || void 0 === pF ? void 0 : pF.renderFrame.projectDirectionToScreenPos(jF.NF) : void 0;
          zF.l.Hq("sendHitmarker", {
            PF: jF.PF,
            screenPos: FF
          }, !0)
        }
      })), (0, sF.m)(TF.db, (FF => {
        const jF = (0, xF.f)(TF.db, FF);
        if (jF) {
          const {
            id: FF,
            position: pF,
            style: HF,
            ov: oF,
            Wv: vF
          } = jF;
          zF.l.Hq("setDirectionArrow", {
            id: FF,
            position: pF,
            style: HF,
            text: fF(oF),
            Wv: vF
          }, !0)
        }
      })), (0, sF.m)(TF.e, (FF => {
        const jF = (0, xF.f)(TF.e, FF);
        jF && zF.l.Hq("clearDirectionArrow", {
          id: jF.id
        }, !0)
      })), (0, sF.m)(TF.m, (FF => {
        const jF = (0, xF.f)(TF.m, FF);
        jF && zF.l.Hq("flyingMiddleMessage", {
          content: fF(jF.UF),
          SF: jF.SF,
          wF: jF.wF
        }, !0)
      })), (0, sF.m)(CF.mc.WorldVariation, (FF => {
        const jF = (0, xF.i)(FF);
        if ("string" === typeof jF) {
          const FF = jF === mF.d ? null : {
            message: `Currently loaded as variation: ${jF}`,
            type: "Warning"
          };
          zF.l.Hq("showPermanentBottomMessage", FF, !0)
        }
      })), (0, sF.m)(TF.J, (FF => {
        const jF = (0, xF.f)(TF.J, FF);
        jF && function(FF, jF) {
          const {
            type: pF,
            params: HF
          } = (0, IF.g)(jF), oF = {
            ...HF
          };
          for (const vF of IF.e) oF[vF] && (oF[vF] = fF(oF[vF]));
          MF.c.queueQTE(FF, pF, oF).getResult().then((jF => {
            var pF;
            "boolean" === typeof jF && (null === (pF = (0, WF.i)()) || void 0 === pF || pF.send(LF.e.QteResponse, {
              qteId: FF,
              qteResponse: jF
            }))
          }))
        }(jF.id, jF.gH)
      })), (0, sF.m)(TF.T, (FF => {
        const jF = (0, xF.f)(TF.T, FF);
        "number" === typeof jF && MF.c.cancelQTE(jF)
      })), (0, sF.e)((() => {
        MF.c.reset()
      })), (0, sF.i)((() => {
        MF.c.reset()
      })), (0, sF.m)(CF.mc.EditItemCraftingRecipes, (FF => {
        const jF = (0, xF.i)(FF);
        (0, xF.b)(jF) && zF.l.Hq("craftingRecipesEdited", {
          itemName: jF.craftingRecipeItemName,
          recipesForItem: jF.recipesForItem
        })
      })), (0, sF.m)(TF.S, (FF => {
        const jF = (0, xF.f)(TF.S, FF);
        jF && zF.l.Hq("craftingRecipesEdited", {
          itemName: jF.hv,
          recipesForItem: []
        })
      })))
    }
    var dF = pF(20);
    const nF = [{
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

    function BF(FF) {
      return DF.v.playerFlags(FF.api.apiView, 0)
    }
    const AF = {
        freeCamera: (0, iF.c)((FF => () => {
          const jF = FF.isSessionLive && 0 !== (BF(FF) & DF.Vd.FreeCamMoves),
            pF = FF.freeCameraAllowed() && null === dF.e.get("scriptedCameraFacing");
          return nF[(pF ? 2 : 0) + (jF ? 1 : 0)]
        }), nF[0], (FF => (0, vF.v)(FF)))
      },
      UF = {
        setFreeCameraMovesFly: FF => {
          var jF;
          null === (jF = (0, WF.i)()) || void 0 === jF || jF.setFreeCameraMovesFly(FF)
        }
      },
      eF = {
        freeCameraPos: () => {
          const FF = (0, WF.i)();
          return null !== FF && void 0 !== FF && FF.isSessionLive && FF.renderFrame.hasView && 0 !== (BF(FF) & DF.Vd.FreeCam) ? FF.renderFrame.cameraPosition : null
        }
      };
    var GF = pF(41602);
    let SF = !1,
      wF = !1;

    function cF() {
      const FF = (0, WF.i)();
      if (null === FF || void 0 === FF || !FF.isSessionLive) return void(SF = !1);
      const jF = 0 !== (DF.v.playerFlags(FF.api.apiView, 0) & DF.Vd.FreeCam);
      jF !== SF && (SF = jF, (0, GF.b)(jF))
    }
    var uF = pF(362),
      rF = pF(39362),
      kF = pF(2255);
    var PF = pF(40685),
      NF = pF(43640),
      Fj = pF(43413);
    const jj = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let pj = "off";

    function Hj(FF) {
      var jF;
      return null === FF ? null : {
        label: null !== (jF = (0, NF.d)(FF, "interactionPrompt")) && void 0 !== jF ? jF : null
      }
    }
    const oj = new Map([
      [DF.Ec.Open, {
        label: KF.e.open
      }],
      [DF.Ec.Close, {
        label: KF.e.close
      }],
      [DF.Ec.Milk, {
        label: KF.e.milk
      }],
      [DF.Ec.Shear, {
        label: KF.e.shear
      }],
      [DF.Ec.Tame, {
        label: KF.e.tame
      }],
      [DF.Ec.Feed, {
        label: KF.e.feed
      }],
      [DF.Ec.Ride, {
        label: KF.e.ride
      }]
    ]);
    class vj {
      constructor() {
        this.target = jj, this.Qt = DF.nd, this.optionName = null, this.pickaxe = new KF.c
      }
      read(FF) {
        var jF;
        const pF = DF.v.targetBlockId(FF.api.apiView, 0);
        pF !== this.Qt && (this.Qt = pF, this.optionName = pF === DF.nd ? null : `${FF.tables.getMetaInfo(pF).rootName}CrosshairText`);
        const HF = null === this.optionName ? null : null !== (jF = FF.tables.getClientOption(this.optionName)) && void 0 !== jF ? jF : null;
        this.pickaxe.update(function(FF, jF) {
          var pF, HF, oF;
          if (0 === (DF.v.playerFlags(FF.api.apiView, 0) & DF.Vd.Breaking) || jF === DF.nd || 0 === jF) return null;
          const {
            tables: vF
          } = FF;
          if (!0 === vF.getClientOption("creative")) return null;
          const WF = vF.nameOfId(jF),
            tF = null === (pF = FF.items.dz()) || void 0 === pF ? void 0 : pF.name,
            KF = null !== (HF = vF.getItemStat(WF, "harvestLevel")) && void 0 !== HF ? HF : 0;
          return (0, uF.Pc)({
            blockHarvestType: vF.getDefaultItemStat(WF, "harvestType"),
            blockHarvestLevel: vF.getDefaultItemStat(WF, "harvestLevel"),
            harvestLevel: KF,
            heldToolType: void 0 === tF ? void 0 : vF.getDefaultItemStat(tF, "harvests"),
            heldToolLevel: void 0 === tF ? void 0 : vF.getDefaultItemStat(tF, "level")
          }) && null !== (oF = rF.o[KF]) && void 0 !== oF ? oF : null
        }(FF, pF)), FF.watchPromptPick(pj);
        const oF = "touch" === pj ? function(FF) {
          var jF;
          const pF = FF.interactLabel;
          return pF === DF.Ec.Entity ? Hj(FF.promptEntity) : pF === DF.Ec.TameWith ? {
            label: (0, KF.v)(FF.tables.nameOfId(FF.interactIcon))
          } : null !== (jF = oj.get(pF)) && void 0 !== jF ? jF : null
        }(FF) : Hj(FF.promptEntity);
        return this.target = (0, kF.k)(this.target, {
          interactPrompt: oF,
          blockText: HF,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let Wj = null;
    const tj = {
      current: () => {
        var FF, jF;
        return null !== (FF = null === (jF = Wj) || void 0 === jF ? void 0 : jF.target) && void 0 !== FF ? FF : jj
      },
      watch: FF => {
        const jF = new vj;
        Wj = jF;
        const pF = (0, iF.h)((pF => {
          let HF = jF.read(pF);
          FF(HF);
          const oF = (0, vF.x)((() => {
            const oF = jF.read(pF);
            oF !== HF && (HF = oF, FF(oF))
          }));
          return () => {
            oF(), pF.watchPromptPick("off")
          }
        }));
        return () => {
          pF(), Wj === jF && (Wj = null)
        }
      }
    };
    let Kj = Number.NEGATIVE_INFINITY;
    const zj = {
        health: KF.r,
        aura: KF.h,
        hotbar: Fj.d.states.hotbar,
        heldItemAim: Fj.d.states.heldItemAim,
        crouching: (0, iF.c)((FF => function(FF) {
          const jF = () => 0 !== (DF.v.playerFlags(FF.apiView, 0) & DF.Vd.Crouching);
          return {
            current: jF,
            watch(FF) {
              let pF = jF();
              return (0, vF.v)((() => {
                const HF = jF();
                HF !== pF && (pF = HF, FF(HF))
              }))
            }
          }
        }(FF.api).current), !1, (FF => (0, vF.v)(FF))),
        flight: (0, iF.c)((FF => () => function(FF) {
          const jF = DF.v.playerFlags(FF.apiView, 0);
          return (0, KF.p)(0 !== (jF & DF.Vd.CanFly), 0 !== (jF & DF.Vd.Flying))
        }(FF.api)), (0, KF.p)(!1, !1), (FF => (0, vF.v)(FF))),
        gliderBoostFuel: (0, iF.c)((FF => () => DF.v.gliderBoostFuel(FF.api.apiView, 0)), 0, (FF => (0, vF.v)(FF))),
        crosshairTarget: tj
      },
      Cj = {
        hotbarSlotRequested: Fj.d.events.hotbarSlotRequested,
        hotbarScrolled: Fj.d.events.hotbarScrolled,
        numberKeyPressed: Fj.d.events.numberKeyPressed,
        shotDamageToShow: (0, KF.s)((FF => !0 === (0, NF.d)(FF, "showDamageAmounts")))
      },
      qj = {
        selectHotbarSlot: Fj.d.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: FF => {
          pj = FF
        }
      },
      gj = {
        momentumFrac: function() {
          var FF, jF, pF;
          const HF = (0, WF.i)(),
            oF = null === HF || void 0 === HF || null === (FF = HF.items.dz()) || void 0 === FF || null === (jF = FF.attributes) || void 0 === jF || null === (pF = jF.customAttributes) || void 0 === pF ? void 0 : pF.enchantments;
          if (null === HF) return Kj = Number.NEGATIVE_INFINITY, 0;
          const vF = performance.now();
          return 0 !== (DF.v.playerFlags(HF.api.apiView, 0) & DF.Vd.Breaking) && (Kj = vF), null === oF || void 0 === oF || !oF.Momentum || vF - Kj >= PF.e ? 0 : Math.max(0, DF.v.momentumFrac(HF.api.apiView, 0))
        }
      };
    var ij = pF(43355);
    const lj = {
      lobbyManage(FF) {
        var jF;
        null === (jF = (0, WF.i)()) || void 0 === jF || jF.send(LF.e.LobbyManage, FF)
      }
    };
    var sj = pF(1371),
      Zj = pF(38874),
      yj = pF(10338),
      Jj = pF(1866),
      Rj = pF(3518),
      Dj = pF(6076);
    let hj = !1;

    function bj(FF) {
      hj = FF
    }

    function Oj() {
      "inGame" !== dF.e.get("gameState") || (0, Jj.m)() || zF.l.Hq("ctrlCrouchWithoutFullscreen")
    }
    let Yj = !1;
    const Xj = {
        OpenEmoteWheel: () => {
          bj(!0), Yj = !0, queueMicrotask((() => {
            Yj && (Yj = !1, zF.l.Hq("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          zF.l.Hq("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, Zj.c)() || zF.l.Hq("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, Zj.c)() || zF.l.Hq("XKeyPressed")
        },
        CtrlCrouch: Oj,
        "primary-fire": () => {
          zF.l.Hq("mouseState", {
            Jt: sj.d.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          zF.l.Hq("mouseState", {
            Jt: sj.d.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          zF.l.Hq("mouseState", {
            Jt: sj.d.TouchDownLong,
            isDown: !0
          })
        }
      },
      Qj = {
        OpenEmoteWheel: () => {
          bj(!1), Yj ? (Yj = !1, (0, yj.d)() || zF.l.Hq("requestEmoteWheelHoldOpen")) : zF.l.Hq("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: Oj,
        "primary-fire": () => {
          zF.l.Hq("mouseState", {
            Jt: sj.d.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          zF.l.Hq("mouseState", {
            Jt: sj.d.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          zF.l.Hq("mouseState", {
            Jt: sj.d.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let mj = !1;

    function Ij() {
      mj || (mj = !0, (0, Dj.g)((FF => {
        if ((0, oF.b)()) return;
        const jF = (0, Dj.c)(FF) ? "primary-fire" : FF.action;
        var pF;
        if (FF.down) {
          if (0 === (FF.flags & Rj.c.Synthetic)) {
            var HF;
            null === (HF = Xj[jF]) || void 0 === HF || HF.call(Xj)
          }
        } else null === (pF = Qj[jF]) || void 0 === pF || pF.call(Qj)
      })))
    }
    var Mj = pF(344),
      Tj = pF(84),
      Lj = pF(29),
      xj = pF(43496),
      fj = pF(1518),
      aj = pF(3538);
    let Vj = !1;
    const Ej = {
      sendCodeCollab(FF) {
        var jF;
        null === (jF = (0, WF.i)()) || void 0 === jF || jF.send(LF.e.CodeCollab, (0, LF.s)(FF), (0, aj.e)(FF))
      }
    };
    var dj = pF(41506),
      nj = pF(10256);
    let Bj = null,
      Aj = !1,
      Uj = null;

    function ej() {
      return "inGame" === dF.e.get("gameState") && !(0, Zj.c)()
    }
    const Gj = {
        OpenInventory: FF => {
          (0, Jj.F)(FF, "inventory", (0, ij.j)())
        },
        OpenShop: FF => {
          Bj && ej() && (0, Jj.B)(FF, Mj.q.SHOP, !Bj.shopIsEmpty(RF.c.get("shopInfo")))
        },
        OpenLobbyLeaderboard: FF => {
          var jF, pF;
          ej() && (0, Jj.J)(FF, (0, dj.d)({
            lobbyLeaderboardInfo: RF.c.get("lobbyLeaderboardInfo"),
            lobbyManage: RF.c.get("lobbyManage")
          }), null !== (jF = null === (pF = Bj) || void 0 === pF ? void 0 : pF.getClientGameLeaderboardKey()) && void 0 !== jF ? jF : null)
        },
        OpenTasksAndLeaderboard: FF => {
          var jF;
          const pF = null === (jF = Bj) || void 0 === jF ? void 0 : jF.getClientGameMapKey();
          pF ? (0, Jj.L)(FF, !0, pF) : (0, Jj.F)(FF, "retentionFeatures", !(!RF.c.get("_tasks") && !RF.c.get("_availableLeaderboards")))
        },
        OpenInviteLink: FF => {
          (0, Jj.F)(FF, "inviteLink", Tj.featureFlags.canUseInviteLinks)
        },
        OpenCodeEditor: FF => {
          ej() && function(FF) {
            const jF = (0, WF.i)(),
              pF = null !== jF && void 0 !== jF && jF.isSessionLive ? jF.api : null,
              HF = pF ? pF.LJ(pF.localId) : null;
            (0, Jj.L)(FF, null !== HF && (0, aj.c)((0, fj.b)()), (() => {
              (0, aj.g)(HF)
            }))
          }(FF)
        },
        HideUi: () => {
          zF.l.Hq("showUi", !1)
        }
      },
      Sj = {
        HideUi: () => {
          zF.l.Hq("showUi", !0)
        }
      };

    function wj() {
      Aj || (Aj = !0, pF.e(184).then((() => pF(65661))).then((FF => {
        Bj = FF
      }), (FF => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", FF)
      })), (0, xj.x)((FF => {
        FF || !(0, xj.i)() || (0, Tj.isMobile)() || !Lj.j.getItem("disableFullscreen") || (0, Jj.i)() || dF.e.set({
          openEverythingMenuName: Mj.q.SETTINGS
        })
      })), (0, Dj.g)((FF => {
        let {
          action: jF,
          down: pF,
          press: HF
        } = FF;
        var vF, WF;
        (0, oF.b)() || (pF ? null === (vF = Gj[jF]) || void 0 === vF || vF.call(Gj, function(FF) {
          var jF;
          if (0 === FF || (null === (jF = Uj) || void 0 === jF ? void 0 : jF.press) !== FF) {
            const jF = {
              press: FF,
              event: (0, nj.e)("inputAction")
            };
            Uj = jF, queueMicrotask((() => {
              Uj === jF && (Uj = null)
            }))
          }
          return Uj.event
        }(HF)) : null === (WF = Sj[jF]) || void 0 === WF || WF.call(Sj))
      })))
    }
    var cj = pF(41428),
      uj = pF(41415),
      rj = pF(41410);
    const kj = {
      completeTask(FF) {
        var jF;
        null === (jF = (0, WF.i)()) || void 0 === jF || jF.send(LF.e.CompleteTask, (0, LF.t)(FF))
      },
      setServerCookie(FF) {
        var jF;
        let {
          key: pF,
          value: HF
        } = FF;
        null === (jF = (0, WF.i)()) || void 0 === jF || jF.send(LF.e.GeneralCookieSet, (0, LF.z)({
          nC: pF,
          BC: HF
        }))
      },
      achievementRequest(FF) {
        var jF;
        null === (jF = (0, WF.i)()) || void 0 === jF || jF.send(LF.e.AchievementRequest, (0, LF.h)(JSON.stringify(FF)))
      },
      answerUiRequest(FF) {
        var jF;
        let {
          id: pF,
          tC: HF
        } = FF;
        null === (jF = (0, WF.i)()) || void 0 === jF || jF.send(LF.e.UiRequestResp, (0, LF.$)({
          Mt: pF,
          Tt: HF,
          Lt: 5
        }))
      },
      chooseRewardedAd(FF) {
        var jF;
        let {
          id: pF,
          tC: HF
        } = FF;
        null === (jF = (0, WF.i)()) || void 0 === jF || jF.send(LF.e.UiRequestResponded, (0, LF._)({
          id: pF,
          tC: HF
        }))
      },
      requestLeaderboard(FF) {
        var jF;
        let {
          category: pF,
          timeframe: HF,
          seeTop: oF
        } = FF;
        null === (jF = (0, WF.i)()) || void 0 === jF || jF.send(LF.e.LeaderboardRequest, {
          category: pF,
          timeframe: HF,
          seeTop: oF
        })
      }
    };
    let Pj = !1;
    const Nj = JF.i.yy / 2,
      Fp = [Nj, -Nj, -Nj, -Nj, Nj, Nj, -Nj, Nj],
      jp = [0, 0, 0];

    function pp(FF, jF, pF) {
      for (let HF = 0; HF < FF.length; HF += 2)
        if (FF[HF] === jF && FF[HF + 1] === pF) return !0;
      return !1
    }
    const Hp = {
      blocksStandingOn: function() {
        const FF = (0, WF.i)();
        if (null === FF) return [];
        const {
          api: jF,
          chunks: pF,
          tables: HF
        } = FF;
        if (!jF.readPosition(jF.localId, jp)) return [];
        const [oF, vF, tF] = jp, KF = Math.ceil(vF) - 1, zF = [], CF = [];
        for (let WF = 0; WF < Fp.length; WF += 2) {
          const FF = oF + Fp[WF],
            jF = tF + Fp[WF + 1];
          if (Number.isInteger(FF) || Number.isInteger(jF)) continue;
          const vF = Math.floor(FF),
            qF = Math.floor(jF);
          if (pp(CF, vF, qF)) continue;
          const gF = pF.Qt(vF, KF, qF);
          HF.isSolidBlockId(gF) && (CF.push(vF, qF), zF.push(HF.nameOfId(gF)))
        }
        return zF
      },
      dropAhead: function() {
        const FF = (0, WF.i)();
        return null !== FF && 0 !== (DF.v.playerFlags(FF.api.apiView, 0) & DF.Vd.DropAhead)
      }
    };
    var op = pF(39283),
      vp = pF(41483),
      Wp = pF(36199),
      tp = pF(1571),
      Kp = pF(43420);
    const zp = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      Cp = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function qp() {
      const FF = new Set;
      return {
        add: jF => (FF.add(jF), () => {
          FF.delete(jF)
        }),
        fire() {
          for (const jF of FF) jF()
        }
      }
    }
    const gp = Object.freeze([]);

    function ip(FF, jF) {
      let pF, {
        rereads: HF,
        followLocalId: oF
      } = jF;
      const WF = () => (pF = (0, kF.k)(pF, FF()), pF);
      return {
        current: WF,
        watch(FF) {
          const jF = (0, lF.c)((jF => {
            HF(jF) && FF(WF())
          }));
          if (!oF) return jF;
          let pF = (0, iF.d)();
          const tF = (0, vF.x)((() => {
            const jF = (0, iF.d)();
            jF !== pF && (pF = jF, FF(WF()))
          }));
          return () => {
            jF(), tF()
          }
        }
      }
    }
    const lp = {
        players: ip((function() {
          const FF = lF.d.ids(),
            jF = {};
          for (const vF of FF) {
            var pF, HF, oF;
            jF[vF] = {
              name: null !== (pF = lF.d.getName(vF)) && void 0 !== pF ? pF : null,
              ranks: null !== (HF = lF.d.getSetting(vF, "ranks")) && void 0 !== HF ? HF : gp,
              cosmetics: null !== (oF = (0, lF.e)(vF)) && void 0 !== oF ? oF : null
            }
          }
          return {
            ids: FF,
            byId: jF,
            localId: (0, iF.d)()
          }
        }), {
          rereads: FF => "roster" !== FF.kind || FF.members || FF.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: ip((function() {
          const FF = {};
          for (const oF of lF.d.ids()) {
            var jF, pF, HF;
            FF[oF] = {
              colour: null !== (jF = lF.d.getSetting(oF, "colorInLobbyLeaderboard")) && void 0 !== jF ? jF : null,
              values: null !== (pF = lF.d.getSetting(oF, "lobbyLeaderboardValues")) && void 0 !== pF ? pF : null,
              tags: null !== (HF = lF.d.getSetting(oF, "lobbyLeaderboardTags")) && void 0 !== HF ? HF : null
            }
          }
          return FF
        }), {
          rereads: function(FF) {
            if ("roster" !== FF.kind) return "reset" === FF.kind;
            const {
              members: jF,
              settings: pF
            } = FF;
            return jF || pF.has("colorInLobbyLeaderboard") || pF.has("lobbyLeaderboardValues") || pF.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      sp = {
        cosmeticsUpdated: {
          watch: FF => (0, lF.c)((jF => {
            if ("cosmetics" !== jF.kind) return;
            const pF = (0, iF.d)();
            FF(jF.updates.map((FF => {
              let {
                av: jF,
                Vv: HF,
                Ev: oF
              } = FF;
              return {
                local: jF === pF,
                Vv: HF,
                Ev: oF
              }
            })))
          }))
        }
      };
    var Zp = pF(4240),
      yp = pF(2007),
      Jp = pF(708),
      Rp = pF(43554);
    let Dp = !1,
      hp = null;
    const bp = {
      setShopOpen(FF) {
        var jF;
        null === (jF = (0, WF.i)()) || void 0 === jF || jF.send(LF.e.ShopMenuChanged, (0, LF.T)(FF))
      },
      buyShopItem(FF) {
        var jF;
        let {
          categoryKey: pF,
          itemKey: HF,
          userInput: oF
        } = FF;
        null === (jF = (0, WF.i)()) || void 0 === jF || jF.send(LF.e.ItemBought, {
          categoryKey: pF,
          itemKey: HF,
          shopVersion: RF.c.get("_shopVersion"),
          userInput: oF
        })
      }
    };
    let Op = !1;
    var Yp = pF(6085);
    const Xp = Rj.u.LookFrozen | Rj.u.ClicksSuppressed;

    function Qp(FF, jF) {
      var pF;
      null !== (pF = (0, WF.i)()) && void 0 !== pF && pF.send(FF, jF) || console.warn(`[bloxd-wasm-client] message ${FF} not sent: no live game or the core's command ring is full`)
    }(0, sF.m)(TF.eb, (FF => {
      const jF = (0, xF.f)(TF.eb, FF);
      void 0 !== jF && zF.l.Hq("setDiscordReportKey", jF)
    }));
    const mp = {
      ignorePlayer(FF) {
        Qp(LF.e.IgnoreUser, (0, LF.D)({
          uC: FF
        }))
      },
      reportPlayer(FF) {
        let {
          playerId: jF,
          chatMsgId: pF,
          contextChatMsgIds: HF,
          policy: oF,
          details: vF
        } = FF;
        Qp(LF.e.UserReport, (0, LF.mb)({
          TC: jF,
          xC: pF,
          policy: oF,
          Vz: vF,
          fC: HF
        }))
      },
      reportWorldCodeChat(FF) {
        let {
          chatMsgId: jF,
          policy: pF,
          details: HF
        } = FF;
        Qp(LF.e.UserReport, (0, LF.mb)({
          TC: "",
          xC: jF,
          policy: pF,
          Vz: HF,
          fC: []
        }))
      },
      requestDiscordReportKey(FF) {
        Qp(LF.e.ReqDiscordReportKey, (0, LF.O)(FF))
      },
      reportLobbyOrGame(FF) {
        let {
          target: jF,
          policy: pF,
          details: HF
        } = FF;
        "customGame" === jF ? Qp(LF.e.CustomGameReport, (0, LF.w)({
          policy: pF,
          Vz: HF
        })) : Qp(LF.e.LobbyReport, (0, LF.G)({
          policy: pF,
          Vz: HF
        }))
      },
      updateMyCosmetic(FF) {
        Qp(LF.e.UpdateMyCosmetic, (0, LF.ib)(FF))
      },
      holdEmoteWheel(FF) {
        !FF || hj ? (0, Yp.j)(Xp, FF ? Xp : 0) : zF.l.Hq("requestEmoteWheelHoldRelease")
      }
    };
    var Ip = pF(43643),
      Mp = pF(10797),
      Tp = pF(42201);
    const Lp = [0, 0, 0],
      xp = [0, 0, 0],
      fp = [0, 0, 0],
      ap = {
        blockAtViewPoint(FF) {
          let {
            x: jF,
            y: pF
          } = FF;
          const HF = (0, WF.i)();
          if (null === HF || void 0 === HF || !HF.renderFrame.hasView) return null;
          const {
            renderFrame: oF,
            clientApi: vF,
            api: tF
          } = HF;
          let KF = 0;
          return (0, Tp.h)(((FF, jF, pF) => (KF = vF.getBlockId(FF, jF, pF), 0 !== KF)), oF.cameraPosition, (0, Tp.l)((FF => DF.v.viewProj(tF.apiView, 0, FF)), jF, pF, Lp), Tp.d, xp, fp) ? {
            pos: [xp[0], xp[1], xp[2]],
            normal: [fp[0], fp[1], fp[2]],
            name: (0, Mp.f)(KF)
          } : null
        }
      },
      Vp = {
        setBlockHighlight(FF) {
          var jF;
          null === (jF = (0, WF.i)()) || void 0 === jF || jF.setBlockHighlight(FF)
        }
      };
    var Ep = pF(2233),
      dp = pF(38809),
      np = pF(43534),
      Bp = pF(43648),
      Ap = pF(2263),
      Up = pF(242);
    const ep = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      Gp = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * ep.fallbackRem,
        asked: new Set
      },
      Sp = 2e3,
      wp = 4;
    let cp = [],
      rp = !1,
      kp = !1,
      Pp = !1;
    const Np = new Set,
      FH = [];
    let jH = 0,
      pH = null;

    function HH() {
      return rp && (0, dp.m)()
    }

    function oH() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HF.gameBridge.latest("inventory");
      if (Pp && !kp) {
        for (const pF of FF.player) {
          var jF;
          if (null !== pF) vH(null !== (jF = pF.icon) && void 0 !== jF ? jF : pF.name, ep)
        }
        for (const FF of [...DF.N, ...cp]) vH(FF, Gp);
        tH()
      }
    }

    function vH(FF, jF) {
      jF.asked.has(FF) || Np.has(FF) || ("model" === HF.gameBridge.lookup("itemIcon", FF).kind ? (jF.asked.add(FF), FH.push({
        name: FF,
        slot: jF
      })) : Np.add(FF))
    }

    function WH(FF) {
      cp = FF, oH()
    }

    function tH() {
      !Pp || kp || null !== pH || 0 === FH.length || jH >= wp || (pH = (0, Up.d)((() => {
        pH = null;
        const FF = FH.shift();
        void 0 !== FF && Pp && (jH++, async function(FF, jF) {
          var pF, oF;
          if (await (0, dp.t)(), !Pp) return void jF.asked.delete(FF);
          if (!(0, dp.m)()) return void(kp = !0);
          const vF = window.devicePixelRatio,
            WF = null !== (pF = null === (oF = document.querySelector(jF.icon)) || void 0 === oF ? void 0 : oF.getBoundingClientRect().width) && void 0 !== pF ? pF : 0,
            tF = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            KF = Math.round((WF > 0 ? WF : jF.fallbackRem * tF) * vF);
          try {
            await HF.gameBridge.query("blockIcon", {
              name: FF,
              size: KF,
              lineWidth: (0, Ap.d)(vF)
            }) || jF.asked.delete(FF)
          } catch {
            jF.asked.delete(FF)
          }
        }(FF.name, FF.slot).finally((() => {
          jH--, tH()
        })), tH())
      }), {
        timeoutMs: Sp
      }))
    }
    var KH = pF(5654),
      zH = pF(5622),
      CH = pF(43657),
      qH = pF(4842),
      gH = pF(4848);
    let iH = null,
      lH = null;

    function sH(FF) {
      const jF = FF.startsWith(gH.n),
        [pF, HF = pF, oF = pF] = (jF ? FF.slice(gH.n.length) : FF).split(gH.l);
      return {
        top: pF,
        left: HF,
        right: oF,
        half: jF
      }
    }

    function ZH(FF) {
      const jF = null === iH ? void 0 : (0, qH.e)(FF),
        pF = void 0 === jF ? 0 : iH.codes[jF];
      return 0 === pF ? void 0 : iH.pool[pF - 1]
    }
    var yH = pF(4835),
      JH = pF(5611),
      RH = pF(5651),
      DH = pF(38414),
      hH = pF(38416);
    const bH = "item:";
    let OH = null,
      YH = null,
      XH = null,
      QH = null,
      mH = !1,
      IH = !1;

    function MH() {
      return IH || (IH = !0, (0, RH.l)().then((FF => {
        FF && (0, Ep.b)()
      }))), XH ??= Promise.all([(0, yH.e)(), (lH ??= pF.e(1).then((() => pF(65678))).then((FF => {
        let {
          BLOCK_FACE_RUNS: jF,
          BLOCK_FACES: pF,
          MAX_FACE_ITEM_ID: HF
        } = FF;
        iH = {
          codes: (0, gH.z)(jF, HF + 1),
          pool: pF.split(gH.s).map(sH)
        }
      }), (FF => {
        throw lH = null, FF
      })), lH), (0, hH.h)(), pF.e(236).then((() => pF(36058)))]).then((FF => {
        let [, , jF, pF] = FF;
        jF.followBundledTextures(), OH = jF, YH = pF, (0, Ep.b)()
      }), (FF => {
        XH = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", FF)
      })), XH
    }

    function TH(FF) {
      var jF, pF;
      return null !== (jF = null === (pF = (0, DH.i)()) || void 0 === pF ? void 0 : pF.textureUrl(FF)) && void 0 !== jF ? jF : OH.itemSpriteUrl(FF)
    }

    function LH(FF) {
      var jF, pF;
      return null !== (jF = null === (pF = (0, DH.i)()) || void 0 === pF ? void 0 : pF.textureUrl(FF)) && void 0 !== jF ? jF : OH.blockTextureUrl(FF)
    }

    function xH(FF) {
      var jF;
      return null !== (jF = (0, yH.c)(FF)) && void 0 !== jF ? jF : FF
    }

    function fH(FF, jF) {
      var pF, HF, oF;
      return null !== (pF = null !== (HF = null !== (oF = LH(FF)) && void 0 !== oF ? oF : null === jF || void 0 === jF ? void 0 : jF.rotated[FF]) && void 0 !== HF ? HF : null === jF || void 0 === jF ? void 0 : jF.animated[FF]) && void 0 !== pF ? pF : OH.notFoundUrl()
    }

    function aH(FF) {
      return void 0 !== (0, qH.e)(FF) ? FF : /^[1-9][0-9]*$/.test(FF) ? (0, qH.g)(Number(FF)) : void 0
    }

    function VH(FF) {
      var jF;
      if (FF.startsWith(bH)) {
        var pF;
        const jF = (0, yH.c)(FF.slice(5));
        return null !== (pF = void 0 === jF ? null : TH(jF)) && void 0 !== pF ? pF : OH.notFoundUrl()
      }
      return null !== (jF = OH.particleUrl(FF)) && void 0 !== jF ? jF : OH.notFoundUrl()
    }

    function EH(FF, jF) {
      return "StairsBlock" === FF ? FF : jF ? "SlabBlock" : "CubeBlock"
    }
    const dH = {
        async blockIcon(FF) {
          var jF;
          let {
            name: HF,
            size: oF,
            lineWidth: vF
          } = FF;
          await MH();
          const WF = null !== (jF = aH(HF)) && void 0 !== jF ? jF : HF,
            tF = (0, RH.f)(WF, oF, vF);
          if (null !== tF) return tF;
          const KF = ZH(WF),
            zF = (0, qH.e)(WF),
            CF = void 0 === zF || null === YH ? void 0 : YH.itemTypeNameOf(zF);
          if (null === OH || void 0 === KF) return "";
          const qF = [KF.top, KF.left, KF.right].some((FF => null === LH(FF))),
            gF = qF ? await (QH ??= pF.e(249).then((() => pF(36255))).then((FF => (mH && (mH = !1, (0, Ep.b)()), {
              rotated: FF.rotatedBlockTextures,
              animated: FF.animatedBlockTextures
            })), (FF => (QH = null, mH = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", FF), null))), QH) : null;
          if (qF && null === gF) return "";
          const iF = {
              top: fH(KF.top, gF),
              left: fH(KF.left, gF),
              right: fH(KF.right, gF),
              itemType: EH(CF, KF.half)
            },
            lF = (0, DH.f)(),
            sF = 0 === lF ? WF : `${WF}#${lF}`;
          return (await (0, JH.d)()).drawBlockIconUrl(sF, oF, vF, (() => iF))
        }
      },
      nH = {
        itemIcon: function(FF) {
          var jF, pF, oF, vF;
          if (null === OH) return MH(), HF.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(FF);
          if ((0, zH.k)(FF)) return {
            kind: "icon",
            url: null !== (pF = null !== (oF = null === (vF = (0, DH.i)()) || void 0 === vF ? void 0 : vF.textureUrl(FF)) && void 0 !== oF ? oF : OH.ingameIconUrl(FF)) && void 0 !== pF ? pF : OH.notFoundUrl()
          };
          if (FF.startsWith(zH.d)) return {
            kind: "icon",
            url: VH(FF.slice(zH.d.length))
          };
          if (0 === (0, qH.j)()) return (0, CH.e)(), HF.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(FF);
          const WF = null !== (jF = aH(FF)) && void 0 !== jF ? jF : FF,
            tF = (0, qH.e)(WF),
            KF = void 0 === tF ? void 0 : YH.itemTypeNameOf(tF);
          if (void 0 !== ZH(WF)) return {
            kind: "drawnBlock"
          };
          const zF = function(FF) {
            var jF;
            return null !== (jF = TH(xH(FF))) && void 0 !== jF ? jF : OH.notFoundUrl()
          }(WF);
          if ((0, RH.j)(WF) && ! function(FF) {
              const jF = (0, DH.i)();
              return null !== jF && (null !== jF.textureUrl(xH(FF)) || (0, RH.e)(FF).some((FF => null !== jF.modelUrl(FF))))
            }(WF)) return {
            kind: "model",
            url: zF,
            drawn: (0, RH.i)(WF)
          };
          if ("Gun" === KF) return {
            kind: "gun",
            url: zF
          };
          if (void 0 !== tF && "GrayscaleArmour" === YH.itemTypeOf(tF) || Object.hasOwn(KH.c, WF)) {
            var CF;
            const jF = null !== (CF = (0, KH.d)(FF)) && void 0 !== CF ? CF : (0, KH.d)(WF);
            if (jF) return {
              kind: "item",
              url: zF,
              tint: jF
            }
          }
          return {
            kind: "item",
            url: zF
          }
        },
        hasIcon: function(FF) {
          return void 0 !== aH(FF) || (0, zH.k)(FF) || FF.startsWith(zH.d)
        },
        isItemName: function(FF) {
          return void 0 !== aH(FF)
        }
      };

    function BH() {
      (0, HF.installPageSources)({
        commands: {
          ...HF.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: np.o,
          prewarmCreativeIcons: WH
        },
        queries: dH,
        lookups: {
          ...HF.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...nH,
          dJ: np.f,
          drawCallStats: Bp.h,
          iconsDrawAhead: HH
        }
      }), (0, Ep.b)(), MH(), (0, Tj.isWebKit)() || (0, dp.t)(), rp || (rp = !0, zF.l.subscribe("gameJoined", (() => {
        var FF;
        Pp = !1, null === (FF = pH) || void 0 === FF || FF(), pH = null;
        for (const {
            name: jF,
            slot: pF
          }
          of FH.splice(0)) pF.asked.delete(jF)
      })), zF.l.subscribe("gamePlayable", (() => {
        Pp = !0, oH()
      })), HF.gameBridge.subscribe("inventory", oH), HF.gameBridge.subscribe("itemIconsVersion", (() => {
        Np.clear(), oH()
      })))
    }
    var AH = pF(640),
      UH = pF(42209);

    function eH(FF) {
      if (null === FF || void 0 === FF || !FF.isCoreRunning) return null;
      const {
        api: jF,
        chunks: pF,
        items: HF,
        tables: oF
      } = FF;
      return {
        playerFeet() {
          const FF = jF.LJ(jF.localId);
          return null !== FF && void 0 !== FF && FF.every(Number.isFinite) ? FF : null
        },
        chunkBlocks: FF => pF.isLoaded(FF[0], FF[1], FF[2]) ? (FF, jF, HF) => pF.Qt(FF, jF, HF) : null,
        blockName: FF => oF.nameOfId(FF),
        inventory: () => ({
          slots: HF.playerItems().map((FF => FF ? {
            name: FF.name,
            amount: FF.amount
          } : null)),
          heldSlot: HF.selectedSlot
        }),
        nearby() {
          const pF = [];
          for (let oF = 0; oF < jF.idStr.length; oF++) {
            var HF;
            const vF = jF.idStr[oF],
              WF = jF.serverIds[oF],
              tF = jF.kinds[oF];
            if (null === vF || jF.isLocal(WF) || tF >>> DF.d !== DF.r.Lifeform) continue;
            const KF = jF.LJ(WF),
              zF = AH.h[tF & DF.f];
            KF && void 0 !== zF && pF.push({
              kind: "Player" === zF ? "player" : zF,
              name: null !== (HF = FF.clientApi.getEntityName(vF)) && void 0 !== HF ? HF : null,
              position: KF
            })
          }
          return pF
        },
        droppedItems() {
          let FF = 0;
          for (let pF = 0; pF < jF.idStr.length; pF++) null !== jF.idStr[pF] && jF.kinds[pF] >>> DF.d === DF.r.Item && FF++;
          return FF
        }
      }
    }
    const GH = {
        worldCodeAiChunk: FF => Promise.resolve((0, UH.c)(eH((0, WF.i)()), FF)),
        worldCodeAiGameState: () => Promise.resolve((0, UH.g)(eH((0, WF.i)())))
      },
      SH = function(FF) {
        const jF = qp(),
          HF = qp(),
          oF = new Set,
          vF = new Set,
          WF = () => {
            var jF, pF;
            return null !== (jF = null === (pF = FF.runtime()) || void 0 === pF ? void 0 : pF.currentViewer) && void 0 !== jF ? jF : null
          };
        let tF = null,
          KF = null;
        const CF = (FF, jF) => ({
            current: FF,
            watch(pF) {
              let HF = FF();
              return jF.add((() => {
                const jF = FF();
                jF !== HF && (HF = jF, pF(jF))
              }))
            }
          }),
          gF = FF => ({
            watch: jF => (FF.add(jF), () => {
              FF.delete(jF)
            })
          }),
          iF = FF => {
            const jF = WF(),
              pF = null === jF || void 0 === jF ? void 0 : jF.view;
            jF && pF && jF.seek(Math.max(0, Math.min(pF.totalTicks - 1, pF.Mq + FF * qF.Hd)))
          },
          lF = {
            replay: CF((() => {
              var FF;
              const jF = WF(),
                pF = null !== (FF = null === jF || void 0 === jF ? void 0 : jF.view) && void 0 !== FF ? FF : null;
              return null === jF || null === pF || pF.state === qF.qd.None ? (tF = null, null) : (tF = (0, kF.k)(tF, {
                id: jF.id,
                Mq: pF.Mq,
                totalTicks: pF.totalTicks,
                NZ: qF.Hd,
                playing: pF.state === qF.qd.Playing,
                speed: pF.speed,
                cameraMode: pF.cameraMode,
                freecam: "freecam" === pF.cameraMode
              }), tF)
            }), jF),
            replayEdits: CF((() => {
              var FF;
              const jF = WF(),
                pF = null !== (FF = null === jF || void 0 === jF ? void 0 : jF.view) && void 0 !== FF ? FF : null;
              return null === jF || null === pF || pF.state === qF.qd.None ? (KF = null, null) : (KF = (0, kF.k)(KF, {
                cameraKeyframes: [...jF.keyframes],
                playbackMark: pF.mark,
                fileName: jF.fileName,
                unsavedChanges: jF.unsavedChanges,
                suggestSaveAs: jF.suggestSaveAs
              }), KF)
            }), jF),
            replayRecorder: CF((() => {
              var jF, pF;
              return null !== (jF = null === (pF = FF.runtime()) || void 0 === pF ? void 0 : pF.recorder.current) && void 0 !== jF ? jF : Kp.b.states.replayRecorder.current()
            }), HF),
            replayVideoExporting: {
              current: vp.b,
              watch: FF => (0, zF.p)("replayViewer|videoExportChanged", (() => {
                FF((0, vp.b)())
              }))
            }
          },
          sF = {
            replayUiActionRequested: gF(vF),
            replayViewerRequested: gF(oF)
          },
          ZF = FF => {
            for (const jF of oF) jF(FF)
          },
          yF = () => {
            var HF;
            !0 === (null === (HF = WF()) || void 0 === HF ? void 0 : HF.isOpen) && Promise.all([pF.e(119), pF.e(83)]).then((() => pF(65664))).then((pF => {
              let {
                startWasmReplayVideoExport: HF
              } = pF;
              return HF({
                viewer: WF,
                canvas: () => {
                  var jF, pF;
                  return null !== (jF = null === (pF = FF.canvas) || void 0 === pF ? void 0 : pF.call(FF)) && void 0 !== jF ? jF : null
                },
                watchViewer: jF.add,
                requestViewer: ZF
              })
            }), (FF => {
              console.error("Couldn't load the video export", FF), tp.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((FF => {
              console.error("The video export failed", FF)
            }))
          },
          JF = {
            replayAction(FF) {
              if ((0, vp.b)()) return;
              const jF = WF();
              switch (FF) {
                case "replaySkipBack":
                  iF(-1);
                  break;
                case "replaySkipForward":
                  iF(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== jF && void 0 !== jF && jF.view && jF.setSpeed((0, op.j)(jF.view.speed, "replaySpeedUp" === FF ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === jF || void 0 === jF || jF.addKeyframe()
              }
            },
            setReplayPlaying(FF) {
              var jF, pF;
              (0, vp.b)() || (FF ? null === (jF = WF()) || void 0 === jF || jF.play() : null === (pF = WF()) || void 0 === pF || pF.pause())
            },
            seekReplay(FF) {
              var jF;
              let {
                Mq: pF,
                ignorePlaybackMark: HF
              } = FF;
              null === (jF = WF()) || void 0 === jF || jF.seek(pF, null !== HF && void 0 !== HF && HF)
            },
            setReplayCameraMode(FF) {
              var jF;
              null === (jF = WF()) || void 0 === jF || jF.setCameraMode(FF)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(FF) {
              var jF;
              null === (jF = WF()) || void 0 === jF || jF.setKeyframe(FF)
            },
            moveReplayCameraKeyframe(FF) {
              var jF;
              let {
                from: pF,
                to: HF
              } = FF;
              null === (jF = WF()) || void 0 === jF || jF.moveKeyframe(pF, HF)
            },
            deleteReplayCameraKeyframes(FF) {
              var jF;
              let {
                start: pF,
                end: HF
              } = FF;
              null === (jF = WF()) || void 0 === jF || jF.deleteKeyframes(pF, HF)
            },
            setReplayPlaybackMark(FF) {
              var jF;
              null === (jF = WF()) || void 0 === jF || jF.setMark(FF)
            },
            cropReplay(FF) {
              var jF, pF;
              let {
                start: HF,
                end: oF
              } = FF;
              return !(0, vp.b)() && (null !== (jF = null === (pF = WF()) || void 0 === pF ? void 0 : pF.crop(HF, oF)) && void 0 !== jF && jF)
            },
            holdReplayForShaderPackFailure(FF) {
              const jF = WF();
              jF && (jF.holdForShaderPackFailure(), function(FF) {
                Promise.resolve().then((() => pF(4088))).then((jF => {
                  let {
                    shaderPackPage: pF
                  } = jF;
                  pF.block(FF)
                })).catch((FF => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", FF)
                }))
              }(FF))
            },
            exportReplayVideo() {
              yF()
            },
            toggleRecording() {
              var jF;
              null === (jF = FF.runtime()) || void 0 === jF || jF.recorder.toggleRecording()
            },
            saveClip() {
              var jF;
              null === (jF = FF.runtime()) || void 0 === jF || jF.recorder.saveClip()
            },
            setRecorderPrefs(jF) {
              var pF;
              let {
                clipping: HF,
                clipSeconds: oF
              } = jF;
              null === (pF = FF.runtime()) || void 0 === pF || pF.recorder.setPrefs(HF, oF)
            },
            setReplayViewerOpen(jF) {
              var pF;
              (0, Zj.e)(jF) && (null === (pF = FF.runtime()) || void 0 === pF || pF.recorder.viewerShown(jF))
            },
            recordFlyingMiddleText(jF) {
              var pF;
              let {
                content: HF,
                SF: oF,
                angle: vF,
                wF: WF
              } = jF;
              null === (pF = FF.runtime()) || void 0 === pF || pF.recorder.recordFlyingText(JSON.stringify(HF), oF, vF, WF)
            },
            dragReplayCamera(jF) {
              var pF;
              let {
                dx: HF,
                dy: oF
              } = jF;
              null === (pF = FF.freecam()) || void 0 === pF || pF.drag(HF, oF)
            },
            moveReplayFreecam(jF) {
              var pF;
              null === (pF = FF.freecam()) || void 0 === pF || pF.move(jF)
            },
            holdReplayFreecamVertical(jF) {
              var pF;
              let {
                action: HF,
                dz: oF
              } = jF;
              null === (pF = FF.freecam()) || void 0 === pF || pF.holdVertical(HF, oF)
            }
          },
          RF = FF => {
            var jF;
            const pF = WF(),
              HF = null !== (jF = null === pF || void 0 === pF ? void 0 : pF.view) && void 0 !== jF ? jF : null;
            zp.has(FF) ? (FF => {
              for (const jF of vF) jF(FF)
            })(FF) : Cp.has(FF) ? JF.replayAction(FF) : "replayPlayPause" === FF ? pF && HF && HF.state !== qF.qd.None && JF.setReplayPlaying(HF.state !== qF.qd.Playing) : "replayChangeCameraMode" === FF ? null === pF || void 0 === pF || pF.cycleCameraMode() : "replayExit" === FF ? !0 === (null === pF || void 0 === pF ? void 0 : pF.inPlayback) && (0, fj.i)((0, Wp.i)()) : "replayExportVideo" === FF && yF()
          };
        let DF = !1;
        return {
          states: lF,
          events: sF,
          commands: JF,
          lookups: {
            replayCamera() {
              var jF, pF, HF;
              return !0 !== (null === (jF = WF()) || void 0 === jF ? void 0 : jF.isOpen) ? null : null !== (pF = null === (HF = FF.cameraView) || void 0 === HF ? void 0 : HF.call(FF)) && void 0 !== pF ? pF : null
            },
            leaveGameReloadsPage() {
              var FF;
              return !0 === (null === (FF = WF()) || void 0 === FF ? void 0 : FF.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var FF;
              const pF = !0 === (null === (FF = WF()) || void 0 === FF ? void 0 : FF.inPlayback);
              pF !== DF && (DF = pF, zF.l.Hq("connectedGameChanged")), jF.fire()
            },
            recorderChanged: HF.fire,
            keyDown: FF => {
              var jF;
              switch (FF) {
                case "recordGame":
                  return void JF.toggleRecording();
                case "recordClip":
                  return void((0, Zj.c)() || JF.saveClip())
              }(0, vp.b)() || ("replayViewerOpen" !== FF ? FF.startsWith("replay") && ((0, Zj.c)() || !0 === (null === (jF = WF()) || void 0 === jF ? void 0 : jF.inPlayback)) && RF(FF) : ZF("toggle"))
            }
          }
        }
      }({
        runtime: oF.n,
        cameraView: () => {
          var FF;
          const jF = null === (FF = (0, WF.i)()) || void 0 === FF ? void 0 : FF.renderFrame;
          if (!jF) return null;
          const [pF, HF, oF] = jF.cameraPosition, [vF, tF, KF] = jF.cameraDirection;
          return {
            position: [pF, HF, oF],
            direction: [vF, tF, KF]
          }
        },
        canvas: () => {
          var FF, jF, pF;
          return null !== (FF = null === (jF = (pF = (0, vF.H)()).canvas) || void 0 === jF ? void 0 : jF.call(pF)) && void 0 !== FF ? FF : null
        },
        freecam: oF.j
      }),
      wH = {
        states: {
          ...zj,
          ...ij.i,
          ...SH.states,
          ...lp,
          ...AF
        },
        events: {
          ...Cj,
          ...ZF,
          ...ij.f,
          ...QF.e,
          ...Ip.e,
          ...SH.events,
          ...sp,
          ...XF.k
        },
        commands: {
          ...YF,
          ...qj,
          ...yF,
          ...ij.c,
          ...kj,
          ...mp,
          ...XF.g,
          ...Ej,
          ...SH.commands,
          ...bp,
          ...UF,
          ...Vp,
          ...lj
        },
        queries: {
          ...ij.g,
          ...GH
        },
        lookups: {
          ...gj,
          ...aF,
          ...Ip.h,
          ...SH.lookups,
          ...OF,
          ...Hp,
          ...ap,
          ...eF
        }
      };

    function cH() {
      (0, tF.i)(sF.n), (0, oF.p)(SH.feed), (0, QF.h)(), Pj || (Pj = !0, (0, sF.m)(TF.i, (FF => {
        const jF = (0, xF.f)(TF.i, FF);
        "string" === typeof jF && Promise.resolve().then((() => pF(5250))).then((FF => {
          let {
            onCosmeticPackGranted: pF
          } = FF;
          pF(jF)
        }))
      })), (0, sF.m)(TF.$, (FF => {
        const jF = (0, xF.f)(TF.$, FF);
        "number" === typeof jF && zF.l.Hq("serverUpdating", Date.now() + jF, !0)
      })), (0, sF.m)(TF.H, (FF => {
        const jF = (0, xF.f)(TF.H, FF);
        if ((0, xF.b)(jF)) {
          const {
            kj: FF,
            Pj: pF
          } = jF;
          (0, uj.b)({
            kj: "string" === typeof FF ? FF : null,
            Pj: "string" === typeof pF ? pF : null
          })
        }
      })), (0, sF.m)(CF.mc.NewUiRequest, (FF => {
        const jF = (0, xF.i)(FF);
        (0, xF.b)(jF) && "number" === typeof jF.id && (0, xF.b)(jF.clientParameters) && (0, rj.c)(jF.id, jF.clientParameters)
      })), (0, sF.m)(TF.U, (FF => {
        const jF = (0, xF.f)(TF.U, FF);
        "number" === typeof jF && (0, rj.d)(jF)
      })), (0, sF.i)(rj.b), (0, sF.m)(CF.mc.UiRequestPopup, (FF => {
        const jF = (0, xF.i)(FF);
        if ((0, xF.b)(jF) && "number" === typeof jF.id && ("string" === typeof jF.text || (0, xF.b)(jF.text) && "string" === typeof jF.text.translationKey)) {
          const FF = jF.id;
          (0, rj.f)(FF, jF.text, !0 === jF.destructive, (jF => {
            kj.answerUiRequest({
              id: FF,
              tC: jF
            })
          }))
        }
      })), (0, sF.m)(CF.mc.TopRightHelper, (FF => {
        const jF = (0, xF.i)(FF);
        void 0 !== jF && zF.l.Hq("TopRightHelper", jF, !0)
      })), (0, sF.m)(CF.mc.TaskProgress, (FF => {
        const jF = (0, xF.i)(FF);
        (0, xF.b)(jF) && "string" === typeof jF.taskId && "number" === typeof jF.progress && (0, cj.b)({
          taskId: jF.taskId,
          progress: jF.progress
        })
      }))), Op || (Op = !0, (0, sF.m)(TF.n, (FF => {
        const jF = (0, xF.f)(TF.n, FF);
        (0, xF.b)(jF) && zF.l.Hq("showShopFromServer", {
          toggle: jF.fF,
          aF: jF.aF
        }, !0)
      })), (0, sF.m)(CF.mc.OverShopInfo, (FF => {
        const jF = (0, xF.i)(FF);
        (0, xF.b)(jF) && zF.l.Hq("overShopInfo", jF.info, !0)
      })), (0, sF.m)(CF.mc.ShowShopTutorial, (() => {
        zF.l.Hq("showShopTutorial", null, !0)
      }))), Dp || (Dp = !0, (0, sF.e)((() => {
        var FF;
        (0, Zp.resetLeaveEvents)(), null === (FF = hp) || void 0 === FF || FF(), hp = (0, sF.c)() ? (0, Jp.onVisitSessionGameServerConnected)(sF.c) : null, (0, sF.c)() || zF.l.HJ()
      })), (0, sF.m)(CF.mc.SetCookie, (FF => {
        const jF = (0, xF.i)(FF),
          pF = (0, fj.b)().gameNameWithVariation;
        (0, xF.b)(jF) && "string" === typeof jF.key && null !== pF && (0, yp.setCookie)(pF, jF.key, jF.value)
      })), (0, sF.m)(CF.mc.LeaveValues, (FF => {
        const jF = (0, xF.i)(FF);
        if ((0, xF.b)(jF) && "string" === typeof jF.leaveEventType) {
          const {
            leaveEventType: FF,
            category: pF,
            subCategory: HF,
            value: oF
          } = jF;
          (0, Zp.updateLeaveValue)({
            leaveEventType: FF,
            category: pF,
            subCategory: HF,
            value: oF
          })
        }
      })), (0, sF.m)(CF.mc.CustomAnalyticsEvent, (FF => {
        const jF = (0, xF.i)(FF);
        if ((0, xF.b)(jF) && "string" === typeof jF.cat1) {
          const {
            cat1: FF,
            cat2: pF,
            cat3: HF,
            value: oF
          } = jF;
          (0, Zp.logCustomAnalyticsEvent)({
            cat1: FF,
            cat2: pF,
            cat3: HF,
            value: oF
          })
        }
      })), (0, sF.m)(CF.mc.ProgressionEvent, (FF => {
        const jF = (0, xF.i)(FF);
        if ((0, xF.b)(jF)) {
          const {
            type: FF,
            location1: pF,
            location2: HF,
            location3: oF,
            score: vF
          } = jF;
          (0, Zp.logProgressionEvent)({
            type: FF,
            location1: pF,
            location2: HF,
            location3: oF,
            score: vF
          })
        }
      })), (0, sF.m)(CF.mc.ResourceEvent, (FF => {
        const jF = (0, xF.i)(FF);
        if ((0, xF.b)(jF)) {
          const {
            type: FF,
            resourceType: pF,
            amount: HF,
            category: oF,
            itemName: vF
          } = jF;
          (0, Zp.logResourceEvent)({
            type: FF,
            resourceType: pF,
            amount: HF,
            category: oF,
            itemName: vF
          })
        }
      })), (0, sF.m)(CF.mc.LeaderboardResponse, (FF => {
        const jF = (0, xF.i)(FF);
        if ((0, xF.b)(jF)) {
          const {
            category: FF,
            timeframe: pF,
            data: HF
          } = jF;
          zF.l.Hq("leaderboardResponse", {
            category: FF,
            timeframe: pF,
            data: HF
          })
        }
      })), (0, sF.m)(TF.w, (FF => {
        const jF = (0, xF.f)(TF.w, FF);
        "string" === typeof jF && (0, Rp.e)(FF.conn, jF)
      })), (0, sF.m)(TF.z, (FF => {
        const jF = (0, xF.f)(TF.z, FF);
        "string" === typeof jF && console.error(`[logErrorToConsole]: ${jF}`)
      }))), EF(), (0, Ip.c)(), Vj || (Vj = !0, (0, sF.m)(TF.f, (FF => {
        const jF = (0, xF.f)(TF.f, FF);
        void 0 !== jF && (0, aj.j)(jF)
      }))), wj(), Ij(), wF || (wF = !0, (0, vF.v)(cF)), HF.gameBridge.attach(wH), BH()
    }
  },
  38416: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF,
      h: () => tF
    });
    var HF = pF(38424);
    let oF = null,
      vF = null;

    function WF() {
      return oF ??= pF.e(78).then((() => pF(43801))).catch((FF => {
        throw oF = null, FF
      })), oF
    }

    function tF() {
      return vF ??= Promise.all([WF(), (0, HF.g)()]).then((FF => {
        let [jF] = FF;
        return jF
      }), (FF => {
        throw vF = null, FF
      })), vF
    }
  },
  38446: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF
    });
    const HF = {
      wait: function(FF) {
        return new Promise((jF => {
          setTimeout(jF, FF)
        }))
      },
      stallMs: 2e4
    };
    class oF {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : HF;
        this.url = FF, this.options = jF, this.timing = pF, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = FF
      }
      ready() {
        if (null === this.fetched) {
          const FF = new AbortController;
          this.fetchAbort = FF, this.fetched = this.fetchWithRetries(FF.signal).then((jF => (this.fetchAbort === FF && (this.fetchAbort = null), jF)))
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
      async fetchWithRetries(FF) {
        for (let jF = 0;; jF++) {
          const pF = new URL(this.url);
          if (jF > 0 && pF.searchParams.set("cache-bust", `${Date.now()}-${jF}`), await this.fetchWhole(pF, FF)) return this.scriptUrl = pF, !0;
          if (jF >= 3 || FF.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** jF), FF.aborted) return !1
        }
      }
      async fetchWhole(FF, jF) {
        const pF = new AbortController;
        let HF;
        const oF = () => {
            clearTimeout(HF), HF = setTimeout((() => {
              pF.abort()
            }), this.timing.stallMs)
          },
          vF = () => {
            pF.abort()
          };
        jF.addEventListener("abort", vF, {
          once: !0
        }), oF();
        try {
          var WF;
          const jF = await fetch(FF, {
            signal: pF.signal
          });
          if (!jF.ok) return !1;
          const HF = null === (WF = jF.body) || void 0 === WF ? void 0 : WF.getReader();
          if (!HF) return !1;
          for (;;) {
            const {
              done: FF
            } = await HF.read();
            if (FF) return !0;
            oF()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(HF), jF.removeEventListener("abort", vF)
        }
      }
    }
  },
  39390: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF
    });
    const HF = {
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
  41435: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF,
      g: () => oF
    });
    const HF = ["description", "label"];

    function oF(FF) {
      const jF = FF.type;
      return {
        type: jF,
        params: FF[jF]
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);