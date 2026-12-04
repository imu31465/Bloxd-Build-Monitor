export const id = 60;
export const ids = [60];
export const modules = {
  42861: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => bF,
      e: () => AF,
      f: () => sF
    });
    const KF = 6e3;

    function sF(FF, cF) {
      return [Math.floor(FF[0] / cF) * cF, Math.floor(FF[1] / cF) * cF, Math.floor(FF[2] / cF) * cF]
    }

    function AF(FF) {
      const cF = (null !== FF && void 0 !== FF ? FF : "").match(/-?\d+(?:\.\d+)?/g);
      return cF && cF.length >= 3 ? [Number(cF[0]), Number(cF[1]), Number(cF[2])] : null
    }

    function uF(FF, cF) {
      return FF === cF ? String(FF) : `${FF}-${cF}`
    }

    function iF(FF, cF, IF, KF) {
      const sF = [];
      let AF = new Map;
      for (let uF = FF[2]; uF < FF[2] + cF; uF++) {
        const iF = new Map;
        let bF = FF[0];
        for (; bF < FF[0] + cF;) {
          const sF = KF(bF, IF, uF);
          let oF = bF;
          for (; oF + 1 < FF[0] + cF && KF(oF + 1, IF, uF) === sF;) oF++;
          if (null !== sF) {
            const FF = `${bF} ${oF} ${sF}`,
              cF = AF.get(FF);
            cF ? (cF.z1 = uF, AF.delete(FF), iF.set(FF, cF)) : iF.set(FF, {
              x0: bF,
              x1: oF,
              z0: uF,
              z1: uF,
              name: sF
            })
          }
          bF = oF + 1
        }
        sF.push(...AF.values()), AF = iF
      }
      return sF.push(...AF.values()), sF.sort(((FF, cF) => FF.z0 - cF.z0 || FF.x0 - cF.x0)).map((FF => `x${uF(FF.x0,FF.x1)} z${uF(FF.z0,FF.z1)} ${FF.name}`))
    }

    function bF(FF, cF, IF, sF) {
      let AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : KF;
      const bF = [FF[0] + cF - 1, FF[1] + cF - 1, FF[2] + cF - 1],
        oF = null !== sF && sF.every(((cF, IF) => Math.floor(cF) >= FF[IF] && Math.floor(cF) <= bF[IF])),
        rF = [`The chunk from ${FF.join(" ")} to ${bF.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== sF && rF.push(`The player's feet are at ${sF.map(Math.floor).join(" ")}, ${oF?"in this chunk":"outside this chunk"}.`);
      const GF = [];
      for (let KF = FF[1]; KF <= bF[1]; KF++) {
        const sF = iF(FF, cF, KF, IF).join("; "),
          AF = GF[GF.length - 1];
        (null === AF || void 0 === AF ? void 0 : AF.boxes) === sF ? AF.to = KF : GF.push({
          from: KF,
          to: KF,
          boxes: sF
        })
      }
      const kF = GF.filter((FF => "" !== FF.boxes));
      0 === kF.length && rF.push("It is all air.");
      let QF = rF.join("\n").length;
      for (const KF of kF) {
        const FF = `y${uF(KF.from,KF.to)}: ${KF.boxes}`;
        if (QF += FF.length + 1, QF > AF) {
          rF.push(`Cut short: the layers from y${KF.from} up aren't shown, as there are too many blocks.`);
          break
        }
        rF.push(FF)
      }
      return rF.join("\n")
    }
  },
  10791: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF
    });
    var KF = IF(26);

    function sF() {
      return !KF.c.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  39938: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => uF,
      g: () => AF,
      j: () => sF
    });
    const KF = [.25, .5, 1, 2, 4, 8, 16];

    function sF(FF, cF) {
      const IF = KF;
      let sF = IF.indexOf(FF);
      return -1 === sF && (sF = IF.findIndex((cF => cF >= FF)), -1 === sF && (sF = IF.length - 1)), "up" === cF ? IF[Math.min(sF + 1, IF.length - 1)] : IF[Math.max(sF - 1, 0)]
    }

    function AF(FF) {
      return FF <= KF[0]
    }

    function uF(FF) {
      return FF >= KF[KF.length - 1]
    }
  },
  42089: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF,
      d: () => uF
    });
    var KF = IF(34);
    let sF = !1;

    function AF() {
      return sF
    }

    function uF(FF) {
      sF !== FF && (sF = FF, KF.k.YG("replayViewer|videoExportChanged"))
    }
  },
  39515: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF,
      f: () => AF
    });
    let KF = !1;

    function sF() {
      return KF
    }

    function AF(FF) {
      return KF !== FF && (KF = FF, !0)
    }
  },
  42050: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF
    });
    var KF = IF(34),
      sF = IF(2331);

    function AF(FF) {
      let {
        taskId: cF,
        progress: IF
      } = FF;
      const KF = sF.b.get("_tasks");
      null !== KF && void 0 !== KF && KF[cF] && sF.b.apply({
        _tasks: {
          ...KF,
          [cF]: {
            ...KF[cF],
            progress: IF
          }
        }
      })
    }
    KF.k.subscribe("clientTaskProgress", (FF => {
      AF(FF)
    }))
  },
  42834: (FF, cF, IF) => {
    IF.d(cF, {
      C: () => rF,
      G: () => BF,
      c: () => QF,
      f: () => zF,
      j: () => oF,
      n: () => GF,
      q: () => kF,
      u: () => bF,
      y: () => uF
    });
    var KF = IF(2331),
      sF = IF(34),
      AF = IF(2340);
    const uF = (0, AF.l)((function() {
        var FF, cF, IF, sF;
        return {
          health: null !== (FF = KF.b.get("_health")) && void 0 !== FF ? FF : null,
          maxHealth: null !== (cF = KF.b.get("_totalMaxHealth")) && void 0 !== cF ? cF : null,
          shield: null !== (IF = KF.b.get("_shield")) && void 0 !== IF ? IF : null,
          maxShield: null !== (sF = KF.b.get("maxShield")) && void 0 !== sF ? sF : null
        }
      }), [], (0, AF.j)("_health", "_totalMaxHealth", "_shield", "maxShield")),
      iF = [{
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

    function bF(FF, cF) {
      return iF[(FF ? 2 : 0) + (cF ? 1 : 0)]
    }
    const oF = (0, AF.l)((function() {
      var FF;
      return null !== (FF = KF.b.get("_aura")) && void 0 !== FF ? FF : null
    }), [], (0, AF.j)("_aura"));

    function rF(FF) {
      return {
        watch: cF => (0, sF.o)("shotPlayer", (IF => {
          let {
            playerId: KF,
            damage: sF,
            wasCrit: AF,
            distance: uF
          } = IF;
          FF(KF) && cF({
            damage: sF,
            wasCrit: AF,
            distance: uF
          })
        }))
      }
    }

    function GF(FF) {
      return (0, AF.b)("chat", (cF => {
        let {
          serverChatMsgId: IF,
          worldCodeLineId: KF,
          content: sF,
          chatterEId: AF,
          chatterObjectsToReplay: uF
        } = cF;
        return {
          serverChatMsgId: null !== IF && void 0 !== IF ? IF : null,
          worldCodeLineId: null !== KF && void 0 !== KF ? KF : null,
          content: sF,
          author: AF ? FF(AF) : null,
          hiddenFromReplay: !0 === uF
        }
      }))
    }
    const kF = (0, AF.b)("chatRemoved");
    class QF {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const IF = this.shown;
        return FF !== this.needed && (this.needed = FF, this.neededSince = cF, null === FF && (this.shown = null)), this.shown !== this.needed && cF - this.neededSince > 200 && (this.shown = this.needed), this.shown !== IF
      }
    }

    function YF(FF) {
      return [{
        translationKey: `touchKeys:${FF}`
      }]
    }
    const zF = {
      open: YF("open"),
      close: YF("close"),
      milk: YF("milk"),
      shear: YF("shear"),
      tame: YF("tame"),
      feed: YF("feed"),
      ride: YF("ride")
    };

    function BF(FF) {
      return [{
        translationKey: "touchKeys:tameWith"
      }, " ", {
        icon: FF
      }]
    }
  },
  38941: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF,
      h: () => uF
    });
    var KF = IF(5078);
    let sF = null,
      AF = null;

    function uF() {
      return AF ??= IF.e(267).then((() => IF(38784))).then((FF => {
        let {
          ITEM_SPRITES: cF,
          ITEM_SPRITES_WITHOUT_FILE: IF,
          ITEM_FILES_WITHOUT_SPRITE: AF
        } = FF;
        sF = function(FF, cF, IF) {
          const sF = new Set,
            AF = (0, KF.v)(cF);
          let uF = 0;
          for (const [KF, iF] of FF.entries()) KF === AF[uF] ? uF++ : sF.add(iF);
          if ("" !== IF)
            for (const iF of IF.split(KF.s)) sF.add(iF);
          return sF
        }(cF.split(KF.s), IF, AF)
      }), (FF => {
        throw AF = null, FF
      })), AF
    }

    function iF(FF) {
      var cF, IF;
      return null !== (cF = null === (IF = sF) || void 0 === IF ? void 0 : IF.has(FF)) && void 0 !== cF && cF
    }
  },
  42853: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF,
      g: () => AF,
      i: () => sF
    });
    const KF = 128;

    function sF(FF, cF, IF, KF) {
      const sF = 2 * cF - 1,
        AF = 1 - 2 * IF,
        uF = FF(0) - sF * FF(3),
        iF = FF(4) - sF * FF(7),
        bF = FF(8) - sF * FF(11),
        oF = FF(1) - AF * FF(3),
        rF = FF(5) - AF * FF(7),
        GF = FF(9) - AF * FF(11);
      KF[0] = iF * GF - bF * rF, KF[1] = bF * oF - uF * GF, KF[2] = uF * rF - iF * oF;
      const kF = KF[0] * FF(3) + KF[1] * FF(7) + KF[2] * FF(11) < 0 ? -1 : 1,
        QF = Math.hypot(KF[0], KF[1], KF[2]) * kF;
      return KF[0] /= QF, KF[1] /= QF, KF[2] /= QF, KF
    }

    function AF(FF, cF, IF, KF, sF, AF) {
      const uF = [Math.floor(cF[0]), Math.floor(cF[1]), Math.floor(cF[2])],
        iF = [0, 0, 0],
        bF = [1 / 0, 1 / 0, 1 / 0],
        oF = [1 / 0, 1 / 0, 1 / 0];
      for (let kF = 0; kF < 3; kF++) iF[kF] = Math.sign(IF[kF]), 0 !== iF[kF] && (oF[kF] = Math.abs(1 / IF[kF]), bF[kF] = (uF[kF] + (iF[kF] > 0 ? 1 : 0) - cF[kF]) / IF[kF]);
      let rF = 0,
        GF = Math.abs(IF[0]) > Math.abs(IF[1]) ? 0 : 1;
      for (Math.abs(IF[2]) > Math.abs(IF[GF]) && (GF = 2); rF <= KF;) {
        if (FF(uF[0], uF[1], uF[2])) return sF[0] = uF[0], sF[1] = uF[1], sF[2] = uF[2], AF[0] = 0, AF[1] = 0, AF[2] = 0, AF[GF] = -iF[GF], !0;
        GF = bF[0] < bF[1] ? 0 : 1, bF[2] < bF[GF] && (GF = 2), rF = bF[GF], uF[GF] += iF[GF], bF[GF] += oF[GF]
      }
      return !1
    }
  },
  36269: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => YF,
      g: () => QF,
      j: () => rF,
      m: () => GF,
      o: () => bF,
      r: () => oF,
      v: () => iF
    });
    var KF = IF(4290),
      sF = IF(34);
    const AF = {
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

    function uF() {
      return (0, KF.o)("frame")
    }

    function iF(FF, cF) {
      if (!uF()) return cF();
      const IF = performance.now();
      try {
        return cF()
      } finally {
        const cF = performance.now() - IF;
        AF[FF] += cF, AF.maxMs = Math.max(AF.maxMs, cF)
      }
    }

    function bF(FF) {
      uF() && (FF ? AF.modelPageDraws++ : AF.pageDraws++)
    }

    function oF() {
      uF() && AF.workerDraws++
    }

    function rF() {
      uF() && AF.workerAskedMs < 0 && (AF.workerAskedMs = performance.now())
    }

    function GF() {
      uF() && AF.workerStartedMs < 0 && (AF.workerStartedMs = performance.now())
    }
    let kF = null;

    function QF() {
      return kF
    }

    function YF() {
      return {
        ...AF
      }
    }
    sF.k.subscribe("gameJoined", (() => {
      uF() && (AF.maxMs = 0, kF = {
        atJoin: YF(),
        joinedMs: performance.now()
      })
    }))
  },
  39423: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => CF,
      d: () => xF,
      g: () => pF,
      i: () => tF,
      l: () => fF
    });
    var KF = IF(934),
      sF = IF(120);
    const AF = new(IF(38945).b)(new URL(IF.p + IF.u(3), IF.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var uF = IF(1180),
      iF = IF(2628),
      bF = IF(36269);
    const oF = 1e4,
      rF = 3e4;
    let GF = null,
      kF = null,
      QF = null,
      YF = !1,
      zF = 0;
    const BF = new Map;
    let JF = null;
    const SF = new Map,
      VF = new Map;

    function tF(FF) {
      const cF = new Promise(((cF, IF) => {
        const KF = new Image;
        KF.crossOrigin = "anonymous", KF.fetchPriority = "high", KF.onload = () => {
          cF(KF)
        }, KF.onerror = () => {
          IF(new Error(`A block icon's texture did not load: ${FF.slice(0,100)}`))
        }, KF.src = FF
      }));
      return (0, iF.c)(cF)
    }

    function RF(FF) {
      var cF, IF;
      YF || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${FF}`), YF = !0, null === (cF = GF) || void 0 === cF || cF.terminate(), GF = null, kF = null, SF.clear(), VF.clear();
      for (const KF of BF.values()) KF(null);
      BF.clear(), null === (IF = JF) || void 0 === IF || IF()
    }

    function pF() {
      return null !== kF
    }

    function fF() {
      return (0, bF.j)(), QF ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === KF.b.ios_icon_worker_v1 && (0, sF.isWebKit)()) return;
        try {
          GF = await async function() {
            return await AF.ready(), AF.start()
          }()
        } catch (iF) {
          return void RF(`did not start (${String(iF)})`)
        }
        let FF = () => {};
        const cF = new Promise((cF => {
          FF = cF
        }));
        GF.onmessage = cF => {
          let {
            data: IF
          } = cF;
          if ("started" === IF.type) kF = GF, (0, bF.m)(), FF();
          else if ("failed" === IF.type) RF(`failed a draw (${IF.message})`);
          else {
            var KF;
            const FF = BF.get(IF.id);
            FF && ((0, bF.r)(), FF(IF.url), BF.delete(IF.id)), null === (KF = JF) || void 0 === KF || KF()
          }
        }, GF.onerror = cF => {
          cF.preventDefault(), RF(`stopped (${cF.message||"its script did not load or run"})`), FF()
        };
        const IF = `did not start in ${rF/1e3} s`;
        await (0, uF.i)(cF, rF, IF).catch((() => {
          RF(IF)
        }))
      }(), QF
    }

    function MF() {
      if (null !== JF || 0 === BF.size) return;
      const FF = new Promise((FF => {
          JF = FF
        })),
        cF = `did not answer in ${oF/1e3} s`;
      (0, uF.i)(FF, oF, cF).then((() => {
        JF = null, MF()
      }), (() => {
        JF = null, RF(cF)
      }))
    }

    function eF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      FF.postMessage(cF, IF)
    }

    function DF(FF, cF, IF, KF) {
      let sF = cF.get(IF);
      return void 0 === sF && (sF = KF().then((async cF => {
        let {
          image: IF,
          request: KF
        } = cF;
        try {
          const cF = await createImageBitmap(IF);
          eF(FF, KF(cF), [cF])
        } catch (sF) {
          RF(`could not take an image (${String(sF)})`)
        }
      })), sF.catch((() => {
        cF.get(IF) === sF && cF.delete(IF)
      })), cF.set(IF, sF)), sF
    }
    async function LF(FF, cF) {
      fF();
      const IF = kF;
      if (null === IF) return null;
      if (await FF(IF), kF !== IF) return null;
      const KF = ++zF;
      return new Promise((FF => {
        BF.set(KF, FF), eF(IF, cF(KF)), MF()
      }))
    }

    function CF(FF, cF, IF) {
      return LF((cF => Promise.all([FF.top, FF.left, FF.right].map((FF => function(FF, cF) {
        return DF(FF, SF, cF, (async () => ({
          image: await tF(cF),
          request: FF => ({
            type: "texture",
            url: cF,
            bitmap: FF
          })
        })))
      }(cF, FF))))), (KF => ({
        type: "draw",
        id: KF,
        ...FF,
        size: cF,
        outlineWidth: IF
      })))
    }

    function xF(FF, cF, IF, KF) {
      return LF((IF => function(FF, cF, IF) {
        return DF(FF, VF, cF, (async () => {
          const {
            texture: FF,
            ...KF
          } = await IF();
          return {
            image: await tF(FF),
            request: FF => ({
              type: "model",
              name: cF,
              bitmap: FF,
              geometry: KF
            })
          }
        }))
      }(IF, FF, cF)), (cF => ({
        type: "drawModel",
        id: cF,
        name: FF,
        size: IF,
        outlineWidth: KF
      })))
    }
  },
  42826: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF
    });
    var KF = IF(2240);

    function sF(FF, cF, IF) {
      return (0, KF.l)(FF, cF) < IF
    }
  },
  41372: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF,
      d: () => sF
    });
    const KF = 100;
    class sF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = FF
      }
      read(FF, cF, IF) {
        const KF = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          sF = Math.max(0, this.shown - Math.max(0, FF - KF) / 1500);
        if (cF) {
          FF - this.lastBreakingAt > 200 && (this.breakingSince = FF), this.lastBreakingAt = FF;
          const cF = Math.min(1, Math.max(0, IF));
          this.shown = FF - this.breakingSince < this.settleMs ? Math.min(sF, cF) : cF
        } else this.shown = sF;
        return this.lastReadAt = FF, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  10707: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF
    });
    var KF = IF(1451);

    function sF(FF, cF) {
      var IF, sF;
      try {
        const IF = (0, KF.e)();
        if ("function" === typeof IF) {
          const KF = new IF(FF, cF);
          if (KF.type === FF) return KF
        }
      } catch {}
      const AF = document.createEvent("Event");
      return AF.initEvent(FF, null !== (IF = null === cF || void 0 === cF ? void 0 : cF.bubbles) && void 0 !== IF && IF, null !== (sF = null === cF || void 0 === cF ? void 0 : cF.cancelable) && void 0 !== sF && sF), AF
    }
  },
  39494: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => kF,
      f: () => rF,
      j: () => QF,
      k: () => GF
    });
    var KF = IF(450),
      sF = IF(1046),
      AF = IF(1056),
      uF = IF(49);
    const iF = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      bF = "playSessionGameNameWithVariation",
      oF = "wasMatchmakePlayer";

    function rF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF.i;
      (0, AF.e)(FF, iF)
    }

    function GF() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF.i).setItem(oF, !0)
    }

    function kF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF.i;
      return (0, AF.c)(FF, iF)
    }

    function QF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uF.i;
      const IF = (0, AF.c)(cF, iF),
        rF = function(FF) {
          const cF = FF.getItem(bF);
          return "string" !== typeof cF ? null : cF
        }(cF),
        GF = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF.i).getItem(oF)
        }(cF);
      let kF;
      return kF = null !== IF && null !== rF && (0, AF.d)(cF, iF) && function(FF, cF, IF) {
          const sF = (0, KF.hc)(FF),
            AF = (0, KF.hc)(cF),
            uF = (0, KF.bc)(FF),
            iF = (0, KF.bc)(cF);
          return !(sF !== AF || !IF) || sF === AF && uF === iF
        }(rF, FF, GF) ? IF : (0, sF.e)(), (0, AF.i)(cF, iF, kF), cF.setItem(bF, FF),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF.i).removeItem(oF)
        }(cF), kF
    }
  },
  42036: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => rF
    });
    var KF = IF(432),
      sF = IF(137),
      AF = IF(26),
      uF = IF(1576),
      iF = IF(1582),
      bF = IF(1775),
      oF = IF(39494);

    function rF(FF) {
      let {
        SF: cF,
        VF: IF
      } = FF;
      const rF = null !== cF && void 0 !== cF ? cF : (0, iF.e)().gameNameWithVariation;
      (0, KF.F)(rF) && ((0, oF.k)(), (0, uF.$)((() => {
        console.log("Received matchmaking order from game server to game", cF), (0, AF.j)("inGameReplay"), (0, bF.navigatePreserveSearch)((0, sF.d)(rF, null !== IF && void 0 !== IF ? IF : void 0))
      }), "video_start"))
    }
  },
  42221: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF
    });
    var KF = IF(34),
      sF = IF(2266);

    function AF(FF) {
      var cF, IF;
      const AF = (0, sF.l)(null !== (cF = null === (IF = sF.u.toggleFreeCam) || void 0 === IF ? void 0 : IF[0]) && void 0 !== cF ? cF : null);
      KF.k.YG("showBottomMessage", {
        message: `Free Camera ${FF?"Enabled":"Disabled"}${AF?` - Press ${AF} to toggle`:""}`,
        timeoutLength: 2e3,
        type: "Warning"
      })
    }
  },
  42031: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => rF,
      d: () => bF,
      f: () => oF,
      h: () => GF
    });
    var KF = IF(2300),
      sF = IF(34),
      AF = IF(1590),
      uF = IF(1460);
    const iF = new Map;

    function bF(FF, cF) {
      sF.k.YG("newUiRequest", {
        id: FF,
        clientParameters: cF
      }, !0)
    }

    function oF(FF) {
      sF.k.YG("removeUiRequest", FF, !0);
      const cF = iF.get(FF);
      cF && (cF.tearDownNotification(), iF.delete(FF))
    }

    function rF() {
      sF.k.YG("clearUiRequests");
      for (const FF of iF.values()) FF.tearDownNotification();
      iF.clear()
    }

    function GF(FF, cF, IF, sF) {
      const bF = "string" === typeof cF ? {
          translationKey: cF
        } : cF,
        oF = AF.NotificationProvider.showPromptPopup({
          title: bF.translationKey,
          textOpts: {
            title: (0, uF.h)(bF.params, KF.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: IF,
          unlockPointerKey: "uiRequestPopup"
        });
      iF.set(FF, oF), oF.getResult().then((cF => {
        iF.delete(FF), "notificationTornDown" !== cF && sF(cF)
      }))
    }
  },
  42859: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => GF,
      g: () => kF
    });
    var KF = IF(879),
      sF = IF(42861);
    const AF = 20;

    function uF(FF) {
      return FF.map(Math.floor).join(" ")
    }

    function iF(FF) {
      return null === FF.amount || 1 === FF.amount ? FF.name : `${FF.amount} ${FF.name}`
    }
    var bF = IF(42866),
      oF = IF(2331),
      rF = IF(1582);

    function GF(FF, cF) {
      if (!FF) return bF.e;
      const IF = FF.playerFeet();
      if (!IF) return "The player isn't in the world yet, so no blocks can be seen.";
      const AF = KF.g.qG,
        uF = (0, sF.f)(null !== cF && void 0 !== cF ? cF : IF, AF),
        iF = FF.chunkBlocks(uF);
      return iF ? (0, sF.d)(uF, AF, ((cF, IF, KF) => {
        const sF = iF(cF, IF, KF);
        return 0 === sF ? null : FF.blockName(sF).split("|")[0]
      }), IF) : `The chunk from ${uF.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${IF.map(Math.floor).join(" ")}.`
    }

    function kF(FF) {
      var cF, IF, KF;
      if (!FF) return bF.h;
      const sF = FF.playerFeet();
      if (!sF) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: GF,
        heldSlot: kF
      } = FF.inventory();
      return function(FF) {
        const cF = [];
        null !== FF.game && cF.push(`Game: ${FF.game}.`);
        const IF = null === FF.health ? "" : `, health ${Math.round(FF.health)}${null===FF.maxHealth?"":` of ${Math.round(FF.maxHealth)}`}`;
        cF.push(`The player (the creator) stands at ${uF(FF.position)}${IF}, ${FF.creative?"in":"not in"} creative mode.`);
        const KF = FF.slots[FF.heldSlot];
        cF.push(KF ? `Holding (slot ${FF.heldSlot}): ${iF(KF)}.` : `Holding nothing (slot ${FF.heldSlot} is empty).`);
        const sF = FF.slots.flatMap(((FF, cF) => FF ? [`slot ${cF}: ${iF(FF)}`] : []));
        cF.push(sF.length > 0 ? `Inventory: ${sF.join(", ")}.` : "Inventory: empty.");
        const bF = cF => Math.hypot(cF.position[0] - FF.position[0], cF.position[1] - FF.position[1], cF.position[2] - FF.position[2]),
          oF = [...FF.nearby].sort(((FF, cF) => bF(FF) - bF(cF)));
        if (0 === oF.length) cF.push("No other players or mobs are near enough to see.");
        else {
          cF.push("Near them, nearest first:");
          for (const FF of oF.slice(0, AF)) {
            const IF = "player" === FF.kind ? `player "${FF.name||"?"}"` : FF.name && FF.name !== FF.kind ? `${FF.kind} "${FF.name}"` : FF.kind,
              KF = Math.round(bF(FF));
            cF.push(`- ${IF} at ${uF(FF.position)}, ${KF} block${1===KF?"":"s"} away`)
          }
          oF.length > AF && cF.push(`- and ${oF.length-AF} more further away`)
        }
        return FF.droppedItems > 0 && cF.push(`${FF.droppedItems} dropped item${1===FF.droppedItems?" is":"s are"} on the ground nearby.`), cF.join("\n")
      }({
        game: null !== (cF = (0, rF.e)().gameNameWithVariation) && void 0 !== cF ? cF : null,
        position: sF,
        health: null !== (IF = oF.b.get("_health")) && void 0 !== IF ? IF : null,
        maxHealth: null !== (KF = oF.b.get("_totalMaxHealth")) && void 0 !== KF ? KF : null,
        creative: !0 === oF.b.get("creative"),
        heldSlot: kF,
        slots: GF,
        nearby: FF.nearby(),
        droppedItems: FF.droppedItems()
      })
    }
  },
  44159: (FF, cF, IF) => {
    IF.d(cF, {
      B: () => TF,
      F: () => EF,
      G: () => yF,
      K: () => aF,
      O: () => XF,
      R: () => xF,
      T: () => nF,
      U: () => mF,
      W: () => PF,
      d: () => ZF,
      g: () => HF,
      h: () => LF,
      l: () => jF,
      p: () => CF,
      s: () => DF,
      v: () => lF,
      w: () => qF,
      z: () => dF
    });
    var KF = IF(1649),
      sF = IF(34),
      AF = IF(1496),
      uF = IF(3736),
      iF = IF(6526),
      bF = IF(6495),
      oF = IF(5227);
    let rF, GF = !1,
      kF = !1,
      QF = !1,
      YF = !1;
    const zF = 1300,
      BF = 3e3;
    let JF = 0,
      SF = !1,
      VF = !1,
      tF = 0;
    const RF = 2;
    let pF = !1,
      fF = !1;
    const MF = new Set,
      eF = new Set;

    function DF() {
      return GF
    }

    function LF() {
      return VF
    }

    function CF() {
      return fF
    }

    function xF() {
      return (0, AF.v)() && !fF
    }

    function aF(FF) {
      let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (FF !== fF) {
        fF = FF;
        for (const FF of [...eF]) FF(fF);
        cF && mF()
      }
    }

    function qF(FF) {
      return eF.add(FF), () => {
        eF.delete(FF)
      }
    }

    function PF() {
      (0, iF.i)(uF.x.Menu, (0, AF.v)() ? 0 : uF.x.Menu)
    }

    function TF() {
      VF = !1, tF = 0, PF(), mF()
    }

    function dF(FF) {
      return MF.add(FF), () => {
        MF.delete(FF)
      }
    }

    function XF(FF) {
      kF = !1, FF !== GF && (GF = FF, YF = !1, clearTimeout(rF), QF = !GF && pF, GF ? (SF = !1, VF = !1, tF = 0) : xF() && !pF && (VF = !0), pF = !1, GF && !xF() && wF(), gF(), QF && mF())
    }

    function yF(FF) {
      FF !== SF && (SF = FF, FF || mF())
    }

    function lF() {
      kF = !1, YF || !0 !== (0, oF.h)() || (YF = !0, clearTimeout(rF), rF = setTimeout(OF, zF))
    }

    function HF() {
      return (!kF || performance.now() - JF > BF) && (kF = (0, bF.L)().lockPointer(), JF = performance.now()), kF
    }

    function OF() {
      UF() && hF() && HF()
    }

    function UF() {
      return xF() && !GF && !SF && !(0, KF.h)()
    }

    function hF() {
      return QF && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, oF.c)()
    }

    function mF() {
      xF() ? UF() && !VF && hF() && HF() : GF && !pF && wF()
    }

    function nF() {
      VF ? (0, oF.f)() ? NF() : tF = RF : mF()
    }

    function ZF() {
      tF > 0 && 0 === --tF && NF()
    }

    function jF() {
      tF = 0
    }

    function NF() {
      UF() && !0 === (0, oF.h)() && HF()
    }

    function wF() {
      pF = !0, (0, bF.L)().unlockPointer()
    }

    function EF() {
      kF = !1, QF = !1, YF = !1, clearTimeout(rF), SF = !1, VF = !1, tF = 0, pF = !1;
      const FF = GF;
      GF = !1, FF && gF()
    }

    function gF() {
      for (const FF of [...MF]) FF(GF);
      sF.k.YG("pointerLockUpdate", GF)
    }
  },
  44143: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => kF,
      f: () => iF,
      j: () => GF,
      k: () => oF,
      n: () => uF,
      r: () => rF,
      s: () => bF
    });
    let KF = null,
      sF = null,
      AF = null;

    function uF(FF) {
      KF = FF
    }

    function iF() {
      return KF
    }

    function bF(FF) {
      sF = FF
    }

    function oF() {
      return sF
    }

    function rF(FF) {
      AF = FF
    }

    function GF() {
      return AF
    }

    function kF() {
      var FF, cF;
      return !0 === (null === (FF = sF) || void 0 === FF || null === (cF = FF.currentViewer) || void 0 === cF ? void 0 : cF.inPlayback)
    }
  },
  44248: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      attachPlayGameSources: () => wK,
      playGameSources: () => NK
    });
    var KF = IF(2300),
      sF = IF(44143),
      AF = IF(6495),
      uF = IF(39086),
      iF = IF(44237),
      bF = IF(42834),
      oF = IF(34),
      rF = IF(6512),
      GF = IF(6506),
      kF = IF(44060),
      QF = IF(44085),
      YF = IF(44257),
      zF = IF(44073);
    (0, zF.l)(rF.sc.Chat, (FF => {
      if (FF.payloadKind !== GF.bc.Msgpack) return;
      const cF = function(FF) {
        if (null === FF || "object" !== typeof FF || !("content" in FF)) return null;
        const {
          chatMsgId: cF,
          worldCodeLineId: IF,
          content: KF,
          chatterEId: sF,
          chatterObjectsToReplay: AF
        } = FF;
        return {
          serverChatMsgId: null !== cF && void 0 !== cF ? cF : void 0,
          worldCodeLineId: null !== IF && void 0 !== IF ? IF : void 0,
          content: KF,
          chatterEId: void 0 === sF || null === sF ? void 0 : String(sF),
          chatterObjectsToReplay: AF
        }
      }((0, kF.e)(FF.payload));
      null !== cF && oF.k.YG("chat", cF, !0)
    })), (0, zF.l)(rF.sc.ChatRemoved, (FF => {
      if (FF.payloadKind === GF.bc.Msgpack) {
        const {
          chatMsgId: cF
        } = (0, kF.e)(FF.payload);
        oF.k.YG("chatRemoved", cF, !0)
      }
    }));
    const BF = {
        chatReceived: (0, bF.n)((function(FF) {
          var cF, IF, KF;
          return {
            id: FF,
            name: null !== (cF = YF.f.getName(FF)) && void 0 !== cF ? cF : null,
            local: (0, QF.f)() === FF,
            profileEffect: null !== (IF = null === (KF = (0, YF.g)(FF)) || void 0 === KF ? void 0 : KF.profileEffect) && void 0 !== IF ? IF : null
          }
        })),
        chatRemoved: bF.q
      },
      JF = {
        sendChatMessage(FF) {
          var cF, IF;
          let {
            FG: KF,
            channelName: sF
          } = FF;
          return null !== (cF = null === (IF = (0, uF.k)()) || void 0 === IF ? void 0 : IF.clientApi.sendChat(KF, sF)) && void 0 !== cF && cF
        }
      };
    var SF = IF(879),
      VF = IF(2331),
      tF = IF(44027),
      RF = IF(42826);
    const pF = [0, 0, 0],
      fF = {
        codeBlockClickable(FF) {
          var cF;
          const IF = (0, uF.k)();
          if (null === IF || void 0 === IF || !IF.isSessionLive) return !1;
          const KF = IF.api;
          if (0 !== (tF.C.playerFlags(KF.apiView, 0) & tF.Jd.Crouching)) return !1;
          const sF = KF.queries.directorEntity(KF.localId) >= tF.zb.BYTES ? KF.memoryData(KF.scratch(), tF.zb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === sF) return !1;
          for (let AF = 0; AF < 3; AF++) pF[AF] = tF.zb.feet(sF, 0, AF);
          return pF[1] += tF.zb.eyeHeight(sF, 0), (0, RF.b)(pF, FF, null !== (cF = VF.b.get("blockReach")) && void 0 !== cF ? cF : SF.g.LJ)
        }
      },
      MF = {
        clickCodeBlock(FF) {
          var cF;
          null === (cF = (0, uF.k)()) || void 0 === cF || cF.clickCodeBlock(FF)
        }
      };
    var eF = IF(44041),
      DF = IF(44264),
      LF = IF(759),
      CF = IF(42057),
      xF = IF(6491),
      aF = IF(44055),
      qF = IF(44036),
      PF = IF(44058);

    function TF(FF) {
      if (null === FF) return null;
      const cF = [];
      for (const IF of FF) {
        const FF = Object.keys(IF)[0];
        if ("fF" === FF) {
          const {
            str: FF,
            style: KF,
            clickableUrl: sF
          } = IF.fF, AF = Object.keys(FF)[0], uF = FF[AF];
          "string" !== AF && "styledEntityName" !== AF && "styledTranslatedText" !== AF || cF.push({
            str: uF,
            style: KF,
            clickableUrl: sF
          })
        } else cF.push(IF[FF])
      }
      return cF
    }
    const dF = {
      screenPos(FF) {
        var cF, IF;
        return null !== (cF = null === (IF = (0, uF.k)()) || void 0 === IF ? void 0 : IF.renderFrame.projectWorldPosToScreenPos(FF)) && void 0 !== cF ? cF : {
          x: 0,
          y: 0
        }
      }
    };
    let XF = !1;

    function yF() {
      XF || (XF = !0, (0, zF.l)(rF.sc.ProgressBarUpdate, (FF => {
        const cF = (0, PF.i)(FF);
        (0, PF.d)(cF) && oF.k.YG("progressBarUpdate", cF, !0)
      })), (0, zF.l)(aF.u, (FF => {
        const cF = (0, PF.f)(aF.u, FF);
        cF && oF.k.YG("middleScreenBarInitiate", {
          duration: cF.iA,
          bA: cF.bA,
          horizBarRemOffset: cF.oA
        }, !0)
      })), (0, zF.l)(rF.sc.RemoveMiddleScreenBar, (() => {
        oF.k.YG("middleScreenBarRemove")
      })), (0, zF.l)(aF.Y, (FF => {
        const cF = (0, PF.f)(aF.Y, FF);
        if (cF) {
          var IF;
          const FF = cF.Vs ? null === (IF = (0, uF.k)()) || void 0 === IF ? void 0 : IF.renderFrame.projectDirectionToScreenPos(cF.Vs) : void 0;
          oF.k.YG("sendHitmarker", {
            Ss: cF.Ss,
            screenPos: FF
          }, !0)
        }
      })), (0, zF.l)(aF.$, (FF => {
        const cF = (0, PF.f)(aF.$, FF);
        if (cF) {
          const {
            id: FF,
            position: IF,
            style: KF,
            gc: sF,
            vc: AF
          } = cF;
          oF.k.YG("setDirectionArrow", {
            id: FF,
            position: IF,
            style: KF,
            text: TF(sF),
            vc: AF
          }, !0)
        }
      })), (0, zF.l)(aF.g, (FF => {
        const cF = (0, PF.f)(aF.g, FF);
        cF && oF.k.YG("clearDirectionArrow", {
          id: cF.id
        }, !0)
      })), (0, zF.l)(aF.o, (FF => {
        const cF = (0, PF.f)(aF.o, FF);
        cF && oF.k.YG("flyingMiddleMessage", {
          content: TF(cF.pF),
          eF: cF.eF,
          DF: cF.DF
        }, !0)
      })), (0, zF.l)(rF.sc.WorldVariation, (FF => {
        const cF = (0, PF.i)(FF);
        if ("string" === typeof cF) {
          const FF = cF === LF.g ? null : {
            message: `Currently loaded as variation: ${cF}`,
            type: "Warning"
          };
          oF.k.YG("showPermanentBottomMessage", FF, !0)
        }
      })), (0, zF.l)(aF.I, (FF => {
        const cF = (0, PF.f)(aF.I, FF);
        cF && function(FF, cF) {
          const {
            type: IF,
            params: KF
          } = (0, CF.g)(cF), sF = {
            ...KF
          };
          for (const AF of CF.d) sF[AF] && (sF[AF] = TF(sF[AF]));
          xF.c.queueQTE(FF, IF, sF).getResult().then((cF => {
            var IF;
            "boolean" === typeof cF && (null === (IF = (0, uF.k)()) || void 0 === IF || IF.send(qF.e.QteResponse, {
              qteId: FF,
              qteResponse: cF
            }))
          }))
        }(cF.id, cF.oI)
      })), (0, zF.l)(aF.R, (FF => {
        const cF = (0, PF.f)(aF.R, FF);
        "number" === typeof cF && xF.c.cancelQTE(cF)
      })), (0, zF.g)((() => {
        xF.c.reset()
      })), (0, zF.h)((() => {
        xF.c.reset()
      })), (0, zF.l)(rF.sc.EditItemCraftingRecipes, (FF => {
        const cF = (0, PF.i)(FF);
        (0, PF.d)(cF) && oF.k.YG("craftingRecipesEdited", {
          itemName: cF.craftingRecipeItemName,
          recipesForItem: cF.recipesForItem
        })
      })), (0, zF.l)(aF.Q, (FF => {
        const cF = (0, PF.f)(aF.Q, FF);
        cF && oF.k.YG("craftingRecipesEdited", {
          itemName: cF.Es,
          recipesForItem: []
        })
      })))
    }
    var lF = IF(26);
    const HF = [{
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

    function OF(FF) {
      return tF.C.playerFlags(FF.api.apiView, 0)
    }
    const UF = {
        freeCamera: (0, QF.c)((FF => () => {
          const cF = FF.isSessionLive && 0 !== (OF(FF) & tF.Jd.FreeCamMoves),
            IF = FF.freeCameraAllowed() && null === lF.c.get("scriptedCameraFacing");
          return HF[(IF ? 2 : 0) + (cF ? 1 : 0)]
        }), HF[0], (FF => (0, AF.t)(FF)))
      },
      hF = {
        setFreeCameraMovesFly: FF => {
          var cF;
          null === (cF = (0, uF.k)()) || void 0 === cF || cF.setFreeCameraMovesFly(FF)
        }
      },
      mF = {
        freeCameraPos: () => {
          const FF = (0, uF.k)();
          return null !== FF && void 0 !== FF && FF.isSessionLive && FF.renderFrame.hasView && 0 !== (OF(FF) & tF.Jd.FreeCam) ? FF.renderFrame.cameraPosition : null
        }
      };
    var nF = IF(42221);
    let ZF = !1,
      jF = !1;

    function NF() {
      const FF = (0, uF.k)();
      if (null === FF || void 0 === FF || !FF.isSessionLive) return void(ZF = !1);
      const cF = 0 !== (tF.C.playerFlags(FF.api.apiView, 0) & tF.Jd.FreeCam);
      cF !== ZF && (ZF = cF, (0, nF.c)(cF))
    }
    var wF = IF(450),
      EF = IF(40013),
      gF = IF(2340);
    var WF = IF(41372),
      vF = IF(44269),
      Fc = IF(44077);
    const cc = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let Ic = "off";

    function Kc(FF) {
      var cF;
      return null === FF ? null : {
        label: null !== (cF = (0, vF.b)(FF, "interactionPrompt")) && void 0 !== cF ? cF : null
      }
    }
    const sc = new Map([
      [tF.Bc.Open, {
        label: bF.f.open
      }],
      [tF.Bc.Close, {
        label: bF.f.close
      }],
      [tF.Bc.Milk, {
        label: bF.f.milk
      }],
      [tF.Bc.Shear, {
        label: bF.f.shear
      }],
      [tF.Bc.Tame, {
        label: bF.f.tame
      }],
      [tF.Bc.Feed, {
        label: bF.f.feed
      }],
      [tF.Bc.Ride, {
        label: bF.f.ride
      }]
    ]);
    class Ac {
      constructor() {
        this.target = cc, this.Ur = tF.gd, this.optionName = null, this.pickaxe = new bF.c
      }
      read(FF) {
        var cF;
        const IF = tF.C.targetBlockId(FF.api.apiView, 0);
        IF !== this.Ur && (this.Ur = IF, this.optionName = IF === tF.gd ? null : `${FF.tables.getMetaInfo(IF).rootName}CrosshairText`);
        const KF = null === this.optionName ? null : null !== (cF = FF.tables.getClientOption(this.optionName)) && void 0 !== cF ? cF : null;
        this.pickaxe.update(function(FF, cF) {
          var IF, KF, sF;
          if (0 === (tF.C.playerFlags(FF.api.apiView, 0) & tF.Jd.Breaking) || cF === tF.gd || 0 === cF) return null;
          const {
            tables: AF
          } = FF;
          if (!0 === AF.getClientOption("creative")) return null;
          const uF = AF.nameOfId(cF),
            iF = null === (IF = FF.items.nu()) || void 0 === IF ? void 0 : IF.name,
            bF = null !== (KF = AF.getItemStat(uF, "harvestLevel")) && void 0 !== KF ? KF : 0;
          return (0, wF.Uc)({
            blockHarvestType: AF.getDefaultItemStat(uF, "harvestType"),
            blockHarvestLevel: AF.getDefaultItemStat(uF, "harvestLevel"),
            harvestLevel: bF,
            heldToolType: void 0 === iF ? void 0 : AF.getDefaultItemStat(iF, "harvests"),
            heldToolLevel: void 0 === iF ? void 0 : AF.getDefaultItemStat(iF, "level")
          }) && null !== (sF = EF.p[bF]) && void 0 !== sF ? sF : null
        }(FF, IF)), FF.watchPromptPick(Ic);
        const sF = "touch" === Ic ? function(FF) {
          var cF;
          const IF = FF.interactLabel;
          return IF === tF.Bc.Entity ? Kc(FF.promptEntity) : IF === tF.Bc.TameWith ? {
            label: (0, bF.G)(FF.tables.nameOfId(FF.interactIcon))
          } : null !== (cF = sc.get(IF)) && void 0 !== cF ? cF : null
        }(FF) : Kc(FF.promptEntity);
        return this.target = (0, gF.p)(this.target, {
          interactPrompt: sF,
          blockText: KF,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let uc = null;
    const ic = {
        current: () => {
          var FF, cF;
          return null !== (FF = null === (cF = uc) || void 0 === cF ? void 0 : cF.target) && void 0 !== FF ? FF : cc
        },
        watch: FF => {
          const cF = new Ac;
          uc = cF;
          const IF = (0, QF.g)((IF => {
            let KF = cF.read(IF);
            FF(KF);
            const sF = (0, AF.x)((() => {
              const sF = cF.read(IF);
              sF !== KF && (KF = sF, FF(sF))
            }));
            return () => {
              sF(), IF.watchPromptPick("off")
            }
          }));
          return () => {
            IF(), uc === cF && (uc = null)
          }
        }
      },
      bc = new WF.d(WF.b);
    const oc = {
        health: bF.y,
        aura: bF.j,
        hotbar: Fc.d.states.hotbar,
        heldItemAim: Fc.d.states.heldItemAim,
        crouching: (0, QF.c)((FF => function(FF) {
          const cF = () => 0 !== (tF.C.playerFlags(FF.apiView, 0) & tF.Jd.Crouching);
          return {
            current: cF,
            watch(FF) {
              let IF = cF();
              return (0, AF.t)((() => {
                const KF = cF();
                KF !== IF && (IF = KF, FF(KF))
              }))
            }
          }
        }(FF.api).current), !1, (FF => (0, AF.t)(FF))),
        flight: (0, QF.c)((FF => () => function(FF) {
          const cF = tF.C.playerFlags(FF.apiView, 0);
          return (0, bF.u)(0 !== (cF & tF.Jd.CanFly), 0 !== (cF & tF.Jd.Flying))
        }(FF.api)), (0, bF.u)(!1, !1), (FF => (0, AF.t)(FF))),
        gliderBoostFuel: (0, QF.c)((FF => () => tF.C.gliderBoostFuel(FF.api.apiView, 0)), 0, (FF => (0, AF.t)(FF))),
        crosshairTarget: ic
      },
      rc = {
        hotbarSlotRequested: Fc.d.events.hotbarSlotRequested,
        hotbarScrolled: Fc.d.events.hotbarScrolled,
        numberKeyPressed: Fc.d.events.numberKeyPressed,
        shotDamageToShow: (0, bF.C)((FF => !0 === (0, vF.b)(FF, "showDamageAmounts")))
      },
      Gc = {
        selectHotbarSlot: Fc.d.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: FF => {
          Ic = FF
        }
      },
      kc = {
        momentumFrac: function() {
          var FF, cF, IF;
          const KF = (0, uF.k)(),
            sF = null === KF || void 0 === KF || null === (FF = KF.items.nu()) || void 0 === FF || null === (cF = FF.attributes) || void 0 === cF || null === (IF = cF.customAttributes) || void 0 === IF ? void 0 : IF.enchantments;
          if (null === KF || null === sF || void 0 === sF || !sF.Momentum) return bc.reset(), 0;
          const AF = KF.api.apiView,
            iF = 0 !== (tF.C.playerFlags(AF, 0) & tF.Jd.Breaking);
          return bc.read(performance.now(), iF, tF.C.momentumFrac(AF, 0))
        }
      };
    var Qc = IF(44031);
    const Yc = {
      lobbyManage(FF) {
        var cF;
        null === (cF = (0, uF.k)()) || void 0 === cF || cF.send(qF.e.LobbyManage, FF)
      }
    };
    var zc = IF(771),
      Bc = IF(39515),
      Jc = IF(10791),
      Sc = IF(1905),
      Vc = IF(3736),
      tc = IF(6519);
    let Rc = !1;

    function pc(FF) {
      Rc = FF
    }

    function fc() {
      "inGame" !== lF.c.get("gameState") || (0, Sc.o)() || oF.k.YG("ctrlCrouchWithoutFullscreen")
    }
    let Mc = !1;
    const ec = {
        OpenEmoteWheel: () => {
          pc(!0), Mc = !0, queueMicrotask((() => {
            Mc && (Mc = !1, oF.k.YG("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          oF.k.YG("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, Bc.e)() || oF.k.YG("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, Bc.e)() || oF.k.YG("XKeyPressed")
        },
        CtrlCrouch: fc,
        "primary-fire": () => {
          oF.k.YG("mouseState", {
            KG: zc.b.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          oF.k.YG("mouseState", {
            KG: zc.b.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          oF.k.YG("mouseState", {
            KG: zc.b.TouchDownLong,
            isDown: !0
          })
        }
      },
      Dc = {
        OpenEmoteWheel: () => {
          pc(!1), Mc ? (Mc = !1, (0, Jc.b)() || oF.k.YG("requestEmoteWheelHoldOpen")) : oF.k.YG("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: fc,
        "primary-fire": () => {
          oF.k.YG("mouseState", {
            KG: zc.b.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          oF.k.YG("mouseState", {
            KG: zc.b.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          oF.k.YG("mouseState", {
            KG: zc.b.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let Lc = !1;

    function Cc() {
      Lc || (Lc = !0, (0, tc.k)((FF => {
        if ((0, sF.b)()) return;
        const cF = (0, tc.g)(FF) ? "primary-fire" : FF.action;
        var IF;
        if (FF.down) {
          if (0 === (FF.flags & Vc.b.Synthetic)) {
            var KF;
            null === (KF = ec[cF]) || void 0 === KF || KF.call(ec)
          }
        } else null === (IF = Dc[cF]) || void 0 === IF || IF.call(Dc)
      })))
    }
    var xc = IF(440),
      ac = IF(120),
      qc = IF(3802),
      Pc = IF(49),
      Tc = IF(44159),
      dc = IF(1582),
      Xc = IF(3751);
    let yc = !1;
    const lc = {
      sendCodeCollab(FF) {
        var cF;
        null === (cF = (0, uF.k)()) || void 0 === cF || cF.send(qF.e.CodeCollab, (0, qF.p)(FF), (0, Xc.e)(FF))
      }
    };
    var Hc = IF(42118),
      Oc = IF(10707);
    let Uc = null,
      hc = !1,
      mc = null;

    function nc() {
      return "inGame" === lF.c.get("gameState") && !(0, Bc.e)()
    }
    const Zc = {
        OpenInventory: FF => {
          (0, Sc.E)(FF, "inventory", (0, Qc.k)())
        },
        OpenShop: FF => {
          Uc && nc() && (0, Sc.D)(FF, xc.q.SHOP, !Uc.shopIsEmpty(VF.b.get("shopInfo")))
        },
        OpenLobbyLeaderboard: FF => {
          var cF, IF;
          nc() && (0, Sc.G)(FF, (0, Hc.b)({
            lobbyLeaderboardInfo: VF.b.get("lobbyLeaderboardInfo"),
            lobbyManage: VF.b.get("lobbyManage")
          }), null !== (cF = null === (IF = Uc) || void 0 === IF ? void 0 : IF.getClientGameLeaderboardKey()) && void 0 !== cF ? cF : null)
        },
        OpenTasksAndLeaderboard: FF => {
          var cF;
          const IF = null === (cF = Uc) || void 0 === cF ? void 0 : cF.getClientGameMapKey();
          IF ? (0, Sc.J)(FF, !0, IF) : (0, Sc.E)(FF, "retentionFeatures", !(!VF.b.get("_tasks") && !VF.b.get("_availableLeaderboards")))
        },
        OpenInviteLink: qc.f,
        OpenCodeEditor: FF => {
          nc() && function(FF) {
            const cF = (0, uF.k)(),
              IF = null !== cF && void 0 !== cF && cF.isSessionLive ? cF.api : null,
              KF = IF ? IF.VV(IF.localId) : null;
            (0, Sc.J)(FF, null !== KF && (0, Xc.b)((0, dc.e)()), (() => {
              (0, Xc.h)(KF, "key")
            }))
          }(FF)
        },
        HideUi: () => {
          oF.k.YG("showUi", !1)
        }
      },
      jc = {
        HideUi: () => {
          oF.k.YG("showUi", !0)
        }
      };

    function Nc() {
      hc || (hc = !0, IF.e(183).then((() => IF(66999))).then((FF => {
        Uc = FF
      }), (FF => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", FF)
      })), (0, Tc.z)((FF => {
        FF || !(0, Tc.h)() || (0, ac.isMobile)() || !Pc.g.getItem("disableFullscreen") || (0, Sc.n)() || lF.c.set({
          openEverythingMenuName: xc.q.SETTINGS
        })
      })), (0, tc.k)((FF => {
        let {
          action: cF,
          down: IF,
          press: KF
        } = FF;
        var AF, uF;
        (0, sF.b)() || (IF ? null === (AF = Zc[cF]) || void 0 === AF || AF.call(Zc, function(FF) {
          var cF;
          if (0 === FF || (null === (cF = mc) || void 0 === cF ? void 0 : cF.press) !== FF) {
            const cF = {
              press: FF,
              event: (0, Oc.b)("inputAction")
            };
            mc = cF, queueMicrotask((() => {
              mc === cF && (mc = null)
            }))
          }
          return mc.event
        }(KF)) : null === (uF = jc[cF]) || void 0 === uF || uF.call(jc))
      })))
    }
    var wc = IF(42050),
      Ec = IF(42036),
      gc = IF(42031);
    const Wc = {
      completeTask(FF) {
        var cF;
        null === (cF = (0, uF.k)()) || void 0 === cF || cF.send(qF.e.CompleteTask, (0, qF.s)(FF))
      },
      setServerCookie(FF) {
        var cF;
        let {
          key: IF,
          value: KF
        } = FF;
        null === (cF = (0, uF.k)()) || void 0 === cF || cF.send(qF.e.GeneralCookieSet, (0, qF.C)({
          iG: IF,
          bG: KF
        }))
      },
      achievementRequest(FF) {
        var cF;
        null === (cF = (0, uF.k)()) || void 0 === cF || cF.send(qF.e.AchievementRequest, (0, qF.f)(JSON.stringify(FF)))
      },
      answerUiRequest(FF) {
        var cF;
        let {
          id: IF,
          Ib: KF
        } = FF;
        null === (cF = (0, uF.k)()) || void 0 === cF || cF.send(qF.e.UiRequestResp, (0, qF.eb)({
          ub: IF,
          ib: KF,
          bb: 5
        }))
      },
      chooseRewardedAd(FF) {
        var cF;
        let {
          id: IF,
          Ib: KF
        } = FF;
        null === (cF = (0, uF.k)()) || void 0 === cF || cF.send(qF.e.UiRequestResponded, (0, qF.ab)({
          id: IF,
          Ib: KF
        }))
      },
      requestLeaderboard(FF) {
        var cF;
        let {
          category: IF,
          timeframe: KF,
          seeTop: sF
        } = FF;
        null === (cF = (0, uF.k)()) || void 0 === cF || cF.send(qF.e.LeaderboardRequest, {
          category: IF,
          timeframe: KF,
          seeTop: sF
        })
      }
    };
    let vc = !1;
    const FI = SF.g.fJ / 2,
      cI = [FI, -FI, -FI, -FI, FI, FI, -FI, FI],
      II = [0, 0, 0];

    function KI(FF, cF, IF) {
      for (let KF = 0; KF < FF.length; KF += 2)
        if (FF[KF] === cF && FF[KF + 1] === IF) return !0;
      return !1
    }
    const sI = {
      blocksStandingOn: function() {
        const FF = (0, uF.k)();
        if (null === FF) return [];
        const {
          api: cF,
          chunks: IF,
          tables: KF
        } = FF;
        if (!cF.readPosition(cF.localId, II)) return [];
        const [sF, AF, iF] = II, bF = Math.ceil(AF) - 1, oF = [], rF = [];
        for (let uF = 0; uF < cI.length; uF += 2) {
          const FF = sF + cI[uF],
            cF = iF + cI[uF + 1];
          if (Number.isInteger(FF) || Number.isInteger(cF)) continue;
          const AF = Math.floor(FF),
            GF = Math.floor(cF);
          if (KI(rF, AF, GF)) continue;
          const kF = IF.Ur(AF, bF, GF);
          KF.isSolidBlockId(kF) && (rF.push(AF, GF), oF.push(KF.nameOfId(kF)))
        }
        return oF
      },
      dropAhead: function() {
        const FF = (0, uF.k)();
        return null !== FF && 0 !== (tF.C.playerFlags(FF.api.apiView, 0) & tF.Jd.DropAhead)
      }
    };
    var AI = IF(39938),
      uI = IF(42089),
      iI = IF(36639),
      bI = IF(1590),
      oI = IF(44092);
    const rI = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      GI = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function kI() {
      const FF = new Set;
      return {
        add: cF => (FF.add(cF), () => {
          FF.delete(cF)
        }),
        fire() {
          for (const cF of FF) cF()
        }
      }
    }
    const QI = Object.freeze([]);

    function YI(FF, cF) {
      let IF, {
        rereads: KF,
        followLocalId: sF
      } = cF;
      const uF = () => (IF = (0, gF.p)(IF, FF()), IF);
      return {
        current: uF,
        watch(FF) {
          const cF = (0, YF.d)((cF => {
            KF(cF) && FF(uF())
          }));
          if (!sF) return cF;
          let IF = (0, QF.f)();
          const iF = (0, AF.x)((() => {
            const cF = (0, QF.f)();
            cF !== IF && (IF = cF, FF(uF()))
          }));
          return () => {
            cF(), iF()
          }
        }
      }
    }
    const zI = {
        players: YI((function() {
          const FF = YF.f.ids(),
            cF = {};
          for (const AF of FF) {
            var IF, KF, sF;
            cF[AF] = {
              name: null !== (IF = YF.f.getName(AF)) && void 0 !== IF ? IF : null,
              ranks: null !== (KF = YF.f.getSetting(AF, "ranks")) && void 0 !== KF ? KF : QI,
              cosmetics: null !== (sF = (0, YF.g)(AF)) && void 0 !== sF ? sF : null
            }
          }
          return {
            ids: FF,
            byId: cF,
            localId: (0, QF.f)()
          }
        }), {
          rereads: FF => "roster" !== FF.kind || FF.members || FF.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: YI((function() {
          const FF = {};
          for (const sF of YF.f.ids()) {
            var cF, IF, KF;
            FF[sF] = {
              colour: null !== (cF = YF.f.getSetting(sF, "colorInLobbyLeaderboard")) && void 0 !== cF ? cF : null,
              values: null !== (IF = YF.f.getSetting(sF, "lobbyLeaderboardValues")) && void 0 !== IF ? IF : null,
              tags: null !== (KF = YF.f.getSetting(sF, "lobbyLeaderboardTags")) && void 0 !== KF ? KF : null
            }
          }
          return FF
        }), {
          rereads: function(FF) {
            if ("roster" !== FF.kind) return "reset" === FF.kind;
            const {
              members: cF,
              settings: IF
            } = FF;
            return cF || IF.has("colorInLobbyLeaderboard") || IF.has("lobbyLeaderboardValues") || IF.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      BI = {
        cosmeticsUpdated: {
          watch: FF => (0, YF.d)((cF => {
            if ("cosmetics" !== cF.kind) return;
            const IF = (0, QF.f)();
            FF(cF.updates.map((FF => {
              let {
                lI: cF,
                HI: KF,
                OI: sF
              } = FF;
              return {
                local: cF === IF,
                HI: KF,
                OI: sF
              }
            })))
          }))
        }
      };
    var JI = IF(4580),
      SI = IF(2029),
      VI = IF(1048),
      tI = IF(44198);
    let RI = !1,
      pI = null;
    var fI = IF(36492);
    const MI = {
      setShopOpen(FF) {
        var cF;
        null === (cF = (0, uF.k)()) || void 0 === cF || cF.send(qF.e.ShopMenuChanged, (0, qF.U)(FF))
      },
      buyShopItem(FF) {
        var cF;
        let {
          categoryKey: IF,
          itemKey: KF,
          userInput: sF
        } = FF;
        null === (cF = (0, uF.k)()) || void 0 === cF || cF.send(qF.e.ItemBought, {
          categoryKey: IF,
          itemKey: KF,
          shopVersion: VF.b.get("_shopVersion"),
          userInput: sF
        })
      },
      saveBedwarsQuickBuy(FF) {
        var cF;
        let {
          pins: IF
        } = FF;
        null === (cF = (0, uF.k)()) || void 0 === cF || cF.clientApi.sendMessageToServer(fI.d, {
          bedwarsQuickBuyPins: IF
        })
      }
    };
    let eI = !1;
    var DI = IF(6526);
    const LI = Vc.x.LookFrozen | Vc.x.ClicksSuppressed;

    function CI(FF, cF) {
      var IF;
      null !== (IF = (0, uF.k)()) && void 0 !== IF && IF.send(FF, cF) || console.warn(`[bloxd-wasm-client] message ${FF} not sent: no live game or the core's command ring is full`)
    }(0, zF.l)(aF.db, (FF => {
      const cF = (0, PF.f)(aF.db, FF);
      void 0 !== cF && oF.k.YG("setDiscordReportKey", cF)
    }));
    const xI = {
      ignorePlayer(FF) {
        CI(qF.e.IgnoreUser, (0, qF.D)({
          cb: FF
        }))
      },
      reportPlayer(FF) {
        let {
          playerId: cF,
          chatMsgId: IF,
          contextChatMsgIds: KF,
          policy: sF,
          details: AF
        } = FF;
        CI(qF.e.UserReport, (0, qF.mb)({
          GG: cF,
          kG: IF,
          policy: sF,
          kb: AF,
          QG: KF
        }))
      },
      reportWorldCodeChat(FF) {
        let {
          chatMsgId: cF,
          policy: IF,
          details: KF
        } = FF;
        CI(qF.e.UserReport, (0, qF.mb)({
          GG: "",
          kG: cF,
          policy: IF,
          kb: KF,
          QG: []
        }))
      },
      requestDiscordReportKey(FF) {
        CI(qF.e.ReqDiscordReportKey, (0, qF.Q)(FF))
      },
      reportLobbyOrGame(FF) {
        let {
          target: cF,
          policy: IF,
          details: KF
        } = FF;
        "customGame" === cF ? CI(qF.e.CustomGameReport, (0, qF.w)({
          policy: IF,
          kb: KF
        })) : CI(qF.e.LobbyReport, (0, qF.G)({
          policy: IF,
          kb: KF
        }))
      },
      updateMyCosmetic(FF) {
        CI(qF.e.UpdateMyCosmetic, (0, qF.ib)(FF))
      },
      holdEmoteWheel(FF) {
        !FF || Rc ? (0, DI.i)(LI, FF ? LI : 0) : oF.k.YG("requestEmoteWheelHoldRelease")
      }
    };
    var aI = IF(44271),
      qI = IF(11284),
      PI = IF(42853);
    const TI = [0, 0, 0],
      dI = [0, 0, 0],
      XI = [0, 0, 0],
      yI = {
        blockAtViewPoint(FF) {
          let {
            x: cF,
            y: IF
          } = FF;
          const KF = (0, uF.k)();
          if (null === KF || void 0 === KF || !KF.renderFrame.hasView) return null;
          const {
            renderFrame: sF,
            clientApi: AF,
            api: iF
          } = KF;
          let bF = 0;
          return (0, PI.g)(((FF, cF, IF) => (bF = AF.getBlockId(FF, cF, IF), 0 !== bF)), sF.cameraPosition, (0, PI.i)((FF => tF.C.viewProj(iF.apiView, 0, FF)), cF, IF, TI), PI.c, dI, XI) ? {
            pos: [dI[0], dI[1], dI[2]],
            normal: [XI[0], XI[1], XI[2]],
            name: (0, qI.f)(bF)
          } : null
        }
      },
      lI = {
        setBlockHighlight(FF) {
          var cF;
          null === (cF = (0, uF.k)()) || void 0 === cF || cF.setBlockHighlight(FF)
        }
      };
    var HI = IF(2313),
      OI = IF(39423),
      UI = IF(44192),
      hI = IF(44278),
      mI = IF(2451),
      nI = IF(907);
    const ZI = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      jI = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * ZI.fallbackRem,
        asked: new Set
      },
      NI = 2e3,
      wI = 4;
    let EI = [],
      gI = !1,
      WI = !1,
      vI = !1;
    const FK = new Set,
      cK = [];
    let IK = 0,
      KK = null;

    function sK() {
      return gI && (0, OI.g)()
    }

    function AK() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KF.gameBridge.latest("inventory");
      if (vI && !WI) {
        for (const IF of FF.player) {
          var cF;
          if (null !== IF) uK(null !== (cF = IF.icon) && void 0 !== cF ? cF : IF.name, ZI)
        }
        for (const FF of [...tF.Q, ...EI]) uK(FF, jI);
        bK()
      }
    }

    function uK(FF, cF) {
      cF.asked.has(FF) || FK.has(FF) || ("model" === KF.gameBridge.lookup("itemIcon", FF).kind ? (cF.asked.add(FF), cK.push({
        name: FF,
        slot: cF
      })) : FK.add(FF))
    }

    function iK(FF) {
      EI = FF, AK()
    }

    function bK() {
      !vI || WI || null !== KK || 0 === cK.length || IK >= wI || (KK = (0, nI.e)((() => {
        KK = null;
        const FF = cK.shift();
        void 0 !== FF && vI && (IK++, async function(FF, cF) {
          var IF, sF;
          if (await (0, OI.l)(), !vI) return void cF.asked.delete(FF);
          if (!(0, OI.g)()) return void(WI = !0);
          const AF = window.devicePixelRatio,
            uF = null !== (IF = null === (sF = document.querySelector(cF.icon)) || void 0 === sF ? void 0 : sF.getBoundingClientRect().width) && void 0 !== IF ? IF : 0,
            iF = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            bF = Math.round((uF > 0 ? uF : cF.fallbackRem * iF) * AF);
          try {
            await KF.gameBridge.query("blockIcon", {
              name: FF,
              size: bF,
              lineWidth: (0, mI.e)(AF)
            }) || cF.asked.delete(FF)
          } catch {
            cF.asked.delete(FF)
          }
        }(FF.name, FF.slot).finally((() => {
          IK--, bK()
        })), bK())
      }), {
        timeoutMs: NI
      }))
    }
    var oK = IF(5818),
      rK = IF(5793),
      GK = IF(44282),
      kK = IF(5076),
      QK = IF(5078);
    let YK = null,
      zK = null;

    function BK(FF) {
      const cF = FF.startsWith(QK.l),
        [IF, KF = IF, sF = IF] = (cF ? FF.slice(QK.l.length) : FF).split(QK.j);
      return {
        top: IF,
        left: KF,
        right: sF,
        half: cF
      }
    }

    function JK(FF) {
      const cF = null === YK ? void 0 : (0, kK.e)(FF),
        IF = void 0 === cF ? 0 : YK.codes[cF];
      return 0 === IF ? void 0 : YK.pool[IF - 1]
    }
    var SK = IF(5067),
      VK = IF(5788),
      tK = IF(5815),
      RK = IF(38913),
      pK = IF(38935);
    const fK = "item:";
    let MK = null,
      eK = null,
      DK = null,
      LK = null,
      CK = !1,
      xK = !1;

    function aK() {
      return xK || (xK = !0, (0, tK.m)().then((FF => {
        FF && (0, HI.b)()
      }))), DK ??= Promise.all([(0, SK.h)(), (zK ??= IF.e(1).then((() => IF(67012))).then((FF => {
        let {
          BLOCK_FACE_RUNS: cF,
          BLOCK_FACES: IF,
          MAX_FACE_ITEM_ID: KF
        } = FF;
        YK = {
          codes: (0, QK.w)(cF, KF + 1),
          pool: IF.split(QK.s).map(BK)
        }
      }), (FF => {
        throw zK = null, FF
      })), zK), (0, pK.h)(), IF.e(242).then((() => IF(36473)))]).then((FF => {
        let [, , cF, IF] = FF;
        cF.followBundledTextures(), MK = cF, eK = IF, (0, HI.b)()
      }), (FF => {
        DK = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", FF)
      })), DK
    }

    function qK(FF) {
      var cF, IF;
      return null !== (cF = null === (IF = (0, RK.i)()) || void 0 === IF ? void 0 : IF.textureUrl(FF)) && void 0 !== cF ? cF : MK.itemSpriteUrl(FF)
    }

    function PK(FF) {
      var cF, IF;
      return null !== (cF = null === (IF = (0, RK.i)()) || void 0 === IF ? void 0 : IF.textureUrl(FF)) && void 0 !== cF ? cF : MK.blockTextureUrl(FF)
    }

    function TK(FF) {
      var cF;
      return null !== (cF = (0, SK.d)(FF)) && void 0 !== cF ? cF : FF
    }

    function dK(FF, cF) {
      var IF, KF, sF;
      return null !== (IF = null !== (KF = null !== (sF = PK(FF)) && void 0 !== sF ? sF : null === cF || void 0 === cF ? void 0 : cF.rotated[FF]) && void 0 !== KF ? KF : null === cF || void 0 === cF ? void 0 : cF.animated[FF]) && void 0 !== IF ? IF : MK.notFoundUrl()
    }

    function XK(FF) {
      return void 0 !== (0, kK.e)(FF) ? FF : /^[1-9][0-9]*$/.test(FF) ? (0, kK.f)(Number(FF)) : void 0
    }

    function yK(FF) {
      var cF;
      if (FF.startsWith(fK)) {
        var IF;
        const cF = (0, SK.d)(FF.slice(5));
        return null !== (IF = void 0 === cF ? null : qK(cF)) && void 0 !== IF ? IF : MK.notFoundUrl()
      }
      return null !== (cF = MK.particleUrl(FF)) && void 0 !== cF ? cF : MK.notFoundUrl()
    }

    function lK(FF, cF) {
      return "StairsBlock" === FF ? FF : cF ? "SlabBlock" : "CubeBlock"
    }
    const HK = {
        async blockIcon(FF) {
          var cF;
          let {
            name: KF,
            size: sF,
            lineWidth: AF
          } = FF;
          await aK();
          const uF = null !== (cF = XK(KF)) && void 0 !== cF ? cF : KF,
            iF = (0, tK.e)(uF, sF, AF);
          if (null !== iF) return iF;
          const bF = JK(uF),
            oF = (0, kK.e)(uF),
            rF = void 0 === oF || null === eK ? void 0 : eK.itemTypeNameOf(oF);
          if (null === MK || void 0 === bF) return "";
          const GF = [bF.top, bF.left, bF.right].some((FF => null === PK(FF))),
            kF = GF ? await (LK ??= IF.e(259).then((() => IF(36690))).then((FF => (CK && (CK = !1, (0, HI.b)()), {
              rotated: FF.rotatedBlockTextures,
              animated: FF.animatedBlockTextures
            })), (FF => (LK = null, CK = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", FF), null))), LK) : null;
          if (GF && null === kF) return "";
          const QF = {
              top: dK(bF.top, kF),
              left: dK(bF.left, kF),
              right: dK(bF.right, kF),
              itemType: lK(rF, bF.half)
            },
            YF = (0, RK.h)(),
            zF = 0 === YF ? uF : `${uF}#${YF}`;
          return (await (0, VK.c)()).drawBlockIconUrl(zF, sF, AF, (() => QF))
        }
      },
      OK = {
        itemIcon: function(FF) {
          var cF, IF, sF, AF;
          if (null === MK) return aK(), KF.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(FF);
          if ((0, rK.h)(FF)) return {
            kind: "icon",
            url: null !== (IF = null !== (sF = null === (AF = (0, RK.i)()) || void 0 === AF ? void 0 : AF.textureUrl(FF)) && void 0 !== sF ? sF : MK.ingameIconUrl(FF)) && void 0 !== IF ? IF : MK.notFoundUrl()
          };
          if (FF.startsWith(rK.d)) return {
            kind: "icon",
            url: yK(FF.slice(rK.d.length))
          };
          if (0 === (0, kK.i)()) return (0, GK.b)(), KF.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(FF);
          const uF = null !== (cF = XK(FF)) && void 0 !== cF ? cF : FF,
            iF = (0, kK.e)(uF),
            bF = void 0 === iF ? void 0 : eK.itemTypeNameOf(iF);
          if (void 0 !== JK(uF)) return {
            kind: "drawnBlock"
          };
          const oF = function(FF) {
            var cF;
            return null !== (cF = qK(TK(FF))) && void 0 !== cF ? cF : MK.notFoundUrl()
          }(uF);
          if ((0, tK.k)(uF) && ! function(FF) {
              const cF = (0, RK.i)();
              return null !== cF && (null !== cF.textureUrl(TK(FF)) || (0, tK.b)(FF).some((FF => null !== cF.modelUrl(FF))))
            }(uF)) return {
            kind: "model",
            url: oF,
            drawn: (0, tK.g)(uF)
          };
          if ("Gun" === bF) return {
            kind: "gun",
            url: oF
          };
          if (void 0 !== iF && "GrayscaleArmour" === eK.itemTypeOf(iF) || Object.hasOwn(oK.e, uF)) {
            var rF;
            const cF = null !== (rF = (0, oK.g)(FF)) && void 0 !== rF ? rF : (0, oK.g)(uF);
            if (cF) return {
              kind: "item",
              url: oF,
              tint: cF
            }
          }
          return {
            kind: "item",
            url: oF
          }
        },
        hasIcon: function(FF) {
          return void 0 !== XK(FF) || (0, rK.h)(FF) || FF.startsWith(rK.d)
        },
        isItemName: function(FF) {
          return void 0 !== XK(FF)
        }
      };

    function UK() {
      (0, KF.installPageSources)({
        commands: {
          ...KF.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: UI.o,
          prewarmCreativeIcons: iK
        },
        queries: HK,
        lookups: {
          ...KF.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...OK,
          lV: UI.i,
          drawCallStats: hI.l,
          iconsDrawAhead: sK
        }
      }), (0, HI.b)(), aK(), (0, ac.isWebKit)() || (0, OI.l)(), gI || (gI = !0, oF.k.subscribe("gameJoined", (() => {
        var FF;
        vI = !1, null === (FF = KK) || void 0 === FF || FF(), KK = null;
        for (const {
            name: cF,
            slot: IF
          }
          of cK.splice(0)) IF.asked.delete(cF)
      })), oF.k.subscribe("gamePlayable", (() => {
        vI = !0, AK()
      })), KF.gameBridge.subscribe("inventory", AK), KF.gameBridge.subscribe("itemIconsVersion", (() => {
        FK.clear(), AK()
      })))
    }
    var hK = IF(730),
      mK = IF(42859);

    function nK(FF) {
      if (null === FF || void 0 === FF || !FF.isCoreRunning) return null;
      const {
        api: cF,
        chunks: IF,
        items: KF,
        tables: sF
      } = FF;
      return {
        playerFeet() {
          const FF = cF.VV(cF.localId);
          return null !== FF && void 0 !== FF && FF.every(Number.isFinite) ? FF : null
        },
        chunkBlocks: FF => IF.isLoaded(FF[0], FF[1], FF[2]) ? (FF, cF, KF) => IF.Ur(FF, cF, KF) : null,
        blockName: FF => sF.nameOfId(FF),
        inventory: () => ({
          slots: KF.playerItems().map((FF => FF ? {
            name: FF.name,
            amount: FF.amount
          } : null)),
          heldSlot: KF.selectedSlot
        }),
        nearby() {
          const IF = [];
          for (let sF = 0; sF < cF.idStr.length; sF++) {
            var KF;
            const AF = cF.idStr[sF],
              uF = cF.serverIds[sF],
              iF = cF.kinds[sF];
            if (null === AF || cF.isLocal(uF) || iF >>> tF.e !== tF.y.Lifeform) continue;
            const bF = cF.VV(uF),
              oF = hK.l[iF & tF.h];
            bF && void 0 !== oF && IF.push({
              kind: "Player" === oF ? "player" : oF,
              name: null !== (KF = FF.clientApi.getEntityName(AF)) && void 0 !== KF ? KF : null,
              position: bF
            })
          }
          return IF
        },
        droppedItems() {
          let FF = 0;
          for (let IF = 0; IF < cF.idStr.length; IF++) null !== cF.idStr[IF] && cF.kinds[IF] >>> tF.e === tF.y.Item && FF++;
          return FF
        }
      }
    }
    const ZK = {
        worldCodeAiChunk: FF => Promise.resolve((0, mK.c)(nK((0, uF.k)()), FF)),
        worldCodeAiGameState: () => Promise.resolve((0, mK.g)(nK((0, uF.k)())))
      },
      jK = function(FF) {
        const cF = kI(),
          KF = kI(),
          sF = new Set,
          AF = new Set,
          uF = () => {
            var cF, IF;
            return null !== (cF = null === (IF = FF.runtime()) || void 0 === IF ? void 0 : IF.currentViewer) && void 0 !== cF ? cF : null
          };
        let iF = null,
          bF = null;
        const rF = (FF, cF) => ({
            current: FF,
            watch(IF) {
              let KF = FF();
              return cF.add((() => {
                const cF = FF();
                cF !== KF && (KF = cF, IF(cF))
              }))
            }
          }),
          kF = FF => ({
            watch: cF => (FF.add(cF), () => {
              FF.delete(cF)
            })
          }),
          QF = FF => {
            const cF = uF(),
              IF = null === cF || void 0 === cF ? void 0 : cF.view;
            cF && IF && cF.seek(Math.max(0, Math.min(IF.totalTicks - 1, IF.mG + FF * GF.sd)))
          },
          YF = {
            replay: rF((() => {
              var FF;
              const cF = uF(),
                IF = null !== (FF = null === cF || void 0 === cF ? void 0 : cF.view) && void 0 !== FF ? FF : null;
              return null === cF || null === IF || IF.state === GF.ad.None ? (iF = null, null) : (iF = (0, gF.p)(iF, {
                id: cF.id,
                mG: IF.mG,
                totalTicks: IF.totalTicks,
                KJ: GF.sd,
                playing: IF.state === GF.ad.Playing,
                speed: IF.speed,
                cameraMode: IF.cameraMode,
                freecam: "freecam" === IF.cameraMode
              }), iF)
            }), cF),
            replayEdits: rF((() => {
              var FF;
              const cF = uF(),
                IF = null !== (FF = null === cF || void 0 === cF ? void 0 : cF.view) && void 0 !== FF ? FF : null;
              return null === cF || null === IF || IF.state === GF.ad.None ? (bF = null, null) : (bF = (0, gF.p)(bF, {
                cameraKeyframes: [...cF.keyframes],
                playbackMark: IF.mark,
                fileName: cF.fileName,
                unsavedChanges: cF.unsavedChanges,
                suggestSaveAs: cF.suggestSaveAs
              }), bF)
            }), cF),
            replayRecorder: rF((() => {
              var cF, IF;
              return null !== (cF = null === (IF = FF.runtime()) || void 0 === IF ? void 0 : IF.recorder.current) && void 0 !== cF ? cF : oI.d.states.replayRecorder.current()
            }), KF),
            replayVideoExporting: {
              current: uI.c,
              watch: FF => (0, oF.o)("replayViewer|videoExportChanged", (() => {
                FF((0, uI.c)())
              }))
            }
          },
          zF = {
            replayUiActionRequested: kF(AF),
            replayViewerRequested: kF(sF)
          },
          BF = FF => {
            for (const cF of sF) cF(FF)
          },
          JF = () => {
            var KF;
            !0 === (null === (KF = uF()) || void 0 === KF ? void 0 : KF.isOpen) && Promise.all([IF.e(123), IF.e(86)]).then((() => IF(67001))).then((IF => {
              let {
                startWasmReplayVideoExport: KF
              } = IF;
              return KF({
                viewer: uF,
                canvas: () => {
                  var cF, IF;
                  return null !== (cF = null === (IF = FF.canvas) || void 0 === IF ? void 0 : IF.call(FF)) && void 0 !== cF ? cF : null
                },
                watchViewer: cF.add,
                requestViewer: BF
              })
            }), (FF => {
              console.error("Couldn't load the video export", FF), bI.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((FF => {
              console.error("The video export failed", FF)
            }))
          },
          SF = {
            replayAction(FF) {
              if ((0, uI.c)()) return;
              const cF = uF();
              switch (FF) {
                case "replaySkipBack":
                  QF(-1);
                  break;
                case "replaySkipForward":
                  QF(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== cF && void 0 !== cF && cF.view && cF.setSpeed((0, AI.j)(cF.view.speed, "replaySpeedUp" === FF ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === cF || void 0 === cF || cF.addKeyframe()
              }
            },
            setReplayPlaying(FF) {
              var cF, IF;
              (0, uI.c)() || (FF ? null === (cF = uF()) || void 0 === cF || cF.play() : null === (IF = uF()) || void 0 === IF || IF.pause())
            },
            seekReplay(FF) {
              var cF;
              let {
                mG: IF,
                ignorePlaybackMark: KF
              } = FF;
              null === (cF = uF()) || void 0 === cF || cF.seek(IF, null !== KF && void 0 !== KF && KF)
            },
            setReplayCameraMode(FF) {
              var cF;
              null === (cF = uF()) || void 0 === cF || cF.setCameraMode(FF)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(FF) {
              var cF;
              null === (cF = uF()) || void 0 === cF || cF.setKeyframe(FF)
            },
            moveReplayCameraKeyframe(FF) {
              var cF;
              let {
                from: IF,
                to: KF
              } = FF;
              null === (cF = uF()) || void 0 === cF || cF.moveKeyframe(IF, KF)
            },
            deleteReplayCameraKeyframes(FF) {
              var cF;
              let {
                start: IF,
                end: KF
              } = FF;
              null === (cF = uF()) || void 0 === cF || cF.deleteKeyframes(IF, KF)
            },
            setReplayPlaybackMark(FF) {
              var cF;
              null === (cF = uF()) || void 0 === cF || cF.setMark(FF)
            },
            cropReplay(FF) {
              var cF, IF;
              let {
                start: KF,
                end: sF
              } = FF;
              return !(0, uI.c)() && (null !== (cF = null === (IF = uF()) || void 0 === IF ? void 0 : IF.crop(KF, sF)) && void 0 !== cF && cF)
            },
            holdReplayForShaderPackFailure(FF) {
              const cF = uF();
              cF && (cF.holdForShaderPackFailure(), function(FF) {
                Promise.resolve().then((() => IF(4430))).then((cF => {
                  let {
                    shaderPackPage: IF
                  } = cF;
                  IF.block(FF)
                })).catch((FF => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", FF)
                }))
              }(FF))
            },
            exportReplayVideo() {
              JF()
            },
            toggleRecording() {
              var cF;
              null === (cF = FF.runtime()) || void 0 === cF || cF.recorder.toggleRecording()
            },
            saveClip() {
              var cF;
              null === (cF = FF.runtime()) || void 0 === cF || cF.recorder.saveClip()
            },
            setRecorderPrefs(cF) {
              var IF;
              let {
                clipping: KF,
                clipSeconds: sF
              } = cF;
              null === (IF = FF.runtime()) || void 0 === IF || IF.recorder.setPrefs(KF, sF)
            },
            setReplayViewerOpen(cF) {
              var IF;
              (0, Bc.f)(cF) && (null === (IF = FF.runtime()) || void 0 === IF || IF.recorder.viewerShown(cF))
            },
            recordFlyingMiddleText(cF) {
              var IF;
              let {
                content: KF,
                eF: sF,
                angle: AF,
                DF: uF
              } = cF;
              null === (IF = FF.runtime()) || void 0 === IF || IF.recorder.recordFlyingText(JSON.stringify(KF), sF, AF, uF)
            },
            dragReplayCamera(cF) {
              var IF;
              let {
                dx: KF,
                dy: sF
              } = cF;
              null === (IF = FF.freecam()) || void 0 === IF || IF.drag(KF, sF)
            },
            moveReplayFreecam(cF) {
              var IF;
              null === (IF = FF.freecam()) || void 0 === IF || IF.move(cF)
            },
            holdReplayFreecamVertical(cF) {
              var IF;
              let {
                action: KF,
                nu: sF
              } = cF;
              null === (IF = FF.freecam()) || void 0 === IF || IF.holdVertical(KF, sF)
            }
          },
          VF = FF => {
            var cF;
            const IF = uF(),
              KF = null !== (cF = null === IF || void 0 === IF ? void 0 : IF.view) && void 0 !== cF ? cF : null;
            rI.has(FF) ? (FF => {
              for (const cF of AF) cF(FF)
            })(FF) : GI.has(FF) ? SF.replayAction(FF) : "replayPlayPause" === FF ? IF && KF && KF.state !== GF.ad.None && SF.setReplayPlaying(KF.state !== GF.ad.Playing) : "replayChangeCameraMode" === FF ? null === IF || void 0 === IF || IF.cycleCameraMode() : "replayExit" === FF ? !0 === (null === IF || void 0 === IF ? void 0 : IF.inPlayback) && (0, dc.m)((0, iI.f)()) : "replayExportVideo" === FF && JF()
          };
        let tF = !1;
        return {
          states: YF,
          events: zF,
          commands: SF,
          lookups: {
            replayCamera() {
              var cF, IF, KF;
              return !0 !== (null === (cF = uF()) || void 0 === cF ? void 0 : cF.isOpen) ? null : null !== (IF = null === (KF = FF.cameraView) || void 0 === KF ? void 0 : KF.call(FF)) && void 0 !== IF ? IF : null
            },
            leaveGameReloadsPage() {
              var FF;
              return !0 === (null === (FF = uF()) || void 0 === FF ? void 0 : FF.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var FF;
              const IF = !0 === (null === (FF = uF()) || void 0 === FF ? void 0 : FF.inPlayback);
              IF !== tF && (tF = IF, oF.k.YG("connectedGameChanged")), cF.fire()
            },
            recorderChanged: KF.fire,
            keyDown: FF => {
              var cF;
              switch (FF) {
                case "recordGame":
                  return void SF.toggleRecording();
                case "recordClip":
                  return void((0, Bc.e)() || SF.saveClip())
              }(0, uI.c)() || ("replayViewerOpen" !== FF ? FF.startsWith("replay") && ((0, Bc.e)() || !0 === (null === (cF = uF()) || void 0 === cF ? void 0 : cF.inPlayback)) && VF(FF) : BF("toggle"))
            }
          }
        }
      }({
        runtime: sF.k,
        cameraView: () => {
          var FF;
          const cF = null === (FF = (0, uF.k)()) || void 0 === FF ? void 0 : FF.renderFrame;
          if (!cF) return null;
          const [IF, KF, sF] = cF.cameraPosition, [AF, iF, bF] = cF.cameraDirection;
          return {
            position: [IF, KF, sF],
            direction: [AF, iF, bF]
          }
        },
        canvas: () => {
          var FF, cF, IF;
          return null !== (FF = null === (cF = (IF = (0, AF.L)()).canvas) || void 0 === cF ? void 0 : cF.call(IF)) && void 0 !== FF ? FF : null
        },
        freecam: sF.j
      }),
      NK = {
        states: {
          ...oc,
          ...Qc.i,
          ...jK.states,
          ...zI,
          ...UF
        },
        events: {
          ...rc,
          ...BF,
          ...Qc.e,
          ...DF.e,
          ...aI.j,
          ...jK.events,
          ...BI,
          ...eF.k
        },
        commands: {
          ...MF,
          ...Gc,
          ...JF,
          ...Qc.c,
          ...Wc,
          ...xI,
          ...eF.h,
          ...lc,
          ...jK.commands,
          ...MI,
          ...hF,
          ...lI,
          ...Yc
        },
        queries: {
          ...Qc.h,
          ...ZK
        },
        lookups: {
          ...kc,
          ...dF,
          ...aI.n,
          ...jK.lookups,
          ...fF,
          ...sI,
          ...yI,
          ...mF
        }
      };

    function wK() {
      (0, iF.e)(zF.o), (0, sF.n)(jK.feed), (0, DF.i)(), vc || (vc = !0, (0, zF.l)(aF.j, (FF => {
        const cF = (0, PF.f)(aF.j, FF);
        "string" === typeof cF && Promise.resolve().then((() => IF(5420))).then((FF => {
          let {
            onCosmeticPackGranted: IF
          } = FF;
          IF(cF)
        }))
      })), (0, zF.l)(aF._, (FF => {
        const cF = (0, PF.f)(aF._, FF);
        "number" === typeof cF && oF.k.YG("serverUpdating", Date.now() + cF, !0)
      })), (0, zF.l)(aF.E, (FF => {
        const cF = (0, PF.f)(aF.E, FF);
        if ((0, PF.d)(cF)) {
          const {
            SF: FF,
            VF: IF
          } = cF;
          (0, Ec.d)({
            SF: "string" === typeof FF ? FF : null,
            VF: "string" === typeof IF ? IF : null
          })
        }
      })), (0, zF.l)(rF.sc.NewUiRequest, (FF => {
        const cF = (0, PF.i)(FF);
        (0, PF.d)(cF) && "number" === typeof cF.id && (0, PF.d)(cF.clientParameters) && (0, gc.d)(cF.id, cF.clientParameters)
      })), (0, zF.l)(aF.S, (FF => {
        const cF = (0, PF.f)(aF.S, FF);
        "number" === typeof cF && (0, gc.f)(cF)
      })), (0, zF.h)(gc.c), (0, zF.l)(rF.sc.UiRequestPopup, (FF => {
        const cF = (0, PF.i)(FF);
        if ((0, PF.d)(cF) && "number" === typeof cF.id && ("string" === typeof cF.text || (0, PF.d)(cF.text) && "string" === typeof cF.text.translationKey)) {
          const FF = cF.id;
          (0, gc.h)(FF, cF.text, !0 === cF.destructive, (cF => {
            Wc.answerUiRequest({
              id: FF,
              Ib: cF
            })
          }))
        }
      })), (0, zF.l)(rF.sc.TopRightHelper, (FF => {
        const cF = (0, PF.i)(FF);
        void 0 !== cF && oF.k.YG("TopRightHelper", cF, !0)
      })), (0, zF.l)(rF.sc.TaskProgress, (FF => {
        const cF = (0, PF.i)(FF);
        (0, PF.d)(cF) && "string" === typeof cF.taskId && "number" === typeof cF.progress && (0, wc.c)({
          taskId: cF.taskId,
          progress: cF.progress
        })
      }))), eI || (eI = !0, (0, zF.l)(aF.p, (FF => {
        const cF = (0, PF.f)(aF.p, FF);
        (0, PF.d)(cF) && oF.k.YG("showShopFromServer", {
          toggle: cF.zc,
          Bc: cF.Bc
        }, !0)
      })), (0, zF.l)(rF.sc.OverShopInfo, (FF => {
        const cF = (0, PF.i)(FF);
        (0, PF.d)(cF) && oF.k.YG("overShopInfo", cF.info, !0)
      })), (0, zF.l)(rF.sc.ShowShopTutorial, (() => {
        oF.k.YG("showShopTutorial", null, !0)
      }))), RI || (RI = !0, (0, zF.g)((() => {
        var FF;
        (0, JI.resetLeaveEvents)(), null === (FF = pI) || void 0 === FF || FF(), pI = (0, zF.e)() ? (0, VI.onVisitSessionGameServerConnected)(zF.e) : null, (0, zF.e)() || oF.k.ZJ()
      })), (0, zF.l)(rF.sc.SetCookie, (FF => {
        const cF = (0, PF.i)(FF),
          IF = (0, dc.e)().gameNameWithVariation;
        (0, PF.d)(cF) && "string" === typeof cF.key && null !== IF && (0, SI.setCookie)(IF, cF.key, cF.value)
      })), (0, zF.l)(rF.sc.LeaveValues, (FF => {
        const cF = (0, PF.i)(FF);
        if ((0, PF.d)(cF) && "string" === typeof cF.leaveEventType) {
          const {
            leaveEventType: FF,
            category: IF,
            subCategory: KF,
            value: sF
          } = cF;
          (0, JI.updateLeaveValue)({
            leaveEventType: FF,
            category: IF,
            subCategory: KF,
            value: sF
          })
        }
      })), (0, zF.l)(rF.sc.CustomAnalyticsEvent, (FF => {
        const cF = (0, PF.i)(FF);
        if ((0, PF.d)(cF) && "string" === typeof cF.cat1) {
          const {
            cat1: FF,
            cat2: IF,
            cat3: KF,
            value: sF
          } = cF;
          (0, JI.logCustomAnalyticsEvent)({
            cat1: FF,
            cat2: IF,
            cat3: KF,
            value: sF
          })
        }
      })), (0, zF.l)(rF.sc.ProgressionEvent, (FF => {
        const cF = (0, PF.i)(FF);
        if ((0, PF.d)(cF)) {
          const {
            type: FF,
            location1: IF,
            location2: KF,
            location3: sF,
            score: AF
          } = cF;
          (0, JI.logProgressionEvent)({
            type: FF,
            location1: IF,
            location2: KF,
            location3: sF,
            score: AF
          })
        }
      })), (0, zF.l)(rF.sc.ResourceEvent, (FF => {
        const cF = (0, PF.i)(FF);
        if ((0, PF.d)(cF)) {
          const {
            type: FF,
            resourceType: IF,
            amount: KF,
            category: sF,
            itemName: AF
          } = cF;
          (0, JI.logResourceEvent)({
            type: FF,
            resourceType: IF,
            amount: KF,
            category: sF,
            itemName: AF
          })
        }
      })), (0, zF.l)(rF.sc.LeaderboardResponse, (FF => {
        const cF = (0, PF.i)(FF);
        if ((0, PF.d)(cF)) {
          const {
            category: FF,
            timeframe: IF,
            data: KF
          } = cF;
          oF.k.YG("leaderboardResponse", {
            category: FF,
            timeframe: IF,
            data: KF
          })
        }
      })), (0, zF.l)(aF.w, (FF => {
        const cF = (0, PF.f)(aF.w, FF);
        "string" === typeof cF && (0, tI.e)(FF.conn, cF)
      })), (0, zF.l)(aF.z, (FF => {
        const cF = (0, PF.f)(aF.z, FF);
        "string" === typeof cF && console.error(`[logErrorToConsole]: ${cF}`)
      }))), yF(), (0, aI.e)(), yc || (yc = !0, (0, zF.l)(aF.i, (FF => {
        const cF = (0, PF.f)(aF.i, FF);
        void 0 !== cF && (0, Xc.l)(cF)
      }))), Nc(), Cc(), jF || (jF = !0, (0, AF.t)(NF)), KF.gameBridge.attach(NK), UK()
    }
  },
  38935: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF,
      h: () => iF
    });
    var KF = IF(38941);
    let sF = null,
      AF = null;

    function uF() {
      return sF ??= IF.e(81).then((() => IF(44577))).catch((FF => {
        throw sF = null, FF
      })), sF
    }

    function iF() {
      return AF ??= Promise.all([uF(), (0, KF.h)()]).then((FF => {
        let [cF] = FF;
        return cF
      }), (FF => {
        throw AF = null, FF
      })), AF
    }
  },
  38945: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF
    });
    const KF = {
      wait: function(FF) {
        return new Promise((cF => {
          setTimeout(cF, FF)
        }))
      },
      stallMs: 2e4
    };
    class sF {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : KF;
        this.url = FF, this.options = cF, this.timing = IF, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = FF
      }
      ready() {
        if (null === this.fetched) {
          const FF = new AbortController;
          this.fetchAbort = FF, this.fetched = this.fetchWithRetries(FF.signal).then((cF => (this.fetchAbort === FF && (this.fetchAbort = null), cF)))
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
        for (let cF = 0;; cF++) {
          const IF = new URL(this.url);
          if (cF > 0 && IF.searchParams.set("cache-bust", `${Date.now()}-${cF}`), await this.fetchWhole(IF, FF)) return this.scriptUrl = IF, !0;
          if (cF >= 3 || FF.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** cF), FF.aborted) return !1
        }
      }
      async fetchWhole(FF, cF) {
        const IF = new AbortController;
        let KF;
        const sF = () => {
            clearTimeout(KF), KF = setTimeout((() => {
              IF.abort()
            }), this.timing.stallMs)
          },
          AF = () => {
            IF.abort()
          };
        cF.addEventListener("abort", AF, {
          once: !0
        }), sF();
        try {
          var uF;
          const cF = await fetch(FF, {
            signal: IF.signal
          });
          if (!cF.ok) return !1;
          const KF = null === (uF = cF.body) || void 0 === uF ? void 0 : uF.getReader();
          if (!KF) return !1;
          for (;;) {
            const {
              done: FF
            } = await KF.read();
            if (FF) return !0;
            sF()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(KF), cF.removeEventListener("abort", AF)
        }
      }
    }
  },
  40040: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF
    });
    const KF = {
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
  36492: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF,
      h: () => sF
    });
    const KF = "bedwarsQuickBuy",
      sF = ["damage", "protection", "generator"]
  },
  42057: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF,
      g: () => sF
    });
    const KF = ["description", "label"];

    function sF(FF) {
      const cF = FF.type;
      return {
        type: cF,
        params: FF[cF]
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);