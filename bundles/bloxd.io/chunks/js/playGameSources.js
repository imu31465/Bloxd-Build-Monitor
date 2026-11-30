export const id = 56;
export const ids = [56];
export const modules = {
  41936: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => LC,
      e: () => PC,
      i: () => aC
    });
    const oC = 6e3;

    function aC(CC, DC) {
      return [Math.floor(CC[0] / DC) * DC, Math.floor(CC[1] / DC) * DC, Math.floor(CC[2] / DC) * DC]
    }

    function PC(CC) {
      const DC = (null !== CC && void 0 !== CC ? CC : "").match(/-?\d+(?:\.\d+)?/g);
      return DC && DC.length >= 3 ? [Number(DC[0]), Number(DC[1]), Number(DC[2])] : null
    }

    function AC(CC, DC) {
      return CC === DC ? String(CC) : `${CC}-${DC}`
    }

    function KC(CC, DC, lC, oC) {
      const aC = [];
      let PC = new Map;
      for (let AC = CC[2]; AC < CC[2] + DC; AC++) {
        const KC = new Map;
        let LC = CC[0];
        for (; LC < CC[0] + DC;) {
          const aC = oC(LC, lC, AC);
          let vC = LC;
          for (; vC + 1 < CC[0] + DC && oC(vC + 1, lC, AC) === aC;) vC++;
          if (null !== aC) {
            const CC = `${LC} ${vC} ${aC}`,
              DC = PC.get(CC);
            DC ? (DC.z1 = AC, PC.delete(CC), KC.set(CC, DC)) : KC.set(CC, {
              x0: LC,
              x1: vC,
              z0: AC,
              z1: AC,
              name: aC
            })
          }
          LC = vC + 1
        }
        aC.push(...PC.values()), PC = KC
      }
      return aC.push(...PC.values()), aC.sort(((CC, DC) => CC.z0 - DC.z0 || CC.x0 - DC.x0)).map((CC => `x${AC(CC.x0,CC.x1)} z${AC(CC.z0,CC.z1)} ${CC.name}`))
    }

    function LC(CC, DC, lC, aC) {
      let PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : oC;
      const LC = [CC[0] + DC - 1, CC[1] + DC - 1, CC[2] + DC - 1],
        vC = null !== aC && aC.every(((DC, lC) => Math.floor(DC) >= CC[lC] && Math.floor(DC) <= LC[lC])),
        bC = [`The chunk from ${CC.join(" ")} to ${LC.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== aC && bC.push(`The player's feet are at ${aC.map(Math.floor).join(" ")}, ${vC?"in this chunk":"outside this chunk"}.`);
      const cC = [];
      for (let oC = CC[1]; oC <= LC[1]; oC++) {
        const aC = KC(CC, DC, oC, lC).join("; "),
          PC = cC[cC.length - 1];
        (null === PC || void 0 === PC ? void 0 : PC.boxes) === aC ? PC.to = oC : cC.push({
          from: oC,
          to: oC,
          boxes: aC
        })
      }
      const hC = cC.filter((CC => "" !== CC.boxes));
      0 === hC.length && bC.push("It is all air.");
      let kC = bC.join("\n").length;
      for (const oC of hC) {
        const CC = `y${AC(oC.from,oC.to)}: ${oC.boxes}`;
        if (kC += CC.length + 1, kC > PC) {
          bC.push(`Cut short: the layers from y${oC.from} up aren't shown, as there are too many blocks.`);
          break
        }
        bC.push(CC)
      }
      return bC.join("\n")
    }
  },
  10188: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC
    });
    var oC = lC(22);

    function aC() {
      return !oC.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  39001: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => AC,
      f: () => PC,
      j: () => aC
    });
    const oC = [.25, .5, 1, 2, 4, 8, 16];

    function aC(CC, DC) {
      const lC = oC;
      let aC = lC.indexOf(CC);
      return -1 === aC && (aC = lC.findIndex((DC => DC >= CC)), -1 === aC && (aC = lC.length - 1)), "up" === DC ? lC[Math.min(aC + 1, lC.length - 1)] : lC[Math.max(aC - 1, 0)]
    }

    function PC(CC) {
      return CC <= oC[0]
    }

    function AC(CC) {
      return CC >= oC[oC.length - 1]
    }
  },
  41185: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => PC,
      d: () => AC
    });
    var oC = lC(29);
    let aC = !1;

    function PC() {
      return aC
    }

    function AC(CC) {
      aC !== CC && (aC = CC, oC.h.zb("replayViewer|videoExportChanged"))
    }
  },
  38638: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => aC,
      g: () => PC
    });
    let oC = !1;

    function aC() {
      return oC
    }

    function PC(CC) {
      return oC !== CC && (oC = CC, !0)
    }
  },
  41127: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => PC
    });
    var oC = lC(29),
      aC = lC(2238);

    function PC(CC) {
      let {
        taskId: DC,
        progress: lC
      } = CC;
      const oC = aC.d.get("_tasks");
      null !== oC && void 0 !== oC && oC[DC] && aC.d.apply({
        _tasks: {
          ...oC,
          [DC]: {
            ...oC[DC],
            progress: lC
          }
        }
      })
    }
    oC.h.subscribe("clientTaskProgress", (CC => {
      PC(CC)
    }))
  },
  41906: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => kC,
      g: () => rC,
      h: () => vC,
      i: () => cC,
      l: () => hC,
      m: () => LC,
      n: () => AC,
      p: () => bC,
      q: () => yC
    });
    var oC = lC(2238),
      aC = lC(29),
      PC = lC(2250);
    const AC = (0, PC.m)((function() {
        var CC, DC, lC, aC;
        return {
          health: null !== (CC = oC.d.get("_health")) && void 0 !== CC ? CC : null,
          maxHealth: null !== (DC = oC.d.get("_totalMaxHealth")) && void 0 !== DC ? DC : null,
          shield: null !== (lC = oC.d.get("_shield")) && void 0 !== lC ? lC : null,
          maxShield: null !== (aC = oC.d.get("maxShield")) && void 0 !== aC ? aC : null
        }
      }), [], (0, PC.i)("_health", "_totalMaxHealth", "_shield", "maxShield")),
      KC = [{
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

    function LC(CC, DC) {
      return KC[(CC ? 2 : 0) + (DC ? 1 : 0)]
    }
    const vC = (0, PC.m)((function() {
      var CC;
      return null !== (CC = oC.d.get("_aura")) && void 0 !== CC ? CC : null
    }), [], (0, PC.i)("_aura"));

    function bC(CC) {
      return {
        watch: DC => (0, aC.j)("shotPlayer", (lC => {
          let {
            playerId: oC,
            damage: aC,
            wasCrit: PC,
            distance: AC
          } = lC;
          CC(oC) && DC({
            damage: aC,
            wasCrit: PC,
            distance: AC
          })
        }))
      }
    }

    function cC(CC) {
      return (0, PC.c)("chat", (DC => {
        let {
          serverChatMsgId: lC,
          worldCodeLineId: oC,
          content: aC,
          chatterEId: PC,
          chatterObjectsToReplay: AC
        } = DC;
        return {
          serverChatMsgId: null !== lC && void 0 !== lC ? lC : null,
          worldCodeLineId: null !== oC && void 0 !== oC ? oC : null,
          content: aC,
          author: PC ? CC(PC) : null,
          hiddenFromReplay: !0 === AC
        }
      }))
    }
    const hC = (0, PC.c)("chatRemoved");
    class kC {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const lC = this.shown;
        return CC !== this.needed && (this.needed = CC, this.neededSince = DC, null === CC && (this.shown = null)), this.shown !== this.needed && DC - this.neededSince > 200 && (this.shown = this.needed), this.shown !== lC
      }
    }

    function QC(CC) {
      return [{
        translationKey: `touchKeys:${CC}`
      }]
    }
    const rC = {
      open: QC("open"),
      close: QC("close"),
      milk: QC("milk"),
      shear: QC("shear"),
      tame: QC("tame"),
      feed: QC("feed"),
      ride: QC("ride")
    };

    function yC(CC) {
      return [{
        translationKey: "touchKeys:tameWith"
      }, " ", {
        icon: CC
      }]
    }
  },
  38148: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC,
      e: () => AC
    });
    var oC = lC(4747);
    let aC = null,
      PC = null;

    function AC() {
      return PC ??= lC.e(248).then((() => lC(38025))).then((CC => {
        let {
          ITEM_SPRITES: DC,
          ITEM_SPRITES_WITHOUT_FILE: lC,
          ITEM_FILES_WITHOUT_SPRITE: PC
        } = CC;
        aC = function(CC, DC, lC) {
          const aC = new Set,
            PC = (0, oC.x)(DC);
          let AC = 0;
          for (const [oC, KC] of CC.entries()) oC === PC[AC] ? AC++ : aC.add(KC);
          if ("" !== lC)
            for (const KC of lC.split(oC.r)) aC.add(KC);
          return aC
        }(DC.split(oC.r), lC, PC)
      }), (CC => {
        throw PC = null, CC
      })), PC
    }

    function KC(CC) {
      var DC, lC;
      return null !== (DC = null === (lC = aC) || void 0 === lC ? void 0 : lC.has(CC)) && void 0 !== DC && DC
    }
  },
  41920: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC,
      h: () => PC,
      i: () => aC
    });
    const oC = 128;

    function aC(CC, DC, lC, oC) {
      const aC = 2 * DC - 1,
        PC = 1 - 2 * lC,
        AC = CC(0) - aC * CC(3),
        KC = CC(4) - aC * CC(7),
        LC = CC(8) - aC * CC(11),
        vC = CC(1) - PC * CC(3),
        bC = CC(5) - PC * CC(7),
        cC = CC(9) - PC * CC(11);
      oC[0] = KC * cC - LC * bC, oC[1] = LC * vC - AC * cC, oC[2] = AC * bC - KC * vC;
      const hC = oC[0] * CC(3) + oC[1] * CC(7) + oC[2] * CC(11) < 0 ? -1 : 1,
        kC = Math.hypot(oC[0], oC[1], oC[2]) * hC;
      return oC[0] /= kC, oC[1] /= kC, oC[2] /= kC, oC
    }

    function PC(CC, DC, lC, oC, aC, PC) {
      const AC = [Math.floor(DC[0]), Math.floor(DC[1]), Math.floor(DC[2])],
        KC = [0, 0, 0],
        LC = [1 / 0, 1 / 0, 1 / 0],
        vC = [1 / 0, 1 / 0, 1 / 0];
      for (let hC = 0; hC < 3; hC++) KC[hC] = Math.sign(lC[hC]), 0 !== KC[hC] && (vC[hC] = Math.abs(1 / lC[hC]), LC[hC] = (AC[hC] + (KC[hC] > 0 ? 1 : 0) - DC[hC]) / lC[hC]);
      let bC = 0,
        cC = Math.abs(lC[0]) > Math.abs(lC[1]) ? 0 : 1;
      for (Math.abs(lC[2]) > Math.abs(lC[cC]) && (cC = 2); bC <= oC;) {
        if (CC(AC[0], AC[1], AC[2])) return aC[0] = AC[0], aC[1] = AC[1], aC[2] = AC[2], PC[0] = 0, PC[1] = 0, PC[2] = 0, PC[cC] = -KC[cC], !0;
        cC = LC[0] < LC[1] ? 0 : 1, LC[2] < LC[cC] && (cC = 2), bC = LC[cC], AC[cC] += KC[cC], LC[cC] += vC[cC]
      }
      return !1
    }
  },
  35672: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => QC,
      c: () => kC,
      g: () => bC,
      h: () => cC,
      j: () => LC,
      l: () => vC,
      p: () => KC
    });
    var oC = lC(4101),
      aC = lC(29);
    const PC = {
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

    function AC() {
      return (0, oC.s)("frame")
    }

    function KC(CC, DC) {
      if (!AC()) return DC();
      const lC = performance.now();
      try {
        return DC()
      } finally {
        const DC = performance.now() - lC;
        PC[CC] += DC, PC.maxMs = Math.max(PC.maxMs, DC)
      }
    }

    function LC(CC) {
      AC() && (CC ? PC.modelPageDraws++ : PC.pageDraws++)
    }

    function vC() {
      AC() && PC.workerDraws++
    }

    function bC() {
      AC() && PC.workerAskedMs < 0 && (PC.workerAskedMs = performance.now())
    }

    function cC() {
      AC() && PC.workerStartedMs < 0 && (PC.workerStartedMs = performance.now())
    }
    let hC = null;

    function kC() {
      return hC
    }

    function QC() {
      return {
        ...PC
      }
    }
    aC.h.subscribe("gameJoined", (() => {
      AC() && (PC.maxMs = 0, hC = {
        atJoin: QC(),
        joinedMs: performance.now()
      })
    }))
  },
  38560: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => sC,
      d: () => ZC,
      e: () => nC,
      h: () => EC,
      i: () => wC
    });
    var oC = lC(305),
      aC = lC(125);
    const PC = new(lC(38175).e)(new URL(lC.p + lC.u(3), lC.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var AC = lC(1907),
      KC = lC(2471),
      LC = lC(35672);
    const vC = 1e4,
      bC = 3e4;
    let cC = null,
      hC = null,
      kC = null,
      QC = !1,
      rC = 0;
    const yC = new Map;
    let iC = null;
    const XC = new Map,
      RC = new Map;

    function EC(CC) {
      const DC = new Promise(((DC, lC) => {
        const oC = new Image;
        oC.crossOrigin = "anonymous", oC.fetchPriority = "high", oC.onload = () => {
          DC(oC)
        }, oC.onerror = () => {
          lC(new Error(`A block icon's texture did not load: ${CC.slice(0,100)}`))
        }, oC.src = CC
      }));
      return (0, KC.g)(DC)
    }

    function xC(CC) {
      var DC, lC;
      QC || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${CC}`), QC = !0, null === (DC = cC) || void 0 === DC || DC.terminate(), cC = null, hC = null, XC.clear(), RC.clear();
      for (const oC of yC.values()) oC(null);
      yC.clear(), null === (lC = iC) || void 0 === lC || lC()
    }

    function nC() {
      return null !== hC
    }

    function wC() {
      return (0, LC.g)(), kC ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === oC.e.ios_icon_worker_v1 && (0, aC.isWebKit)()) return;
        try {
          cC = await async function() {
            return await PC.ready(), PC.start()
          }()
        } catch (KC) {
          return void xC(`did not start (${String(KC)})`)
        }
        let CC = () => {};
        const DC = new Promise((DC => {
          CC = DC
        }));
        cC.onmessage = DC => {
          let {
            data: lC
          } = DC;
          if ("started" === lC.type) hC = cC, (0, LC.h)(), CC();
          else if ("failed" === lC.type) xC(`failed a draw (${lC.message})`);
          else {
            var oC;
            const CC = yC.get(lC.id);
            CC && ((0, LC.l)(), CC(lC.url), yC.delete(lC.id)), null === (oC = iC) || void 0 === oC || oC()
          }
        }, cC.onerror = DC => {
          DC.preventDefault(), xC(`stopped (${DC.message||"its script did not load or run"})`), CC()
        };
        const lC = `did not start in ${bC/1e3} s`;
        await (0, AC.j)(DC, bC, lC).catch((() => {
          xC(lC)
        }))
      }(), kC
    }

    function uC() {
      if (null !== iC || 0 === yC.size) return;
      const CC = new Promise((CC => {
          iC = CC
        })),
        DC = `did not answer in ${vC/1e3} s`;
      (0, AC.j)(CC, vC, DC).then((() => {
        iC = null, uC()
      }), (() => {
        iC = null, xC(DC)
      }))
    }

    function jC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      CC.postMessage(DC, lC)
    }

    function SC(CC, DC, lC, oC) {
      let aC = DC.get(lC);
      return void 0 === aC && (aC = oC().then((async DC => {
        let {
          image: lC,
          request: oC
        } = DC;
        try {
          const DC = await createImageBitmap(lC);
          jC(CC, oC(DC), [DC])
        } catch (aC) {
          xC(`could not take an image (${String(aC)})`)
        }
      })), aC.catch((() => {
        DC.get(lC) === aC && DC.delete(lC)
      })), DC.set(lC, aC)), aC
    }
    async function BC(CC, DC) {
      wC();
      const lC = hC;
      if (null === lC) return null;
      if (await CC(lC), hC !== lC) return null;
      const oC = ++rC;
      return new Promise((CC => {
        yC.set(oC, CC), jC(lC, DC(oC)), uC()
      }))
    }

    function sC(CC, DC, lC) {
      return BC((DC => Promise.all([CC.top, CC.left, CC.right].map((CC => function(CC, DC) {
        return SC(CC, XC, DC, (async () => ({
          image: await EC(DC),
          request: CC => ({
            type: "texture",
            url: DC,
            bitmap: CC
          })
        })))
      }(DC, CC))))), (oC => ({
        type: "draw",
        id: oC,
        ...CC,
        size: DC,
        outlineWidth: lC
      })))
    }

    function ZC(CC, DC, lC, oC) {
      return BC((lC => function(CC, DC, lC) {
        return SC(CC, RC, DC, (async () => {
          const {
            texture: CC,
            ...oC
          } = await lC();
          return {
            image: await EC(CC),
            request: CC => ({
              type: "model",
              name: DC,
              bitmap: CC,
              geometry: oC
            })
          }
        }))
      }(lC, CC, DC)), (DC => ({
        type: "drawModel",
        id: DC,
        name: CC,
        size: lC,
        outlineWidth: oC
      })))
    }
  },
  41902: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC
    });
    var oC = lC(2178);

    function aC(CC, DC, lC) {
      return (0, oC.r)(CC, DC) < lC
    }
  },
  40456: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC,
      c: () => oC
    });
    const oC = 3e3,
      aC = oC - 500
  },
  10118: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC
    });
    var oC = lC(1393);

    function aC(CC, DC) {
      var lC, aC;
      try {
        const lC = (0, oC.d)();
        if ("function" === typeof lC) {
          const oC = new lC(CC, DC);
          if (oC.type === CC) return oC
        }
      } catch {}
      const PC = document.createEvent("Event");
      return PC.initEvent(CC, null !== (lC = null === DC || void 0 === DC ? void 0 : DC.bubbles) && void 0 !== lC && lC, null !== (aC = null === DC || void 0 === DC ? void 0 : DC.cancelable) && void 0 !== aC && aC), PC
    }
  },
  38623: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => hC,
      c: () => bC,
      d: () => kC,
      e: () => cC
    });
    var oC = lC(382),
      aC = lC(741),
      PC = lC(751),
      AC = lC(46);
    const KC = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      LC = "playSessionGameNameWithVariation",
      vC = "wasMatchmakePlayer";

    function bC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AC.m;
      (0, PC.j)(CC, KC)
    }

    function cC() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AC.m).setItem(vC, !0)
    }

    function hC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AC.m;
      return (0, PC.c)(CC, KC)
    }

    function kC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AC.m;
      const lC = (0, PC.c)(DC, KC),
        bC = function(CC) {
          const DC = CC.getItem(LC);
          return "string" !== typeof DC ? null : DC
        }(DC),
        cC = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AC.m).getItem(vC)
        }(DC);
      let hC;
      return hC = null !== lC && null !== bC && (0, PC.g)(DC, KC) && function(CC, DC, lC) {
          const aC = (0, oC._b)(CC),
            PC = (0, oC._b)(DC),
            AC = (0, oC.Vb)(CC),
            KC = (0, oC.Vb)(DC);
          return !(aC !== PC || !lC) || aC === PC && AC === KC
        }(bC, CC, cC) ? lC : (0, aC.h)(), (0, PC.k)(DC, KC, hC), DC.setItem(LC, CC),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AC.m).removeItem(vC)
        }(DC), hC
    }
  },
  41121: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => bC
    });
    var oC = lC(1355),
      aC = lC(1557),
      PC = lC(22),
      AC = lC(1523),
      KC = lC(1541),
      LC = lC(1763),
      vC = lC(38623);

    function bC(CC) {
      let {
        dD: DC,
        MD: lC
      } = CC;
      const bC = null !== DC && void 0 !== DC ? DC : (0, KC.e)().gameNameWithVariation;
      (0, oC.B)(bC) && ((0, vC.e)(), (0, AC.cb)((() => {
        console.log("Received matchmaking order from game server to game", DC), (0, PC.k)("inGameReplay"), (0, LC.navigatePreserveSearch)((0, aC.e)(bC, null !== lC && void 0 !== lC ? lC : void 0))
      }), "video_start"))
    }
  },
  41294: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC
    });
    var oC = lC(29),
      aC = lC(2282);

    function PC(CC) {
      var DC, lC;
      const PC = (0, aC.n)(null !== (DC = null === (lC = aC.x.toggleFreeCam) || void 0 === lC ? void 0 : lC[0]) && void 0 !== DC ? DC : null);
      oC.h.zb("showBottomMessage", {
        message: `Free Camera ${CC?"Enabled":"Disabled"}${PC?` - Press ${PC} to toggle`:""}`,
        timeoutLength: 2e3,
        type: "Warning"
      })
    }
  },
  41115: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => bC,
      f: () => LC,
      g: () => vC,
      k: () => cC
    });
    var oC = lC(2215),
      aC = lC(29),
      PC = lC(1607),
      AC = lC(1396);
    const KC = new Map;

    function LC(CC, DC) {
      aC.h.zb("newUiRequest", {
        id: CC,
        clientParameters: DC
      }, !0)
    }

    function vC(CC) {
      aC.h.zb("removeUiRequest", CC, !0);
      const DC = KC.get(CC);
      DC && (DC.tearDownNotification(), KC.delete(CC))
    }

    function bC() {
      aC.h.zb("clearUiRequests");
      for (const CC of KC.values()) CC.tearDownNotification();
      KC.clear()
    }

    function cC(CC, DC, lC, aC) {
      const LC = "string" === typeof DC ? {
          translationKey: DC
        } : DC,
        vC = PC.NotificationProvider.showPromptPopup({
          title: LC.translationKey,
          textOpts: {
            title: (0, AC.i)(LC.params, oC.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: lC,
          unlockPointerKey: "uiRequestPopup"
        });
      KC.set(CC, vC), vC.getResult().then((DC => {
        KC.delete(CC), "notificationTornDown" !== DC && aC(DC)
      }))
    }
  },
  41929: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => cC,
      i: () => hC
    });
    var oC = lC(226),
      aC = lC(41936);
    const PC = 20;

    function AC(CC) {
      return CC.map(Math.floor).join(" ")
    }

    function KC(CC) {
      return null === CC.amount || 1 === CC.amount ? CC.name : `${CC.amount} ${CC.name}`
    }
    var LC = lC(41939),
      vC = lC(2238),
      bC = lC(1541);

    function cC(CC, DC) {
      if (!CC) return LC.b;
      const lC = CC.playerFeet();
      if (!lC) return "The player isn't in the world yet, so no blocks can be seen.";
      const PC = oC.c.kc,
        AC = (0, aC.i)(null !== DC && void 0 !== DC ? DC : lC, PC),
        KC = CC.chunkBlocks(AC);
      return KC ? (0, aC.d)(AC, PC, ((DC, lC, oC) => {
        const aC = KC(DC, lC, oC);
        return 0 === aC ? null : CC.blockName(aC).split("|")[0]
      }), lC) : `The chunk from ${AC.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${lC.map(Math.floor).join(" ")}.`
    }

    function hC(CC) {
      var DC, lC, oC;
      if (!CC) return LC.c;
      const aC = CC.playerFeet();
      if (!aC) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: cC,
        heldSlot: hC
      } = CC.inventory();
      return function(CC) {
        const DC = [];
        null !== CC.game && DC.push(`Game: ${CC.game}.`);
        const lC = null === CC.health ? "" : `, health ${Math.round(CC.health)}${null===CC.maxHealth?"":` of ${Math.round(CC.maxHealth)}`}`;
        DC.push(`The player (the creator) stands at ${AC(CC.position)}${lC}, ${CC.creative?"in":"not in"} creative mode.`);
        const oC = CC.slots[CC.heldSlot];
        DC.push(oC ? `Holding (slot ${CC.heldSlot}): ${KC(oC)}.` : `Holding nothing (slot ${CC.heldSlot} is empty).`);
        const aC = CC.slots.flatMap(((CC, DC) => CC ? [`slot ${DC}: ${KC(CC)}`] : []));
        DC.push(aC.length > 0 ? `Inventory: ${aC.join(", ")}.` : "Inventory: empty.");
        const LC = DC => Math.hypot(DC.position[0] - CC.position[0], DC.position[1] - CC.position[1], DC.position[2] - CC.position[2]),
          vC = [...CC.nearby].sort(((CC, DC) => LC(CC) - LC(DC)));
        if (0 === vC.length) DC.push("No other players or mobs are near enough to see.");
        else {
          DC.push("Near them, nearest first:");
          for (const CC of vC.slice(0, PC)) {
            const lC = "player" === CC.kind ? `player "${CC.name||"?"}"` : CC.name && CC.name !== CC.kind ? `${CC.kind} "${CC.name}"` : CC.kind,
              oC = Math.round(LC(CC));
            DC.push(`- ${lC} at ${AC(CC.position)}, ${oC} block${1===oC?"":"s"} away`)
          }
          vC.length > PC && DC.push(`- and ${vC.length-PC} more further away`)
        }
        return CC.droppedItems > 0 && DC.push(`${CC.droppedItems} dropped item${1===CC.droppedItems?" is":"s are"} on the ground nearby.`), DC.join("\n")
      }({
        game: null !== (DC = (0, bC.e)().gameNameWithVariation) && void 0 !== DC ? DC : null,
        position: aC,
        health: null !== (lC = vC.d.get("_health")) && void 0 !== lC ? lC : null,
        maxHealth: null !== (oC = vC.d.get("_totalMaxHealth")) && void 0 !== oC ? oC : null,
        creative: !0 === vC.d.get("creative"),
        heldSlot: hC,
        slots: cC,
        nearby: CC.nearby(),
        droppedItems: CC.droppedItems()
      })
    }
  },
  43341: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      attachPlayGameSources: () => go,
      playGameSources: () => Go
    });
    var oC = lC(2215),
      aC = lC(43212),
      PC = lC(5912),
      AC = lC(38313),
      KC = lC(43329),
      LC = lC(41906),
      vC = lC(29),
      bC = lC(5932),
      cC = lC(5928),
      hC = lC(43141),
      kC = lC(43162),
      QC = lC(43348),
      rC = lC(43154);
    (0, rC.m)(bC.kc.Chat, (CC => {
      if (CC.payloadKind !== cC.hc.Msgpack) return;
      const DC = function(CC) {
        if (null === CC || "object" !== typeof CC || !("content" in CC)) return null;
        const {
          chatMsgId: DC,
          worldCodeLineId: lC,
          content: oC,
          chatterEId: aC,
          chatterObjectsToReplay: PC
        } = CC;
        return {
          serverChatMsgId: null !== DC && void 0 !== DC ? DC : void 0,
          worldCodeLineId: null !== lC && void 0 !== lC ? lC : void 0,
          content: oC,
          chatterEId: void 0 === aC || null === aC ? void 0 : String(aC),
          chatterObjectsToReplay: PC
        }
      }((0, hC.d)(CC.payload));
      null !== DC && vC.h.zb("chat", DC, !0)
    })), (0, rC.m)(bC.kc.ChatRemoved, (CC => {
      if (CC.payloadKind === cC.hc.Msgpack) {
        const {
          chatMsgId: DC
        } = (0, hC.d)(CC.payload);
        vC.h.zb("chatRemoved", DC, !0)
      }
    }));
    const yC = {
        chatReceived: (0, LC.i)((function(CC) {
          var DC, lC, oC;
          return {
            id: CC,
            name: null !== (DC = QC.c.getName(CC)) && void 0 !== DC ? DC : null,
            local: (0, kC.d)() === CC,
            profileEffect: null !== (lC = null === (oC = (0, QC.g)(CC)) || void 0 === oC ? void 0 : oC.profileEffect) && void 0 !== lC ? lC : null
          }
        })),
        chatRemoved: LC.l
      },
      iC = {
        sendChatMessage(CC) {
          var DC, lC;
          let {
            IA: oC,
            channelName: aC
          } = CC;
          return null !== (DC = null === (lC = (0, AC.h)()) || void 0 === lC ? void 0 : lC.clientApi.sendChat(oC, aC)) && void 0 !== DC && DC
        }
      };
    var XC = lC(226),
      RC = lC(2238),
      EC = lC(43104),
      xC = lC(41902);
    const nC = [0, 0, 0],
      wC = {
        codeBlockClickable(CC) {
          var DC;
          const lC = (0, AC.h)();
          if (null === lC || void 0 === lC || !lC.isSessionLive) return !1;
          const oC = lC.api;
          if (0 !== (EC.v.playerFlags(oC.apiView, 0) & EC.wd.Crouching)) return !1;
          const aC = oC.queries.directorEntity(oC.localId) >= EC.nb.BYTES ? oC.memoryData(oC.scratch(), EC.nb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === aC) return !1;
          for (let PC = 0; PC < 3; PC++) nC[PC] = EC.nb.feet(aC, 0, PC);
          return nC[1] += EC.nb.eyeHeight(aC, 0), (0, xC.b)(nC, CC, null !== (DC = RC.d.get("blockReach")) && void 0 !== DC ? DC : XC.c.Ei)
        }
      },
      uC = {
        clickCodeBlock(CC) {
          var DC;
          null === (DC = (0, AC.h)()) || void 0 === DC || DC.clickCodeBlock(CC)
        }
      };
    var jC = lC(43115),
      SC = lC(43355),
      BC = lC(1180),
      sC = lC(41138),
      ZC = lC(5907),
      UC = lC(43129),
      TC = lC(43111),
      dC = lC(43137);

    function MC(CC) {
      if (null === CC) return null;
      const DC = [];
      for (const lC of CC) {
        const CC = Object.keys(lC)[0];
        if ("UC" === CC) {
          const {
            str: CC,
            style: oC,
            clickableUrl: aC
          } = lC.UC, PC = Object.keys(CC)[0], AC = CC[PC];
          "string" !== PC && "styledEntityName" !== PC && "styledTranslatedText" !== PC || DC.push({
            str: AC,
            style: oC,
            clickableUrl: aC
          })
        } else DC.push(lC[CC])
      }
      return DC
    }
    const IC = {
      screenPos(CC) {
        var DC, lC;
        return null !== (DC = null === (lC = (0, AC.h)()) || void 0 === lC ? void 0 : lC.renderFrame.projectWorldPosToScreenPos(CC)) && void 0 !== DC ? DC : {
          x: 0,
          y: 0
        }
      }
    };
    let eC = !1;

    function qC() {
      eC || (eC = !0, (0, rC.m)(bC.kc.ProgressBarUpdate, (CC => {
        const DC = (0, dC.f)(CC);
        (0, dC.b)(DC) && vC.h.zb("progressBarUpdate", DC, !0)
      })), (0, rC.m)(UC.t, (CC => {
        const DC = (0, dC.e)(UC.t, CC);
        DC && vC.h.zb("middleScreenBarInitiate", {
          duration: DC.HP,
          WP: DC.WP,
          horizBarRemOffset: DC.mP
        }, !0)
      })), (0, rC.m)(bC.kc.RemoveMiddleScreenBar, (() => {
        vC.h.zb("middleScreenBarRemove")
      })), (0, rC.m)(UC.T, (CC => {
        const DC = (0, dC.e)(UC.T, CC);
        if (DC) {
          var lC;
          const CC = DC.La ? null === (lC = (0, AC.h)()) || void 0 === lC ? void 0 : lC.renderFrame.projectDirectionToScreenPos(DC.La) : void 0;
          vC.h.zb("sendHitmarker", {
            OP: DC.OP,
            screenPos: CC
          }, !0)
        }
      })), (0, rC.m)(UC.Z, (CC => {
        const DC = (0, dC.e)(UC.Z, CC);
        if (DC) {
          const {
            id: CC,
            position: lC,
            style: oC,
            ZD: aC,
            TD: PC
          } = DC;
          vC.h.zb("setDirectionArrow", {
            id: CC,
            position: lC,
            style: oC,
            text: MC(aC),
            TD: PC
          }, !0)
        }
      })), (0, rC.m)(UC.c, (CC => {
        const DC = (0, dC.e)(UC.c, CC);
        DC && vC.h.zb("clearDirectionArrow", {
          id: DC.id
        }, !0)
      })), (0, rC.m)(UC.l, (CC => {
        const DC = (0, dC.e)(UC.l, CC);
        DC && vC.h.zb("flyingMiddleMessage", {
          content: MC(DC.ZC),
          dC: DC.dC,
          MC: DC.MC
        }, !0)
      })), (0, rC.m)(bC.kc.WorldVariation, (CC => {
        const DC = (0, dC.f)(CC);
        if ("string" === typeof DC) {
          const CC = DC === BC.f ? null : {
            message: `Currently loaded as variation: ${DC}`,
            type: "Warning"
          };
          vC.h.zb("showPermanentBottomMessage", CC, !0)
        }
      })), (0, rC.m)(UC.C, (CC => {
        const DC = (0, dC.e)(UC.C, CC);
        DC && function(CC, DC) {
          const {
            type: lC,
            params: oC
          } = (0, sC.e)(DC), aC = {
            ...oC
          };
          for (const PC of sC.d) aC[PC] && (aC[PC] = MC(aC[PC]));
          ZC.e.queueQTE(CC, lC, aC).getResult().then((DC => {
            var lC;
            "boolean" === typeof DC && (null === (lC = (0, AC.h)()) || void 0 === lC || lC.send(TC.b.QteResponse, {
              qteId: CC,
              qteResponse: DC
            }))
          }))
        }(DC.id, DC.Ml)
      })), (0, rC.m)(UC.M, (CC => {
        const DC = (0, dC.e)(UC.M, CC);
        "number" === typeof DC && ZC.e.cancelQTE(DC)
      })), (0, rC.i)((() => {
        ZC.e.reset()
      })), (0, rC.l)((() => {
        ZC.e.reset()
      })), (0, rC.m)(bC.kc.EditItemCraftingRecipes, (CC => {
        const DC = (0, dC.f)(CC);
        (0, dC.b)(DC) && vC.h.zb("craftingRecipesEdited", {
          itemName: DC.craftingRecipeItemName,
          recipesForItem: DC.recipesForItem
        })
      })), (0, rC.m)(UC.J, (CC => {
        const DC = (0, dC.e)(UC.J, CC);
        DC && vC.h.zb("craftingRecipesEdited", {
          itemName: DC.tD,
          recipesForItem: []
        })
      })))
    }
    var tC = lC(22);
    const FC = [{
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

    function JC(CC) {
      return EC.v.playerFlags(CC.api.apiView, 0)
    }
    const OC = {
        freeCamera: (0, kC.b)((CC => () => {
          const DC = CC.isSessionLive && 0 !== (JC(CC) & EC.wd.FreeCamMoves),
            lC = CC.freeCameraAllowed() && null === tC.e.get("scriptedCameraFacing");
          return FC[(lC ? 2 : 0) + (DC ? 1 : 0)]
        }), FC[0], (CC => (0, PC.s)(CC)))
      },
      VC = {
        setFreeCameraMovesFly: CC => {
          var DC;
          null === (DC = (0, AC.h)()) || void 0 === DC || DC.setFreeCameraMovesFly(CC)
        }
      },
      HC = {
        freeCameraPos: () => {
          const CC = (0, AC.h)();
          return null !== CC && void 0 !== CC && CC.isSessionLive && CC.renderFrame.hasView && 0 !== (JC(CC) & EC.wd.FreeCam) ? CC.renderFrame.cameraPosition : null
        }
      };
    var WC = lC(41294);
    let mC = !1,
      fC = !1;

    function GC() {
      const CC = (0, AC.h)();
      if (null === CC || void 0 === CC || !CC.isSessionLive) return void(mC = !1);
      const DC = 0 !== (EC.v.playerFlags(CC.api.apiView, 0) & EC.wd.FreeCam);
      DC !== mC && (mC = DC, (0, WC.c)(DC))
    }
    var gC = lC(382),
      zC = lC(39094),
      YC = lC(2250);
    var NC = lC(40456),
      pC = lC(43364),
      CD = lC(43157);
    const DD = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let lD = "off";

    function oD(CC) {
      var DC;
      return null === CC ? null : {
        label: null !== (DC = (0, pC.c)(CC, "interactionPrompt")) && void 0 !== DC ? DC : null
      }
    }
    const aD = new Map([
      [EC.oc.Open, {
        label: LC.g.open
      }],
      [EC.oc.Close, {
        label: LC.g.close
      }],
      [EC.oc.Milk, {
        label: LC.g.milk
      }],
      [EC.oc.Shear, {
        label: LC.g.shear
      }],
      [EC.oc.Tame, {
        label: LC.g.tame
      }],
      [EC.oc.Feed, {
        label: LC.g.feed
      }],
      [EC.oc.Ride, {
        label: LC.g.ride
      }]
    ]);
    class PD {
      constructor() {
        this.target = DD, this.xK = EC.Xc, this.optionName = null, this.pickaxe = new LC.d
      }
      read(CC) {
        var DC;
        const lC = EC.v.targetBlockId(CC.api.apiView, 0);
        lC !== this.xK && (this.xK = lC, this.optionName = lC === EC.Xc ? null : `${CC.tables.getMetaInfo(lC).rootName}CrosshairText`);
        const oC = null === this.optionName ? null : null !== (DC = CC.tables.getClientOption(this.optionName)) && void 0 !== DC ? DC : null;
        this.pickaxe.update(function(CC, DC) {
          var lC, oC, aC;
          if (0 === (EC.v.playerFlags(CC.api.apiView, 0) & EC.wd.Breaking) || DC === EC.Xc || 0 === DC) return null;
          const {
            tables: PC
          } = CC;
          if (!0 === PC.getClientOption("creative")) return null;
          const AC = PC.nameOfId(DC),
            KC = null === (lC = CC.items.eK()) || void 0 === lC ? void 0 : lC.name,
            LC = null !== (oC = PC.getItemStat(AC, "harvestLevel")) && void 0 !== oC ? oC : 0;
          return (0, gC.Oc)({
            blockHarvestType: PC.getDefaultItemStat(AC, "harvestType"),
            blockHarvestLevel: PC.getDefaultItemStat(AC, "harvestLevel"),
            harvestLevel: LC,
            heldToolType: void 0 === KC ? void 0 : PC.getDefaultItemStat(KC, "harvests"),
            heldToolLevel: void 0 === KC ? void 0 : PC.getDefaultItemStat(KC, "level")
          }) && null !== (aC = zC.w[LC]) && void 0 !== aC ? aC : null
        }(CC, lC)), CC.watchPromptPick(lD);
        const aC = "touch" === lD ? function(CC) {
          var DC;
          const lC = CC.interactLabel;
          return lC === EC.oc.Entity ? oD(CC.promptEntity) : lC === EC.oc.TameWith ? {
            label: (0, LC.q)(CC.tables.nameOfId(CC.interactIcon))
          } : null !== (DC = aD.get(lC)) && void 0 !== DC ? DC : null
        }(CC) : oD(CC.promptEntity);
        return this.target = (0, YC.o)(this.target, {
          interactPrompt: aC,
          blockText: oC,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let AD = null;
    const KD = {
      current: () => {
        var CC, DC;
        return null !== (CC = null === (DC = AD) || void 0 === DC ? void 0 : DC.target) && void 0 !== CC ? CC : DD
      },
      watch: CC => {
        const DC = new PD;
        AD = DC;
        const lC = (0, kC.g)((lC => {
          let oC = DC.read(lC);
          CC(oC);
          const aC = (0, PC.v)((() => {
            const aC = DC.read(lC);
            aC !== oC && (oC = aC, CC(aC))
          }));
          return () => {
            aC(), lC.watchPromptPick("off")
          }
        }));
        return () => {
          lC(), AD === DC && (AD = null)
        }
      }
    };
    let LD = Number.NEGATIVE_INFINITY;
    const vD = {
        health: LC.n,
        aura: LC.h,
        hotbar: CD.b.states.hotbar,
        heldItemAim: CD.b.states.heldItemAim,
        crouching: (0, kC.b)((CC => function(CC) {
          const DC = () => 0 !== (EC.v.playerFlags(CC.apiView, 0) & EC.wd.Crouching);
          return {
            current: DC,
            watch(CC) {
              let lC = DC();
              return (0, PC.s)((() => {
                const oC = DC();
                oC !== lC && (lC = oC, CC(oC))
              }))
            }
          }
        }(CC.api).current), !1, (CC => (0, PC.s)(CC))),
        flight: (0, kC.b)((CC => () => function(CC) {
          const DC = EC.v.playerFlags(CC.apiView, 0);
          return (0, LC.m)(0 !== (DC & EC.wd.CanFly), 0 !== (DC & EC.wd.Flying))
        }(CC.api)), (0, LC.m)(!1, !1), (CC => (0, PC.s)(CC))),
        gliderBoostFuel: (0, kC.b)((CC => () => EC.v.gliderBoostFuel(CC.api.apiView, 0)), 0, (CC => (0, PC.s)(CC))),
        crosshairTarget: KD
      },
      bD = {
        hotbarSlotRequested: CD.b.events.hotbarSlotRequested,
        hotbarScrolled: CD.b.events.hotbarScrolled,
        numberKeyPressed: CD.b.events.numberKeyPressed,
        shotDamageToShow: (0, LC.p)((CC => !0 === (0, pC.c)(CC, "showDamageAmounts")))
      },
      cD = {
        selectHotbarSlot: CD.b.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: CC => {
          lD = CC
        }
      },
      hD = {
        momentumFrac: function() {
          var CC, DC, lC;
          const oC = (0, AC.h)(),
            aC = null === oC || void 0 === oC || null === (CC = oC.items.eK()) || void 0 === CC || null === (DC = CC.attributes) || void 0 === DC || null === (lC = DC.customAttributes) || void 0 === lC ? void 0 : lC.enchantments;
          if (null === oC) return LD = Number.NEGATIVE_INFINITY, 0;
          const PC = performance.now();
          return 0 !== (EC.v.playerFlags(oC.api.apiView, 0) & EC.wd.Breaking) && (LD = PC), null === aC || void 0 === aC || !aC.Momentum || PC - LD >= NC.c ? 0 : Math.max(0, EC.v.momentumFrac(oC.api.apiView, 0))
        }
      };
    var kD = lC(43107);
    const QD = {
      lobbyManage(CC) {
        var DC;
        null === (DC = (0, AC.h)()) || void 0 === DC || DC.send(TC.b.LobbyManage, CC)
      }
    };
    var rD = lC(1370),
      yD = lC(38638),
      iD = lC(10188),
      XD = lC(1885),
      RD = lC(3533),
      ED = lC(5940);
    let xD = !1;

    function nD(CC) {
      xD = CC
    }

    function wD() {
      "inGame" !== tC.e.get("gameState") || (0, XD.s)() || vC.h.zb("ctrlCrouchWithoutFullscreen")
    }
    let uD = !1;
    const jD = {
        OpenEmoteWheel: () => {
          nD(!0), uD = !0, queueMicrotask((() => {
            uD && (uD = !1, vC.h.zb("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          vC.h.zb("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, yD.d)() || vC.h.zb("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, yD.d)() || vC.h.zb("XKeyPressed")
        },
        CtrlCrouch: wD,
        "primary-fire": () => {
          vC.h.zb("mouseState", {
            QK: rD.c.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          vC.h.zb("mouseState", {
            QK: rD.c.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          vC.h.zb("mouseState", {
            QK: rD.c.TouchDownLong,
            isDown: !0
          })
        }
      },
      SD = {
        OpenEmoteWheel: () => {
          nD(!1), uD ? (uD = !1, (0, iD.b)() || vC.h.zb("requestEmoteWheelHoldOpen")) : vC.h.zb("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: wD,
        "primary-fire": () => {
          vC.h.zb("mouseState", {
            QK: rD.c.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          vC.h.zb("mouseState", {
            QK: rD.c.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          vC.h.zb("mouseState", {
            QK: rD.c.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let BD = !1;

    function sD() {
      BD || (BD = !0, (0, ED.h)((CC => {
        if ((0, aC.d)()) return;
        const DC = (0, ED.e)(CC) ? "primary-fire" : CC.action;
        var lC;
        if (CC.down) {
          if (0 === (CC.flags & RD.b.Synthetic)) {
            var oC;
            null === (oC = jD[DC]) || void 0 === oC || oC.call(jD)
          }
        } else null === (lC = SD[DC]) || void 0 === lC || lC.call(SD)
      })))
    }
    var ZD = lC(368),
      UD = lC(125),
      TD = lC(46),
      dD = lC(43234),
      MD = lC(1541),
      ID = lC(3557);
    let eD = !1;
    const qD = {
      sendCodeCollab(CC) {
        var DC;
        null === (DC = (0, AC.h)()) || void 0 === DC || DC.send(TC.b.CodeCollab, (0, TC.k)(CC), (0, ID.g)(CC))
      }
    };
    var tD = lC(41204),
      FD = lC(10118);
    let JD = null,
      OD = !1,
      VD = null;

    function HD() {
      return "inGame" === tC.e.get("gameState") && !(0, yD.d)()
    }
    const WD = {
        OpenInventory: CC => {
          (0, XD.H)(CC, "inventory", (0, kD.l)())
        },
        OpenShop: CC => {
          JD && HD() && (0, XD.G)(CC, ZD.n.SHOP, !JD.shopIsEmpty(RC.d.get("shopInfo")))
        },
        OpenLobbyLeaderboard: CC => {
          var DC, lC;
          HD() && (0, XD.L)(CC, (0, tD.d)({
            lobbyLeaderboardInfo: RC.d.get("lobbyLeaderboardInfo"),
            lobbyManage: RC.d.get("lobbyManage")
          }), null !== (DC = null === (lC = JD) || void 0 === lC ? void 0 : lC.getClientGameLeaderboardKey()) && void 0 !== DC ? DC : null)
        },
        OpenTasksAndLeaderboard: CC => {
          var DC;
          const lC = null === (DC = JD) || void 0 === DC ? void 0 : DC.getClientGameMapKey();
          lC ? (0, XD.O)(CC, !0, lC) : (0, XD.H)(CC, "retentionFeatures", !(!RC.d.get("_tasks") && !RC.d.get("_availableLeaderboards")))
        },
        OpenInviteLink: CC => {
          (0, XD.H)(CC, "inviteLink", UD.featureFlags.canUseInviteLinks)
        },
        OpenCodeEditor: CC => {
          HD() && function(CC) {
            const DC = (0, AC.h)(),
              lC = null !== DC && void 0 !== DC && DC.isSessionLive ? DC.api : null,
              oC = lC ? lC.ZE(lC.localId) : null;
            (0, XD.O)(CC, null !== oC && (0, ID.d)((0, MD.e)()), (() => {
              (0, ID.k)(oC)
            }))
          }(CC)
        },
        HideUi: () => {
          vC.h.zb("showUi", !1)
        }
      },
      mD = {
        HideUi: () => {
          vC.h.zb("showUi", !0)
        }
      };

    function fD() {
      OD || (OD = !0, lC.e(179).then((() => lC(64999))).then((CC => {
        JD = CC
      }), (CC => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", CC)
      })), (0, dD.y)((CC => {
        CC || !(0, dD.k)() || (0, UD.isMobile)() || !TD.i.getItem("disableFullscreen") || (0, XD.p)() || tC.e.set({
          openEverythingMenuName: ZD.n.SETTINGS
        })
      })), (0, ED.h)((CC => {
        let {
          action: DC,
          down: lC,
          press: oC
        } = CC;
        var PC, AC;
        (0, aC.d)() || (lC ? null === (PC = WD[DC]) || void 0 === PC || PC.call(WD, function(CC) {
          var DC;
          if (0 === CC || (null === (DC = VD) || void 0 === DC ? void 0 : DC.press) !== CC) {
            const DC = {
              press: CC,
              event: (0, FD.e)("inputAction")
            };
            VD = DC, queueMicrotask((() => {
              VD === DC && (VD = null)
            }))
          }
          return VD.event
        }(oC)) : null === (AC = mD[DC]) || void 0 === AC || AC.call(mD))
      })))
    }
    var GD = lC(41127),
      gD = lC(41121),
      zD = lC(41115);
    const YD = {
      completeTask(CC) {
        var DC;
        null === (DC = (0, AC.h)()) || void 0 === DC || DC.send(TC.b.CompleteTask, (0, TC.m)(CC))
      },
      setServerCookie(CC) {
        var DC;
        let {
          key: lC,
          value: oC
        } = CC;
        null === (DC = (0, AC.h)()) || void 0 === DC || DC.send(TC.b.GeneralCookieSet, (0, TC.t)({
          OA: lC,
          VA: oC
        }))
      },
      answerUiRequest(CC) {
        var DC;
        let {
          id: lC,
          PL: oC
        } = CC;
        null === (DC = (0, AC.h)()) || void 0 === DC || DC.send(TC.b.UiRequestResp, (0, TC.N)({
          iL: lC,
          XL: oC,
          RL: 5
        }))
      },
      chooseRewardedAd(CC) {
        var DC;
        let {
          id: lC,
          PL: oC
        } = CC;
        null === (DC = (0, AC.h)()) || void 0 === DC || DC.send(TC.b.UiRequestResponded, (0, TC.K)({
          id: lC,
          PL: oC
        }))
      },
      requestLeaderboard(CC) {
        var DC;
        let {
          category: lC,
          timeframe: oC,
          seeTop: aC
        } = CC;
        null === (DC = (0, AC.h)()) || void 0 === DC || DC.send(TC.b.LeaderboardRequest, {
          category: lC,
          timeframe: oC,
          seeTop: aC
        })
      }
    };
    let ND = !1;
    const pD = XC.c.ii / 2,
      Cl = [pD, -pD, -pD, -pD, pD, pD, -pD, pD],
      Dl = [0, 0, 0];

    function ll(CC, DC, lC) {
      for (let oC = 0; oC < CC.length; oC += 2)
        if (CC[oC] === DC && CC[oC + 1] === lC) return !0;
      return !1
    }
    const ol = {
      blocksStandingOn: function() {
        const CC = (0, AC.h)();
        if (null === CC) return [];
        const {
          api: DC,
          chunks: lC,
          tables: oC
        } = CC;
        if (!DC.readPosition(DC.localId, Dl)) return [];
        const [aC, PC, KC] = Dl, LC = Math.ceil(PC) - 1, vC = [], bC = [];
        for (let AC = 0; AC < Cl.length; AC += 2) {
          const CC = aC + Cl[AC],
            DC = KC + Cl[AC + 1];
          if (Number.isInteger(CC) || Number.isInteger(DC)) continue;
          const PC = Math.floor(CC),
            cC = Math.floor(DC);
          if (ll(bC, PC, cC)) continue;
          const hC = lC.xK(PC, LC, cC);
          oC.isSolidBlockId(hC) && (bC.push(PC, cC), vC.push(oC.nameOfId(hC)))
        }
        return vC
      },
      dropAhead: function() {
        const CC = (0, AC.h)();
        return null !== CC && 0 !== (EC.v.playerFlags(CC.api.apiView, 0) & EC.wd.DropAhead)
      }
    };
    var al = lC(39001),
      Pl = lC(41185),
      Al = lC(35948),
      Kl = lC(1607),
      Ll = lC(43171);
    const vl = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      bl = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function cl() {
      const CC = new Set;
      return {
        add: DC => (CC.add(DC), () => {
          CC.delete(DC)
        }),
        fire() {
          for (const DC of CC) DC()
        }
      }
    }
    const hl = Object.freeze([]);

    function kl(CC, DC) {
      let lC, {
        rereads: oC,
        followLocalId: aC
      } = DC;
      const AC = () => (lC = (0, YC.o)(lC, CC()), lC);
      return {
        current: AC,
        watch(CC) {
          const DC = (0, QC.b)((DC => {
            oC(DC) && CC(AC())
          }));
          if (!aC) return DC;
          let lC = (0, kC.d)();
          const KC = (0, PC.v)((() => {
            const DC = (0, kC.d)();
            DC !== lC && (lC = DC, CC(AC()))
          }));
          return () => {
            DC(), KC()
          }
        }
      }
    }
    const Ql = {
        players: kl((function() {
          const CC = QC.c.ids(),
            DC = {};
          for (const PC of CC) {
            var lC, oC, aC;
            DC[PC] = {
              name: null !== (lC = QC.c.getName(PC)) && void 0 !== lC ? lC : null,
              ranks: null !== (oC = QC.c.getSetting(PC, "ranks")) && void 0 !== oC ? oC : hl,
              cosmetics: null !== (aC = (0, QC.g)(PC)) && void 0 !== aC ? aC : null
            }
          }
          return {
            ids: CC,
            byId: DC,
            localId: (0, kC.d)()
          }
        }), {
          rereads: CC => "roster" !== CC.kind || CC.members || CC.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: kl((function() {
          const CC = {};
          for (const aC of QC.c.ids()) {
            var DC, lC, oC;
            CC[aC] = {
              colour: null !== (DC = QC.c.getSetting(aC, "colorInLobbyLeaderboard")) && void 0 !== DC ? DC : null,
              values: null !== (lC = QC.c.getSetting(aC, "lobbyLeaderboardValues")) && void 0 !== lC ? lC : null,
              tags: null !== (oC = QC.c.getSetting(aC, "lobbyLeaderboardTags")) && void 0 !== oC ? oC : null
            }
          }
          return CC
        }), {
          rereads: function(CC) {
            if ("roster" !== CC.kind) return "reset" === CC.kind;
            const {
              members: DC,
              settings: lC
            } = CC;
            return DC || lC.has("colorInLobbyLeaderboard") || lC.has("lobbyLeaderboardValues") || lC.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      rl = {
        cosmeticsUpdated: {
          watch: CC => (0, QC.b)((DC => {
            if ("cosmetics" !== DC.kind) return;
            const lC = (0, kC.d)();
            CC(DC.updates.map((CC => {
              let {
                SD: DC,
                BD: oC,
                sD: aC
              } = CC;
              return {
                local: DC === lC,
                BD: oC,
                sD: aC
              }
            })))
          }))
        }
      };
    var yl = lC(4178),
      il = lC(2004),
      Xl = lC(748),
      Rl = lC(43282);
    let El = !1,
      xl = null;
    const nl = {
      setShopOpen(CC) {
        var DC;
        null === (DC = (0, AC.h)()) || void 0 === DC || DC.send(TC.b.ShopMenuChanged, (0, TC.I)(CC))
      },
      buyShopItem(CC) {
        var DC;
        let {
          categoryKey: lC,
          itemKey: oC,
          userInput: aC
        } = CC;
        null === (DC = (0, AC.h)()) || void 0 === DC || DC.send(TC.b.ItemBought, {
          categoryKey: lC,
          itemKey: oC,
          shopVersion: RC.d.get("_shopVersion"),
          userInput: aC
        })
      }
    };
    let wl = !1;
    var ul = lC(5949);
    const jl = RD.v.LookFrozen | RD.v.ClicksSuppressed;

    function Sl(CC, DC) {
      var lC;
      null !== (lC = (0, AC.h)()) && void 0 !== lC && lC.send(CC, DC) || console.warn(`[bloxd-wasm-client] message ${CC} not sent: no live game or the core's command ring is full`)
    }(0, rC.m)(UC.bb, (CC => {
      const DC = (0, dC.e)(UC.bb, CC);
      void 0 !== DC && vC.h.zb("setDiscordReportKey", DC)
    }));
    const Bl = {
      ignorePlayer(CC) {
        Sl(TC.b.IgnoreUser, (0, TC.u)({
          nK: CC
        }))
      },
      reportPlayer(CC) {
        let {
          playerId: DC,
          chatMsgId: lC,
          contextChatMsgIds: oC,
          policy: aC,
          details: PC
        } = CC;
        Sl(TC.b.UserReport, (0, TC.Y)({
          nL: DC,
          wL: lC,
          policy: aC,
          kA: PC,
          uL: oC
        }))
      },
      reportWorldCodeChat(CC) {
        let {
          chatMsgId: DC,
          policy: lC,
          details: oC
        } = CC;
        Sl(TC.b.UserReport, (0, TC.Y)({
          nL: "",
          wL: DC,
          policy: lC,
          kA: oC,
          uL: []
        }))
      },
      requestDiscordReportKey(CC) {
        Sl(TC.b.ReqDiscordReportKey, (0, TC.D)(CC))
      },
      reportLobbyOrGame(CC) {
        let {
          target: DC,
          policy: lC,
          details: oC
        } = CC;
        "customGame" === DC ? Sl(TC.b.CustomGameReport, (0, TC.p)({
          policy: lC,
          kA: oC
        })) : Sl(TC.b.LobbyReport, (0, TC.w)({
          policy: lC,
          kA: oC
        }))
      },
      updateMyCosmetic(CC) {
        Sl(TC.b.UpdateMyCosmetic, (0, TC.X)(CC))
      },
      holdEmoteWheel(CC) {
        !CC || xD ? (0, ul.h)(jl, CC ? jl : 0) : vC.h.zb("requestEmoteWheelHoldRelease")
      }
    };
    var sl = lC(43373),
      Zl = lC(10709),
      Ul = lC(41920);
    const Tl = [0, 0, 0],
      dl = [0, 0, 0],
      Ml = [0, 0, 0],
      Il = {
        blockAtViewPoint(CC) {
          let {
            x: DC,
            y: lC
          } = CC;
          const oC = (0, AC.h)();
          if (null === oC || void 0 === oC || !oC.renderFrame.hasView) return null;
          const {
            renderFrame: aC,
            clientApi: PC,
            api: KC
          } = oC;
          let LC = 0;
          return (0, Ul.h)(((CC, DC, lC) => (LC = PC.getBlockId(CC, DC, lC), 0 !== LC)), aC.cameraPosition, (0, Ul.i)((CC => EC.v.viewProj(KC.apiView, 0, CC)), DC, lC, Tl), Ul.d, dl, Ml) ? {
            pos: [dl[0], dl[1], dl[2]],
            normal: [Ml[0], Ml[1], Ml[2]],
            name: (0, Zl.h)(LC)
          } : null
        }
      },
      el = {
        setBlockHighlight(CC) {
          var DC;
          null === (DC = (0, AC.h)()) || void 0 === DC || DC.setBlockHighlight(CC)
        }
      };
    var ql = lC(2223),
      tl = lC(38560),
      Fl = lC(43269),
      Jl = lC(43380),
      Ol = lC(2263),
      Vl = lC(284);
    const Hl = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      Wl = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * Hl.fallbackRem,
        asked: new Set
      },
      ml = 2e3,
      fl = 4;
    let Gl = [],
      gl = !1,
      zl = !1,
      Yl = !1;
    const Nl = new Set,
      pl = [];
    let Co = 0,
      Do = null;

    function oo() {
      return gl && (0, tl.e)()
    }

    function ao() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : oC.gameBridge.latest("inventory");
      if (Yl && !zl) {
        for (const lC of CC.player) {
          var DC;
          if (null !== lC) Po(null !== (DC = lC.icon) && void 0 !== DC ? DC : lC.name, Hl)
        }
        for (const CC of [...EC.H, ...Gl]) Po(CC, Wl);
        Ko()
      }
    }

    function Po(CC, DC) {
      DC.asked.has(CC) || Nl.has(CC) || ("model" === oC.gameBridge.lookup("itemIcon", CC).kind ? (DC.asked.add(CC), pl.push({
        name: CC,
        slot: DC
      })) : Nl.add(CC))
    }

    function Ao(CC) {
      Gl = CC, ao()
    }

    function Ko() {
      !Yl || zl || null !== Do || 0 === pl.length || Co >= fl || (Do = (0, Vl.e)((() => {
        Do = null;
        const CC = pl.shift();
        void 0 !== CC && Yl && (Co++, async function(CC, DC) {
          var lC, aC;
          if (await (0, tl.i)(), !Yl) return void DC.asked.delete(CC);
          if (!(0, tl.e)()) return void(zl = !0);
          const PC = window.devicePixelRatio,
            AC = null !== (lC = null === (aC = document.querySelector(DC.icon)) || void 0 === aC ? void 0 : aC.getBoundingClientRect().width) && void 0 !== lC ? lC : 0,
            KC = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            LC = Math.round((AC > 0 ? AC : DC.fallbackRem * KC) * PC);
          try {
            await oC.gameBridge.query("blockIcon", {
              name: CC,
              size: LC,
              lineWidth: (0, Ol.b)(PC)
            }) || DC.asked.delete(CC)
          } catch {
            DC.asked.delete(CC)
          }
        }(CC.name, CC.slot).finally((() => {
          Co--, Ko()
        })), Ko())
      }), {
        timeoutMs: ml
      }))
    }
    var Lo = lC(5546),
      vo = lC(5514),
      bo = lC(43386),
      co = lC(4738),
      ho = lC(4747);
    let ko = null,
      Qo = null;

    function ro(CC) {
      const DC = CC.startsWith(ho.l),
        [lC, oC = lC, aC = lC] = (DC ? CC.slice(ho.l.length) : CC).split(ho.k);
      return {
        top: lC,
        left: oC,
        right: aC,
        half: DC
      }
    }

    function yo(CC) {
      const DC = null === ko ? void 0 : (0, co.c)(CC),
        lC = void 0 === DC ? 0 : ko.codes[DC];
      return 0 === lC ? void 0 : ko.pool[lC - 1]
    }
    var io = lC(4731),
      Xo = lC(5505),
      Ro = lC(5537),
      Eo = lC(38135),
      xo = lC(38142);
    const no = "item:";
    let wo = null,
      uo = null,
      jo = null,
      So = null,
      Bo = !1,
      so = !1;

    function Zo() {
      return so || (so = !0, (0, Ro.l)().then((CC => {
        CC && (0, ql.d)()
      }))), jo ??= Promise.all([(0, io.e)(), (Qo ??= lC.e(1).then((() => lC(65019))).then((CC => {
        let {
          BLOCK_FACE_RUNS: DC,
          BLOCK_FACES: lC,
          MAX_FACE_ITEM_ID: oC
        } = CC;
        ko = {
          codes: (0, ho.z)(DC, oC + 1),
          pool: lC.split(ho.r).map(ro)
        }
      }), (CC => {
        throw Qo = null, CC
      })), Qo), (0, xo.i)(), lC.e(227).then((() => lC(35846)))]).then((CC => {
        let [, , DC, lC] = CC;
        DC.followBundledTextures(), wo = DC, uo = lC, (0, ql.d)()
      }), (CC => {
        jo = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", CC)
      })), jo
    }

    function Uo(CC) {
      var DC, lC;
      return null !== (DC = null === (lC = (0, Eo.j)()) || void 0 === lC ? void 0 : lC.textureUrl(CC)) && void 0 !== DC ? DC : wo.itemSpriteUrl(CC)
    }

    function To(CC) {
      var DC, lC;
      return null !== (DC = null === (lC = (0, Eo.j)()) || void 0 === lC ? void 0 : lC.textureUrl(CC)) && void 0 !== DC ? DC : wo.blockTextureUrl(CC)
    }

    function Mo(CC) {
      var DC;
      return null !== (DC = (0, io.b)(CC)) && void 0 !== DC ? DC : CC
    }

    function Io(CC, DC) {
      var lC, oC, aC;
      return null !== (lC = null !== (oC = null !== (aC = To(CC)) && void 0 !== aC ? aC : null === DC || void 0 === DC ? void 0 : DC.rotated[CC]) && void 0 !== oC ? oC : null === DC || void 0 === DC ? void 0 : DC.animated[CC]) && void 0 !== lC ? lC : wo.notFoundUrl()
    }

    function eo(CC) {
      return void 0 !== (0, co.c)(CC) ? CC : /^[1-9][0-9]*$/.test(CC) ? (0, co.g)(Number(CC)) : void 0
    }

    function qo(CC) {
      var DC;
      if (CC.startsWith(no)) {
        var lC;
        const DC = (0, io.b)(CC.slice(5));
        return null !== (lC = void 0 === DC ? null : Uo(DC)) && void 0 !== lC ? lC : wo.notFoundUrl()
      }
      return null !== (DC = wo.particleUrl(CC)) && void 0 !== DC ? DC : wo.notFoundUrl()
    }

    function to(CC, DC) {
      return "StairsBlock" === CC ? CC : DC ? "SlabBlock" : "CubeBlock"
    }
    const Fo = {
        async blockIcon(CC) {
          var DC;
          let {
            name: oC,
            size: aC,
            lineWidth: PC
          } = CC;
          await Zo();
          const AC = null !== (DC = eo(oC)) && void 0 !== DC ? DC : oC,
            KC = (0, Ro.f)(AC, aC, PC);
          if (null !== KC) return KC;
          const LC = yo(AC),
            vC = (0, co.c)(AC),
            bC = void 0 === vC || null === uo ? void 0 : uo.itemTypeNameOf(vC);
          if (null === wo || void 0 === LC) return "";
          const cC = [LC.top, LC.left, LC.right].some((CC => null === To(CC))),
            hC = cC ? await (So ??= lC.e(239).then((() => lC(36008))).then((CC => (Bo && (Bo = !1, (0, ql.d)()), {
              rotated: CC.rotatedBlockTextures,
              animated: CC.animatedBlockTextures
            })), (CC => (So = null, Bo = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", CC), null))), So) : null;
          if (cC && null === hC) return "";
          const kC = {
              top: Io(LC.top, hC),
              left: Io(LC.left, hC),
              right: Io(LC.right, hC),
              itemType: to(bC, LC.half)
            },
            QC = (0, Eo.i)(),
            rC = 0 === QC ? AC : `${AC}#${QC}`;
          return (await (0, Xo.e)()).drawBlockIconUrl(rC, aC, PC, (() => kC))
        }
      },
      Jo = {
        itemIcon: function(CC) {
          var DC, lC, aC, PC;
          if (null === wo) return Zo(), oC.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(CC);
          if ((0, vo.k)(CC)) return {
            kind: "icon",
            url: null !== (lC = null !== (aC = null === (PC = (0, Eo.j)()) || void 0 === PC ? void 0 : PC.textureUrl(CC)) && void 0 !== aC ? aC : wo.ingameIconUrl(CC)) && void 0 !== lC ? lC : wo.notFoundUrl()
          };
          if (CC.startsWith(vo.e)) return {
            kind: "icon",
            url: qo(CC.slice(vo.e.length))
          };
          if (0 === (0, co.i)()) return (0, bo.b)(), oC.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(CC);
          const AC = null !== (DC = eo(CC)) && void 0 !== DC ? DC : CC,
            KC = (0, co.c)(AC),
            LC = void 0 === KC ? void 0 : uo.itemTypeNameOf(KC);
          if (void 0 !== yo(AC)) return {
            kind: "drawnBlock"
          };
          const vC = function(CC) {
            var DC;
            return null !== (DC = Uo(Mo(CC))) && void 0 !== DC ? DC : wo.notFoundUrl()
          }(AC);
          if ((0, Ro.j)(AC) && ! function(CC) {
              const DC = (0, Eo.j)();
              return null !== DC && (null !== DC.textureUrl(Mo(CC)) || (0, Ro.e)(CC).some((CC => null !== DC.modelUrl(CC))))
            }(AC)) return {
            kind: "model",
            url: vC,
            drawn: (0, Ro.h)(AC)
          };
          if ("Gun" === LC) return {
            kind: "gun",
            url: vC
          };
          if (void 0 !== KC && "GrayscaleArmour" === uo.itemTypeOf(KC) || Object.hasOwn(Lo.c, AC)) {
            var bC;
            const DC = null !== (bC = (0, Lo.f)(CC)) && void 0 !== bC ? bC : (0, Lo.f)(AC);
            if (DC) return {
              kind: "item",
              url: vC,
              tint: DC
            }
          }
          return {
            kind: "item",
            url: vC
          }
        },
        hasIcon: function(CC) {
          return void 0 !== eo(CC) || (0, vo.k)(CC) || CC.startsWith(vo.e)
        },
        isItemName: function(CC) {
          return void 0 !== eo(CC)
        }
      };

    function Oo() {
      (0, oC.installPageSources)({
        commands: {
          ...oC.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: Fl.l,
          prewarmCreativeIcons: Ao
        },
        queries: Fo,
        lookups: {
          ...oC.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...Jo,
          WE: Fl.e,
          drawCallStats: Jl.i,
          iconsDrawAhead: oo
        }
      }), (0, ql.d)(), Zo(), (0, UD.isWebKit)() || (0, tl.i)(), gl || (gl = !0, vC.h.subscribe("gameJoined", (() => {
        var CC;
        Yl = !1, null === (CC = Do) || void 0 === CC || CC(), Do = null;
        for (const {
            name: DC,
            slot: lC
          }
          of pl.splice(0)) lC.asked.delete(DC)
      })), vC.h.subscribe("gamePlayable", (() => {
        Yl = !0, ao()
      })), oC.gameBridge.subscribe("inventory", ao), oC.gameBridge.subscribe("itemIconsVersion", (() => {
        Nl.clear(), ao()
      })))
    }
    var Vo = lC(684),
      Ho = lC(41929);

    function Wo(CC) {
      if (null === CC || void 0 === CC || !CC.isCoreRunning) return null;
      const {
        api: DC,
        chunks: lC,
        items: oC,
        tables: aC
      } = CC;
      return {
        playerFeet() {
          const CC = DC.ZE(DC.localId);
          return null !== CC && void 0 !== CC && CC.every(Number.isFinite) ? CC : null
        },
        chunkBlocks: CC => lC.isLoaded(CC[0], CC[1], CC[2]) ? (CC, DC, oC) => lC.xK(CC, DC, oC) : null,
        blockName: CC => aC.nameOfId(CC),
        inventory: () => ({
          slots: oC.playerItems().map((CC => CC ? {
            name: CC.name,
            amount: CC.amount
          } : null)),
          heldSlot: oC.selectedSlot
        }),
        nearby() {
          const lC = [];
          for (let aC = 0; aC < DC.idStr.length; aC++) {
            var oC;
            const PC = DC.idStr[aC],
              AC = DC.serverIds[aC],
              KC = DC.kinds[aC];
            if (null === PC || DC.isLocal(AC) || KC >>> EC.d !== EC.u.Lifeform) continue;
            const LC = DC.ZE(AC),
              vC = Vo.k[KC & EC.e];
            LC && void 0 !== vC && lC.push({
              kind: "Player" === vC ? "player" : vC,
              name: null !== (oC = CC.clientApi.getEntityName(PC)) && void 0 !== oC ? oC : null,
              position: LC
            })
          }
          return lC
        },
        droppedItems() {
          let CC = 0;
          for (let lC = 0; lC < DC.idStr.length; lC++) null !== DC.idStr[lC] && DC.kinds[lC] >>> EC.d === EC.u.Item && CC++;
          return CC
        }
      }
    }
    const mo = {
        worldCodeAiChunk: CC => Promise.resolve((0, Ho.e)(Wo((0, AC.h)()), CC)),
        worldCodeAiGameState: () => Promise.resolve((0, Ho.i)(Wo((0, AC.h)())))
      },
      fo = function(CC) {
        const DC = cl(),
          oC = cl(),
          aC = new Set,
          PC = new Set,
          AC = () => {
            var DC, lC;
            return null !== (DC = null === (lC = CC.runtime()) || void 0 === lC ? void 0 : lC.currentViewer) && void 0 !== DC ? DC : null
          };
        let KC = null,
          LC = null;
        const bC = (CC, DC) => ({
            current: CC,
            watch(lC) {
              let oC = CC();
              return DC.add((() => {
                const DC = CC();
                DC !== oC && (oC = DC, lC(DC))
              }))
            }
          }),
          hC = CC => ({
            watch: DC => (CC.add(DC), () => {
              CC.delete(DC)
            })
          }),
          kC = CC => {
            const DC = AC(),
              lC = null === DC || void 0 === DC ? void 0 : DC.view;
            DC && lC && DC.seek(Math.max(0, Math.min(lC.totalTicks - 1, lC.jc + CC * cC.Gd)))
          },
          QC = {
            replay: bC((() => {
              var CC;
              const DC = AC(),
                lC = null !== (CC = null === DC || void 0 === DC ? void 0 : DC.view) && void 0 !== CC ? CC : null;
              return null === DC || null === lC || lC.state === cC.od.None ? (KC = null, null) : (KC = (0, YC.o)(KC, {
                id: DC.id,
                jc: lC.jc,
                totalTicks: lC.totalTicks,
                Yy: cC.Gd,
                playing: lC.state === cC.od.Playing,
                speed: lC.speed,
                cameraMode: lC.cameraMode,
                freecam: "freecam" === lC.cameraMode
              }), KC)
            }), DC),
            replayEdits: bC((() => {
              var CC;
              const DC = AC(),
                lC = null !== (CC = null === DC || void 0 === DC ? void 0 : DC.view) && void 0 !== CC ? CC : null;
              return null === DC || null === lC || lC.state === cC.od.None ? (LC = null, null) : (LC = (0, YC.o)(LC, {
                cameraKeyframes: [...DC.keyframes],
                playbackMark: lC.mark,
                fileName: DC.fileName,
                unsavedChanges: DC.unsavedChanges,
                suggestSaveAs: DC.suggestSaveAs
              }), LC)
            }), DC),
            replayRecorder: bC((() => {
              var DC, lC;
              return null !== (DC = null === (lC = CC.runtime()) || void 0 === lC ? void 0 : lC.recorder.current) && void 0 !== DC ? DC : Ll.c.states.replayRecorder.current()
            }), oC),
            replayVideoExporting: {
              current: Pl.b,
              watch: CC => (0, vC.j)("replayViewer|videoExportChanged", (() => {
                CC((0, Pl.b)())
              }))
            }
          },
          rC = {
            replayUiActionRequested: hC(PC),
            replayViewerRequested: hC(aC)
          },
          yC = CC => {
            for (const DC of aC) DC(CC)
          },
          iC = () => {
            var oC;
            !0 === (null === (oC = AC()) || void 0 === oC ? void 0 : oC.isOpen) && Promise.all([lC.e(114), lC.e(80)]).then((() => lC(65008))).then((lC => {
              let {
                startWasmReplayVideoExport: oC
              } = lC;
              return oC({
                viewer: AC,
                canvas: () => {
                  var DC, lC;
                  return null !== (DC = null === (lC = CC.canvas) || void 0 === lC ? void 0 : lC.call(CC)) && void 0 !== DC ? DC : null
                },
                watchViewer: DC.add,
                requestViewer: yC
              })
            }), (CC => {
              console.error("Couldn't load the video export", CC), Kl.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((CC => {
              console.error("The video export failed", CC)
            }))
          },
          XC = {
            replayAction(CC) {
              if ((0, Pl.b)()) return;
              const DC = AC();
              switch (CC) {
                case "replaySkipBack":
                  kC(-1);
                  break;
                case "replaySkipForward":
                  kC(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== DC && void 0 !== DC && DC.view && DC.setSpeed((0, al.j)(DC.view.speed, "replaySpeedUp" === CC ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === DC || void 0 === DC || DC.addKeyframe()
              }
            },
            setReplayPlaying(CC) {
              var DC, lC;
              (0, Pl.b)() || (CC ? null === (DC = AC()) || void 0 === DC || DC.play() : null === (lC = AC()) || void 0 === lC || lC.pause())
            },
            seekReplay(CC) {
              var DC;
              let {
                jc: lC,
                ignorePlaybackMark: oC
              } = CC;
              null === (DC = AC()) || void 0 === DC || DC.seek(lC, null !== oC && void 0 !== oC && oC)
            },
            setReplayCameraMode(CC) {
              var DC;
              null === (DC = AC()) || void 0 === DC || DC.setCameraMode(CC)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(CC) {
              var DC;
              null === (DC = AC()) || void 0 === DC || DC.setKeyframe(CC)
            },
            moveReplayCameraKeyframe(CC) {
              var DC;
              let {
                from: lC,
                to: oC
              } = CC;
              null === (DC = AC()) || void 0 === DC || DC.moveKeyframe(lC, oC)
            },
            deleteReplayCameraKeyframes(CC) {
              var DC;
              let {
                start: lC,
                end: oC
              } = CC;
              null === (DC = AC()) || void 0 === DC || DC.deleteKeyframes(lC, oC)
            },
            setReplayPlaybackMark(CC) {
              var DC;
              null === (DC = AC()) || void 0 === DC || DC.setMark(CC)
            },
            cropReplay(CC) {
              var DC, lC;
              let {
                start: oC,
                end: aC
              } = CC;
              return !(0, Pl.b)() && (null !== (DC = null === (lC = AC()) || void 0 === lC ? void 0 : lC.crop(oC, aC)) && void 0 !== DC && DC)
            },
            holdReplayForShaderPackFailure(CC) {
              const DC = AC();
              DC && (DC.holdForShaderPackFailure(), function(CC) {
                lC.e(133).then((() => lC(41335))).then((DC => {
                  let {
                    shaderPackPage: lC
                  } = DC;
                  lC.block(CC)
                })).catch((CC => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", CC)
                }))
              }(CC))
            },
            exportReplayVideo() {
              iC()
            },
            toggleRecording() {
              var DC;
              null === (DC = CC.runtime()) || void 0 === DC || DC.recorder.toggleRecording()
            },
            saveClip() {
              var DC;
              null === (DC = CC.runtime()) || void 0 === DC || DC.recorder.saveClip()
            },
            setRecorderPrefs(DC) {
              var lC;
              let {
                clipping: oC,
                clipSeconds: aC
              } = DC;
              null === (lC = CC.runtime()) || void 0 === lC || lC.recorder.setPrefs(oC, aC)
            },
            setReplayViewerOpen(DC) {
              var lC;
              (0, yD.g)(DC) && (null === (lC = CC.runtime()) || void 0 === lC || lC.recorder.viewerShown(DC))
            },
            recordFlyingMiddleText(DC) {
              var lC;
              let {
                content: oC,
                dC: aC,
                angle: PC,
                MC: AC
              } = DC;
              null === (lC = CC.runtime()) || void 0 === lC || lC.recorder.recordFlyingText(JSON.stringify(oC), aC, PC, AC)
            },
            dragReplayCamera(DC) {
              var lC;
              let {
                dx: oC,
                dy: aC
              } = DC;
              null === (lC = CC.freecam()) || void 0 === lC || lC.drag(oC, aC)
            },
            moveReplayFreecam(DC) {
              var lC;
              null === (lC = CC.freecam()) || void 0 === lC || lC.move(DC)
            },
            holdReplayFreecamVertical(DC) {
              var lC;
              let {
                action: oC,
                eK: aC
              } = DC;
              null === (lC = CC.freecam()) || void 0 === lC || lC.holdVertical(oC, aC)
            }
          },
          RC = CC => {
            var DC;
            const lC = AC(),
              oC = null !== (DC = null === lC || void 0 === lC ? void 0 : lC.view) && void 0 !== DC ? DC : null;
            vl.has(CC) ? (CC => {
              for (const DC of PC) DC(CC)
            })(CC) : bl.has(CC) ? XC.replayAction(CC) : "replayPlayPause" === CC ? lC && oC && oC.state !== cC.od.None && XC.setReplayPlaying(oC.state !== cC.od.Playing) : "replayChangeCameraMode" === CC ? null === lC || void 0 === lC || lC.cycleCameraMode() : "replayExit" === CC ? !0 === (null === lC || void 0 === lC ? void 0 : lC.inPlayback) && (0, MD.k)((0, Al.d)()) : "replayExportVideo" === CC && iC()
          };
        let EC = !1;
        return {
          states: QC,
          events: rC,
          commands: XC,
          lookups: {
            replayCamera() {
              var DC, lC, oC;
              return !0 !== (null === (DC = AC()) || void 0 === DC ? void 0 : DC.isOpen) ? null : null !== (lC = null === (oC = CC.cameraView) || void 0 === oC ? void 0 : oC.call(CC)) && void 0 !== lC ? lC : null
            },
            leaveGameReloadsPage() {
              var CC;
              return !0 === (null === (CC = AC()) || void 0 === CC ? void 0 : CC.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var CC;
              const lC = !0 === (null === (CC = AC()) || void 0 === CC ? void 0 : CC.inPlayback);
              lC !== EC && (EC = lC, vC.h.zb("connectedGameChanged")), DC.fire()
            },
            recorderChanged: oC.fire,
            keyDown: CC => {
              var DC;
              switch (CC) {
                case "recordGame":
                  return void XC.toggleRecording();
                case "recordClip":
                  return void((0, yD.d)() || XC.saveClip())
              }(0, Pl.b)() || ("replayViewerOpen" !== CC ? CC.startsWith("replay") && ((0, yD.d)() || !0 === (null === (DC = AC()) || void 0 === DC ? void 0 : DC.inPlayback)) && RC(CC) : yC("toggle"))
            }
          }
        }
      }({
        runtime: aC.l,
        cameraView: () => {
          var CC;
          const DC = null === (CC = (0, AC.h)()) || void 0 === CC ? void 0 : CC.renderFrame;
          if (!DC) return null;
          const [lC, oC, aC] = DC.cameraPosition, [PC, KC, LC] = DC.cameraDirection;
          return {
            position: [lC, oC, aC],
            direction: [PC, KC, LC]
          }
        },
        canvas: () => {
          var CC, DC, lC;
          return null !== (CC = null === (DC = (lC = (0, PC.F)()).canvas) || void 0 === DC ? void 0 : DC.call(lC)) && void 0 !== CC ? CC : null
        },
        freecam: aC.h
      }),
      Go = {
        states: {
          ...vD,
          ...kD.h,
          ...fo.states,
          ...Ql,
          ...OC
        },
        events: {
          ...bD,
          ...yC,
          ...kD.d,
          ...SC.b,
          ...sl.e,
          ...fo.events,
          ...rl,
          ...jC.j
        },
        commands: {
          ...uC,
          ...cD,
          ...iC,
          ...kD.c,
          ...YD,
          ...Bl,
          ...jC.g,
          ...qD,
          ...fo.commands,
          ...nl,
          ...VC,
          ...el,
          ...QD
        },
        queries: {
          ...kD.f,
          ...mo
        },
        lookups: {
          ...hD,
          ...IC,
          ...sl.h,
          ...fo.lookups,
          ...wC,
          ...ol,
          ...Il,
          ...HC
        }
      };

    function go() {
      (0, KC.f)(rC.n), (0, aC.o)(fo.feed), (0, SC.d)(), ND || (ND = !0, (0, rC.m)(UC.h, (CC => {
        const DC = (0, dC.e)(UC.h, CC);
        "string" === typeof DC && Promise.resolve().then((() => lC(5173))).then((CC => {
          let {
            onCosmeticPackGranted: lC
          } = CC;
          lC(DC)
        }))
      })), (0, rC.m)(UC.W, (CC => {
        const DC = (0, dC.e)(UC.W, CC);
        "number" === typeof DC && vC.h.zb("serverUpdating", Date.now() + DC, !0)
      })), (0, rC.m)(UC.B, (CC => {
        const DC = (0, dC.e)(UC.B, CC);
        if ((0, dC.b)(DC)) {
          const {
            dD: CC,
            MD: lC
          } = DC;
          (0, gD.e)({
            dD: "string" === typeof CC ? CC : null,
            MD: "string" === typeof lC ? lC : null
          })
        }
      })), (0, rC.m)(bC.kc.NewUiRequest, (CC => {
        const DC = (0, dC.f)(CC);
        (0, dC.b)(DC) && "number" === typeof DC.id && (0, dC.b)(DC.clientParameters) && (0, zD.f)(DC.id, DC.clientParameters)
      })), (0, rC.m)(UC.P, (CC => {
        const DC = (0, dC.e)(UC.P, CC);
        "number" === typeof DC && (0, zD.g)(DC)
      })), (0, rC.l)(zD.d), (0, rC.m)(bC.kc.UiRequestPopup, (CC => {
        const DC = (0, dC.f)(CC);
        if ((0, dC.b)(DC) && "number" === typeof DC.id && ("string" === typeof DC.text || (0, dC.b)(DC.text) && "string" === typeof DC.text.translationKey)) {
          const CC = DC.id;
          (0, zD.k)(CC, DC.text, !0 === DC.destructive, (DC => {
            YD.answerUiRequest({
              id: CC,
              PL: DC
            })
          }))
        }
      })), (0, rC.m)(bC.kc.TopRightHelper, (CC => {
        const DC = (0, dC.f)(CC);
        void 0 !== DC && vC.h.zb("TopRightHelper", DC, !0)
      })), (0, rC.m)(bC.kc.TaskProgress, (CC => {
        const DC = (0, dC.f)(CC);
        (0, dC.b)(DC) && "string" === typeof DC.taskId && "number" === typeof DC.progress && (0, GD.b)({
          taskId: DC.taskId,
          progress: DC.progress
        })
      }))), wl || (wl = !0, (0, rC.m)(UC.p, (CC => {
        const DC = (0, dC.e)(UC.p, CC);
        (0, dC.b)(DC) && vC.h.zb("showShopFromServer", {
          toggle: DC.NP,
          pP: DC.pP
        }, !0)
      })), (0, rC.m)(bC.kc.OverShopInfo, (CC => {
        const DC = (0, dC.f)(CC);
        (0, dC.b)(DC) && vC.h.zb("overShopInfo", DC.info, !0)
      })), (0, rC.m)(bC.kc.ShowShopTutorial, (() => {
        vC.h.zb("showShopTutorial", null, !0)
      }))), El || (El = !0, (0, rC.i)((() => {
        var CC;
        (0, yl.resetLeaveEvents)(), null === (CC = xl) || void 0 === CC || CC(), xl = (0, rC.e)() ? (0, Xl.onVisitSessionGameServerConnected)(rC.e) : null, (0, rC.e)() || vC.h.jR()
      })), (0, rC.m)(bC.kc.SetCookie, (CC => {
        const DC = (0, dC.f)(CC),
          lC = (0, MD.e)().gameNameWithVariation;
        (0, dC.b)(DC) && "string" === typeof DC.key && null !== lC && (0, il.setCookie)(lC, DC.key, DC.value)
      })), (0, rC.m)(bC.kc.LeaveValues, (CC => {
        const DC = (0, dC.f)(CC);
        if ((0, dC.b)(DC) && "string" === typeof DC.leaveEventType) {
          const {
            leaveEventType: CC,
            category: lC,
            subCategory: oC,
            value: aC
          } = DC;
          (0, yl.updateLeaveValue)({
            leaveEventType: CC,
            category: lC,
            subCategory: oC,
            value: aC
          })
        }
      })), (0, rC.m)(bC.kc.CustomAnalyticsEvent, (CC => {
        const DC = (0, dC.f)(CC);
        if ((0, dC.b)(DC) && "string" === typeof DC.cat1) {
          const {
            cat1: CC,
            cat2: lC,
            cat3: oC,
            value: aC
          } = DC;
          (0, yl.logCustomAnalyticsEvent)({
            cat1: CC,
            cat2: lC,
            cat3: oC,
            value: aC
          })
        }
      })), (0, rC.m)(bC.kc.ProgressionEvent, (CC => {
        const DC = (0, dC.f)(CC);
        if ((0, dC.b)(DC)) {
          const {
            type: CC,
            location1: lC,
            location2: oC,
            location3: aC,
            score: PC
          } = DC;
          (0, yl.logProgressionEvent)({
            type: CC,
            location1: lC,
            location2: oC,
            location3: aC,
            score: PC
          })
        }
      })), (0, rC.m)(bC.kc.ResourceEvent, (CC => {
        const DC = (0, dC.f)(CC);
        if ((0, dC.b)(DC)) {
          const {
            type: CC,
            resourceType: lC,
            amount: oC,
            category: aC,
            itemName: PC
          } = DC;
          (0, yl.logResourceEvent)({
            type: CC,
            resourceType: lC,
            amount: oC,
            category: aC,
            itemName: PC
          })
        }
      })), (0, rC.m)(bC.kc.LeaderboardResponse, (CC => {
        const DC = (0, dC.f)(CC);
        if ((0, dC.b)(DC)) {
          const {
            category: CC,
            timeframe: lC,
            data: oC
          } = DC;
          vC.h.zb("leaderboardResponse", {
            category: CC,
            timeframe: lC,
            data: oC
          })
        }
      })), (0, rC.m)(UC.u, (CC => {
        const DC = (0, dC.e)(UC.u, CC);
        "string" === typeof DC && (0, Rl.b)(CC.conn, DC)
      })), (0, rC.m)(UC.y, (CC => {
        const DC = (0, dC.e)(UC.y, CC);
        "string" === typeof DC && console.error(`[logErrorToConsole]: ${DC}`)
      }))), qC(), (0, sl.c)(), eD || (eD = !0, (0, rC.m)(UC.e, (CC => {
        const DC = (0, dC.e)(UC.e, CC);
        void 0 !== DC && (0, ID.l)(DC)
      }))), fD(), sD(), fC || (fC = !0, (0, PC.s)(GC)), oC.gameBridge.attach(Go), Oo()
    }
  },
  38142: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => AC,
      i: () => KC
    });
    var oC = lC(38148);
    let aC = null,
      PC = null;

    function AC() {
      return aC ??= lC.e(75).then((() => lC(43540))).catch((CC => {
        throw aC = null, CC
      })), aC
    }

    function KC() {
      return PC ??= Promise.all([AC(), (0, oC.e)()]).then((CC => {
        let [DC] = CC;
        return DC
      }), (CC => {
        throw PC = null, CC
      })), PC
    }
  },
  38175: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC
    });
    const oC = {
      wait: function(CC) {
        return new Promise((DC => {
          setTimeout(DC, CC)
        }))
      },
      stallMs: 2e4
    };
    class aC {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oC;
        this.url = CC, this.options = DC, this.timing = lC, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = CC
      }
      ready() {
        if (null === this.fetched) {
          const CC = new AbortController;
          this.fetchAbort = CC, this.fetched = this.fetchWithRetries(CC.signal).then((DC => (this.fetchAbort === CC && (this.fetchAbort = null), DC)))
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
      async fetchWithRetries(CC) {
        for (let DC = 0;; DC++) {
          const lC = new URL(this.url);
          if (DC > 0 && lC.searchParams.set("cache-bust", `${Date.now()}-${DC}`), await this.fetchWhole(lC, CC)) return this.scriptUrl = lC, !0;
          if (DC >= 3 || CC.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** DC), CC.aborted) return !1
        }
      }
      async fetchWhole(CC, DC) {
        const lC = new AbortController;
        let oC;
        const aC = () => {
            clearTimeout(oC), oC = setTimeout((() => {
              lC.abort()
            }), this.timing.stallMs)
          },
          PC = () => {
            lC.abort()
          };
        DC.addEventListener("abort", PC, {
          once: !0
        }), aC();
        try {
          var AC;
          const DC = await fetch(CC, {
            signal: lC.signal
          });
          if (!DC.ok) return !1;
          const oC = null === (AC = DC.body) || void 0 === AC ? void 0 : AC.getReader();
          if (!oC) return !1;
          for (;;) {
            const {
              done: CC
            } = await oC.read();
            if (CC) return !0;
            aC()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(oC), DC.removeEventListener("abort", PC)
        }
      }
    }
  },
  39121: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC
    });
    const oC = {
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
  41138: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC,
      e: () => aC
    });
    const oC = ["description", "label"];

    function aC(CC) {
      const DC = CC.type;
      return {
        type: DC,
        params: CC[DC]
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);