export const id = 55;
export const ids = [55];
export const modules = {
  41368: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => xJ,
      h: () => nJ,
      j: () => sJ
    });
    const eJ = 6e3;

    function sJ(JJ, ZJ) {
      return [Math.floor(JJ[0] / ZJ) * ZJ, Math.floor(JJ[1] / ZJ) * ZJ, Math.floor(JJ[2] / ZJ) * ZJ]
    }

    function nJ(JJ) {
      const ZJ = (null !== JJ && void 0 !== JJ ? JJ : "").match(/-?\d+(?:\.\d+)?/g);
      return ZJ && ZJ.length >= 3 ? [Number(ZJ[0]), Number(ZJ[1]), Number(ZJ[2])] : null
    }

    function WJ(JJ, ZJ) {
      return JJ === ZJ ? String(JJ) : `${JJ}-${ZJ}`
    }

    function PJ(JJ, ZJ, cJ, eJ) {
      const sJ = [];
      let nJ = new Map;
      for (let WJ = JJ[2]; WJ < JJ[2] + ZJ; WJ++) {
        const PJ = new Map;
        let xJ = JJ[0];
        for (; xJ < JJ[0] + ZJ;) {
          const sJ = eJ(xJ, cJ, WJ);
          let FJ = xJ;
          for (; FJ + 1 < JJ[0] + ZJ && eJ(FJ + 1, cJ, WJ) === sJ;) FJ++;
          if (null !== sJ) {
            const JJ = `${xJ} ${FJ} ${sJ}`,
              ZJ = nJ.get(JJ);
            ZJ ? (ZJ.z1 = WJ, nJ.delete(JJ), PJ.set(JJ, ZJ)) : PJ.set(JJ, {
              x0: xJ,
              x1: FJ,
              z0: WJ,
              z1: WJ,
              name: sJ
            })
          }
          xJ = FJ + 1
        }
        sJ.push(...nJ.values()), nJ = PJ
      }
      return sJ.push(...nJ.values()), sJ.sort(((JJ, ZJ) => JJ.z0 - ZJ.z0 || JJ.x0 - ZJ.x0)).map((JJ => `x${WJ(JJ.x0,JJ.x1)} z${WJ(JJ.z0,JJ.z1)} ${JJ.name}`))
    }

    function xJ(JJ, ZJ, cJ, sJ) {
      let nJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : eJ;
      const xJ = [JJ[0] + ZJ - 1, JJ[1] + ZJ - 1, JJ[2] + ZJ - 1],
        FJ = null !== sJ && sJ.every(((ZJ, cJ) => Math.floor(ZJ) >= JJ[cJ] && Math.floor(ZJ) <= xJ[cJ])),
        iJ = [`The chunk from ${JJ.join(" ")} to ${xJ.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== sJ && iJ.push(`The player's feet are at ${sJ.map(Math.floor).join(" ")}, ${FJ?"in this chunk":"outside this chunk"}.`);
      const hJ = [];
      for (let eJ = JJ[1]; eJ <= xJ[1]; eJ++) {
        const sJ = PJ(JJ, ZJ, eJ, cJ).join("; "),
          nJ = hJ[hJ.length - 1];
        (null === nJ || void 0 === nJ ? void 0 : nJ.boxes) === sJ ? nJ.to = eJ : hJ.push({
          from: eJ,
          to: eJ,
          boxes: sJ
        })
      }
      const SJ = hJ.filter((JJ => "" !== JJ.boxes));
      0 === SJ.length && iJ.push("It is all air.");
      let RJ = iJ.join("\n").length;
      for (const eJ of SJ) {
        const JJ = `y${WJ(eJ.from,eJ.to)}: ${eJ.boxes}`;
        if (RJ += JJ.length + 1, RJ > nJ) {
          iJ.push(`Cut short: the layers from y${eJ.from} up aren't shown, as there are too many blocks.`);
          break
        }
        iJ.push(JJ)
      }
      return iJ.join("\n")
    }
  },
  10092: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ
    });
    var eJ = cJ(16);

    function sJ() {
      return !eJ.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  38434: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => WJ,
      g: () => nJ,
      k: () => sJ
    });
    const eJ = [.25, .5, 1, 2, 4, 8, 16];

    function sJ(JJ, ZJ) {
      const cJ = eJ;
      let sJ = cJ.indexOf(JJ);
      return -1 === sJ && (sJ = cJ.findIndex((ZJ => ZJ >= JJ)), -1 === sJ && (sJ = cJ.length - 1)), "up" === ZJ ? cJ[Math.min(sJ + 1, cJ.length - 1)] : cJ[Math.max(sJ - 1, 0)]
    }

    function nJ(JJ) {
      return JJ <= eJ[0]
    }

    function WJ(JJ) {
      return JJ >= eJ[eJ.length - 1]
    }
  },
  38062: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ,
      g: () => nJ
    });
    let eJ = !1;

    function sJ() {
      return eJ
    }

    function nJ(JJ) {
      return eJ !== JJ && (eJ = JJ, !0)
    }
  },
  40592: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ
    });
    var eJ = cJ(18),
      sJ = cJ(2113);

    function nJ(JJ) {
      let {
        taskId: ZJ,
        progress: cJ
      } = JJ;
      const eJ = sJ.b.get("_tasks");
      null !== eJ && void 0 !== eJ && eJ[ZJ] && sJ.b.apply({
        _tasks: {
          ...eJ,
          [ZJ]: {
            ...eJ[ZJ],
            progress: cJ
          }
        }
      })
    }
    eJ.j.subscribe("clientTaskProgress", (JJ => {
      nJ(JJ)
    }))
  },
  41335: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => RJ,
      f: () => tJ,
      h: () => FJ,
      j: () => hJ,
      n: () => SJ,
      r: () => xJ,
      s: () => WJ,
      v: () => iJ,
      w: () => gJ
    });
    var eJ = cJ(2113),
      sJ = cJ(18),
      nJ = cJ(2129);
    const WJ = (0, nJ.j)((function() {
        var JJ, ZJ, cJ, sJ;
        return {
          health: null !== (JJ = eJ.b.get("_health")) && void 0 !== JJ ? JJ : null,
          maxHealth: null !== (ZJ = eJ.b.get("_totalMaxHealth")) && void 0 !== ZJ ? ZJ : null,
          shield: null !== (cJ = eJ.b.get("_shield")) && void 0 !== cJ ? cJ : null,
          maxShield: null !== (sJ = eJ.b.get("maxShield")) && void 0 !== sJ ? sJ : null
        }
      }), [], (0, nJ.i)("_health", "_totalMaxHealth", "_shield", "maxShield")),
      PJ = [{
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

    function xJ(JJ, ZJ) {
      return PJ[(JJ ? 2 : 0) + (ZJ ? 1 : 0)]
    }
    const FJ = (0, nJ.j)((function() {
      var JJ;
      return null !== (JJ = eJ.b.get("_aura")) && void 0 !== JJ ? JJ : null
    }), [], (0, nJ.i)("_aura"));

    function iJ(JJ) {
      return {
        watch: ZJ => (0, sJ.k)("shotPlayer", (cJ => {
          let {
            playerId: eJ,
            damage: sJ,
            wasCrit: nJ,
            distance: WJ
          } = cJ;
          JJ(eJ) && ZJ({
            damage: sJ,
            wasCrit: nJ,
            distance: WJ
          })
        }))
      }
    }

    function hJ(JJ) {
      return (0, nJ.c)("chat", (ZJ => {
        let {
          serverChatMsgId: cJ,
          worldCodeLineId: eJ,
          content: sJ,
          chatterEId: nJ,
          chatterObjectsToReplay: WJ
        } = ZJ;
        return {
          serverChatMsgId: null !== cJ && void 0 !== cJ ? cJ : null,
          worldCodeLineId: null !== eJ && void 0 !== eJ ? eJ : null,
          content: sJ,
          author: nJ ? JJ(nJ) : null,
          hiddenFromReplay: !0 === WJ
        }
      }))
    }
    const SJ = (0, nJ.c)("chatRemoved");
    class RJ {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const cJ = this.shown;
        return JJ !== this.needed && (this.needed = JJ, this.neededSince = ZJ, null === JJ && (this.shown = null)), this.shown !== this.needed && ZJ - this.neededSince > 200 && (this.shown = this.needed), this.shown !== cJ
      }
    }

    function CJ(JJ) {
      return [{
        translationKey: `touchKeys:${JJ}`
      }]
    }
    const tJ = {
      open: CJ("open"),
      close: CJ("close"),
      milk: CJ("milk"),
      shear: CJ("shear"),
      tame: CJ("tame"),
      feed: CJ("feed"),
      ride: CJ("ride")
    };

    function gJ(JJ) {
      return [{
        translationKey: "touchKeys:tameWith"
      }, " ", {
        icon: JJ
      }]
    }
  },
  37775: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => PJ,
      i: () => WJ
    });
    var eJ = cJ(4593);
    let sJ = null,
      nJ = null;

    function WJ() {
      return nJ ??= cJ.e(242).then((() => cJ(37633))).then((JJ => {
        let {
          ITEM_SPRITES: ZJ,
          ITEM_SPRITES_WITHOUT_FILE: cJ,
          ITEM_FILES_WITHOUT_SPRITE: nJ
        } = JJ;
        sJ = function(JJ, ZJ, cJ) {
          const sJ = new Set,
            nJ = (0, eJ.r)(ZJ);
          let WJ = 0;
          for (const [eJ, PJ] of JJ.entries()) eJ === nJ[WJ] ? WJ++ : sJ.add(PJ);
          if ("" !== cJ)
            for (const PJ of cJ.split(eJ.n)) sJ.add(PJ);
          return sJ
        }(ZJ.split(eJ.n), cJ, nJ)
      }), (JJ => {
        throw nJ = null, JJ
      })), nJ
    }

    function PJ(JJ) {
      var ZJ, cJ;
      return null !== (ZJ = null === (cJ = sJ) || void 0 === cJ ? void 0 : cJ.has(JJ)) && void 0 !== ZJ && ZJ
    }
  },
  41356: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ,
      g: () => nJ,
      i: () => sJ
    });
    const eJ = 128;

    function sJ(JJ, ZJ, cJ, eJ) {
      const sJ = 2 * ZJ - 1,
        nJ = 1 - 2 * cJ,
        WJ = JJ(0) - sJ * JJ(3),
        PJ = JJ(4) - sJ * JJ(7),
        xJ = JJ(8) - sJ * JJ(11),
        FJ = JJ(1) - nJ * JJ(3),
        iJ = JJ(5) - nJ * JJ(7),
        hJ = JJ(9) - nJ * JJ(11);
      eJ[0] = PJ * hJ - xJ * iJ, eJ[1] = xJ * FJ - WJ * hJ, eJ[2] = WJ * iJ - PJ * FJ;
      const SJ = eJ[0] * JJ(3) + eJ[1] * JJ(7) + eJ[2] * JJ(11) < 0 ? -1 : 1,
        RJ = Math.hypot(eJ[0], eJ[1], eJ[2]) * SJ;
      return eJ[0] /= RJ, eJ[1] /= RJ, eJ[2] /= RJ, eJ
    }

    function nJ(JJ, ZJ, cJ, eJ, sJ, nJ) {
      const WJ = [Math.floor(ZJ[0]), Math.floor(ZJ[1]), Math.floor(ZJ[2])],
        PJ = [0, 0, 0],
        xJ = [1 / 0, 1 / 0, 1 / 0],
        FJ = [1 / 0, 1 / 0, 1 / 0];
      for (let SJ = 0; SJ < 3; SJ++) PJ[SJ] = Math.sign(cJ[SJ]), 0 !== PJ[SJ] && (FJ[SJ] = Math.abs(1 / cJ[SJ]), xJ[SJ] = (WJ[SJ] + (PJ[SJ] > 0 ? 1 : 0) - ZJ[SJ]) / cJ[SJ]);
      let iJ = 0,
        hJ = Math.abs(cJ[0]) > Math.abs(cJ[1]) ? 0 : 1;
      for (Math.abs(cJ[2]) > Math.abs(cJ[hJ]) && (hJ = 2); iJ <= eJ;) {
        if (JJ(WJ[0], WJ[1], WJ[2])) return sJ[0] = WJ[0], sJ[1] = WJ[1], sJ[2] = WJ[2], nJ[0] = 0, nJ[1] = 0, nJ[2] = 0, nJ[hJ] = -PJ[hJ], !0;
        hJ = xJ[0] < xJ[1] ? 0 : 1, xJ[2] < xJ[hJ] && (hJ = 2), iJ = xJ[hJ], WJ[hJ] += PJ[hJ], xJ[hJ] += FJ[hJ]
      }
      return !1
    }
  },
  37968: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => aJ,
      c: () => vJ,
      g: () => wJ,
      h: () => jJ,
      i: () => LJ
    });
    var eJ = cJ(289),
      sJ = cJ(80);
    const nJ = new(cJ(37972).d)(new URL(cJ.p + cJ.u(3), cJ.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var WJ = cJ(1777),
      PJ = cJ(2318);
    const xJ = 1e4,
      FJ = 3e4;
    let iJ = null,
      hJ = null,
      SJ = null,
      RJ = !1,
      CJ = 0;
    const tJ = new Map;
    let gJ = null;
    const pJ = new Map,
      qJ = new Map;

    function jJ(JJ) {
      const ZJ = new Promise(((ZJ, cJ) => {
        const eJ = new Image;
        eJ.crossOrigin = "anonymous", eJ.fetchPriority = "high", eJ.onload = () => {
          ZJ(eJ)
        }, eJ.onerror = () => {
          cJ(new Error(`A block icon's texture did not load: ${JJ.slice(0,100)}`))
        }, eJ.src = JJ
      }));
      return (0, PJ.e)(ZJ)
    }

    function IJ(JJ) {
      var ZJ, cJ;
      RJ || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${JJ}`), RJ = !0, null === (ZJ = iJ) || void 0 === ZJ || ZJ.terminate(), iJ = null, hJ = null, pJ.clear(), qJ.clear();
      for (const eJ of tJ.values()) eJ(null);
      tJ.clear(), null === (cJ = gJ) || void 0 === cJ || cJ()
    }

    function wJ() {
      return null !== hJ
    }

    function LJ() {
      return SJ ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === eJ.e.ios_icon_worker_v1 && (0, sJ.isWebKit)()) return;
        try {
          iJ = await async function() {
            return await nJ.ready(), nJ.start()
          }()
        } catch (PJ) {
          return void IJ(`did not start (${String(PJ)})`)
        }
        let JJ = () => {};
        const ZJ = new Promise((ZJ => {
          JJ = ZJ
        }));
        iJ.onmessage = ZJ => {
          let {
            data: cJ
          } = ZJ;
          if ("started" === cJ.type) hJ = iJ, JJ();
          else if ("failed" === cJ.type) IJ(`failed a draw (${cJ.message})`);
          else {
            var eJ, sJ;
            null === (eJ = tJ.get(cJ.id)) || void 0 === eJ || eJ(cJ.url), tJ.delete(cJ.id), null === (sJ = gJ) || void 0 === sJ || sJ()
          }
        }, iJ.onerror = ZJ => {
          ZJ.preventDefault(), IJ(`stopped (${ZJ.message||"its script did not load or run"})`), JJ()
        };
        const cJ = `did not start in ${FJ/1e3} s`;
        await (0, WJ.f)(ZJ, FJ, cJ).catch((() => {
          IJ(cJ)
        }))
      }(), SJ
    }

    function AJ() {
      if (null !== gJ || 0 === tJ.size) return;
      const JJ = new Promise((JJ => {
          gJ = JJ
        })),
        ZJ = `did not answer in ${xJ/1e3} s`;
      (0, WJ.f)(JJ, xJ, ZJ).then((() => {
        gJ = null, AJ()
      }), (() => {
        gJ = null, IJ(ZJ)
      }))
    }

    function bJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      JJ.postMessage(ZJ, cJ)
    }

    function EJ(JJ, ZJ, cJ, eJ) {
      let sJ = ZJ.get(cJ);
      return void 0 === sJ && (sJ = eJ().then((async ZJ => {
        let {
          image: cJ,
          request: eJ
        } = ZJ;
        try {
          const ZJ = await createImageBitmap(cJ);
          bJ(JJ, eJ(ZJ), [ZJ])
        } catch (sJ) {
          IJ(`could not take an image (${String(sJ)})`)
        }
      })), sJ.catch((() => {
        ZJ.get(cJ) === sJ && ZJ.delete(cJ)
      })), ZJ.set(cJ, sJ)), sJ
    }
    async function HJ(JJ, ZJ) {
      LJ();
      const cJ = hJ;
      if (null === cJ) return null;
      if (await JJ(cJ), hJ !== cJ) return null;
      const eJ = ++CJ;
      return new Promise((JJ => {
        tJ.set(eJ, JJ), bJ(cJ, ZJ(eJ)), AJ()
      }))
    }

    function aJ(JJ, ZJ, cJ) {
      return HJ((ZJ => Promise.all([JJ.top, JJ.left, JJ.right].map((JJ => function(JJ, ZJ) {
        return EJ(JJ, pJ, ZJ, (async () => ({
          image: await jJ(ZJ),
          request: JJ => ({
            type: "texture",
            url: ZJ,
            bitmap: JJ
          })
        })))
      }(ZJ, JJ))))), (eJ => ({
        type: "draw",
        id: eJ,
        ...JJ,
        size: ZJ,
        outlineWidth: cJ
      })))
    }

    function vJ(JJ, ZJ, cJ, eJ) {
      return HJ((cJ => function(JJ, ZJ, cJ) {
        return EJ(JJ, qJ, ZJ, (async () => {
          const {
            texture: JJ,
            ...eJ
          } = await cJ();
          return {
            image: await jJ(JJ),
            request: JJ => ({
              type: "model",
              name: ZJ,
              bitmap: JJ,
              geometry: eJ
            })
          }
        }))
      }(cJ, JJ, ZJ)), (ZJ => ({
        type: "drawModel",
        id: ZJ,
        name: JJ,
        size: cJ,
        outlineWidth: eJ
      })))
    }
  },
  41332: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ
    });
    var eJ = cJ(2040);

    function sJ(JJ, ZJ, cJ) {
      return (0, eJ.m)(JJ, ZJ) < cJ
    }
  },
  10026: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => sJ
    });
    var eJ = cJ(1287);

    function sJ(JJ, ZJ) {
      var cJ, sJ;
      try {
        const cJ = (0, eJ.e)();
        if ("function" === typeof cJ) {
          const eJ = new cJ(JJ, ZJ);
          if (eJ.type === JJ) return eJ
        }
      } catch {}
      const nJ = document.createEvent("Event");
      return nJ.initEvent(JJ, null !== (cJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.bubbles) && void 0 !== cJ && cJ, null !== (sJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.cancelable) && void 0 !== sJ && sJ), nJ
    }
  },
  40586: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => iJ
    });
    var eJ = cJ(1247),
      sJ = cJ(1389),
      nJ = cJ(16),
      WJ = cJ(1377),
      PJ = cJ(1385),
      xJ = cJ(1610),
      FJ = cJ(38026);

    function iJ(JJ) {
      let {
        jn: ZJ,
        wn: cJ
      } = JJ;
      const iJ = null !== ZJ && void 0 !== ZJ ? ZJ : (0, PJ.b)().gameNameWithVariation;
      (0, eJ.F)(iJ) && ((0, FJ.p)(), (0, WJ.eb)((() => {
        console.log("Received matchmaking order from game server to game", ZJ), (0, nJ.m)("inGameReplay"), (0, xJ.navigatePreserveSearch)((0, sJ.c)(iJ, null !== cJ && void 0 !== cJ ? cJ : void 0))
      }), "video_start"))
    }
  },
  40802: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ
    });
    var eJ = cJ(18),
      sJ = cJ(2149);

    function nJ(JJ) {
      var ZJ, cJ;
      const nJ = (0, sJ.p)(null !== (ZJ = null === (cJ = sJ.u.toggleFreeCam) || void 0 === cJ ? void 0 : cJ[0]) && void 0 !== ZJ ? ZJ : null);
      eJ.j.ph("showBottomMessage", {
        message: `Free Camera ${JJ?"Enabled":"Disabled"}${nJ?` - Press ${nJ} to toggle`:""}`,
        timeoutLength: 2e3,
        type: "Warning"
      })
    }
  },
  40580: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => iJ,
      g: () => xJ,
      i: () => FJ,
      k: () => hJ
    });
    var eJ = cJ(2085),
      sJ = cJ(18),
      nJ = cJ(1427),
      WJ = cJ(1294);
    const PJ = new Map;

    function xJ(JJ, ZJ) {
      sJ.j.ph("newUiRequest", {
        id: JJ,
        clientParameters: ZJ
      }, !0)
    }

    function FJ(JJ) {
      sJ.j.ph("removeUiRequest", JJ, !0);
      const ZJ = PJ.get(JJ);
      ZJ && (ZJ.tearDownNotification(), PJ.delete(JJ))
    }

    function iJ() {
      sJ.j.ph("clearUiRequests");
      for (const JJ of PJ.values()) JJ.tearDownNotification();
      PJ.clear()
    }

    function hJ(JJ, ZJ, cJ, sJ) {
      const xJ = "string" === typeof ZJ ? {
          translationKey: ZJ
        } : ZJ,
        FJ = nJ.NotificationProvider.showPromptPopup({
          title: xJ.translationKey,
          textOpts: {
            title: (0, WJ.h)(xJ.params, eJ.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: cJ,
          unlockPointerKey: "uiRequestPopup"
        });
      PJ.set(JJ, FJ), FJ.getResult().then((ZJ => {
        PJ.delete(JJ), "notificationTornDown" !== ZJ && sJ(ZJ)
      }))
    }
  },
  41363: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => hJ,
      e: () => SJ
    });
    var eJ = cJ(186),
      sJ = cJ(41368);
    const nJ = 20;

    function WJ(JJ) {
      return JJ.map(Math.floor).join(" ")
    }

    function PJ(JJ) {
      return null === JJ.amount || 1 === JJ.amount ? JJ.name : `${JJ.amount} ${JJ.name}`
    }
    var xJ = cJ(41375),
      FJ = cJ(2113),
      iJ = cJ(1385);

    function hJ(JJ, ZJ) {
      if (!JJ) return xJ.e;
      const cJ = JJ.playerFeet();
      if (!cJ) return "The player isn't in the world yet, so no blocks can be seen.";
      const nJ = eJ.h.kh,
        WJ = (0, sJ.j)(null !== ZJ && void 0 !== ZJ ? ZJ : cJ, nJ),
        PJ = JJ.chunkBlocks(WJ);
      return PJ ? (0, sJ.d)(WJ, nJ, ((ZJ, cJ, eJ) => {
        const sJ = PJ(ZJ, cJ, eJ);
        return 0 === sJ ? null : JJ.blockName(sJ).split("|")[0]
      }), cJ) : `The chunk from ${WJ.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${cJ.map(Math.floor).join(" ")}.`
    }

    function SJ(JJ) {
      var ZJ, cJ, eJ;
      if (!JJ) return xJ.h;
      const sJ = JJ.playerFeet();
      if (!sJ) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: hJ,
        heldSlot: SJ
      } = JJ.inventory();
      return function(JJ) {
        const ZJ = [];
        null !== JJ.game && ZJ.push(`Game: ${JJ.game}.`);
        const cJ = null === JJ.health ? "" : `, health ${Math.round(JJ.health)}${null===JJ.maxHealth?"":` of ${Math.round(JJ.maxHealth)}`}`;
        ZJ.push(`The player (the creator) stands at ${WJ(JJ.position)}${cJ}, ${JJ.creative?"in":"not in"} creative mode.`);
        const eJ = JJ.slots[JJ.heldSlot];
        ZJ.push(eJ ? `Holding (slot ${JJ.heldSlot}): ${PJ(eJ)}.` : `Holding nothing (slot ${JJ.heldSlot} is empty).`);
        const sJ = JJ.slots.flatMap(((JJ, ZJ) => JJ ? [`slot ${ZJ}: ${PJ(JJ)}`] : []));
        ZJ.push(sJ.length > 0 ? `Inventory: ${sJ.join(", ")}.` : "Inventory: empty.");
        const xJ = ZJ => Math.hypot(ZJ.position[0] - JJ.position[0], ZJ.position[1] - JJ.position[1], ZJ.position[2] - JJ.position[2]),
          FJ = [...JJ.nearby].sort(((JJ, ZJ) => xJ(JJ) - xJ(ZJ)));
        if (0 === FJ.length) ZJ.push("No other players or mobs are near enough to see.");
        else {
          ZJ.push("Near them, nearest first:");
          for (const JJ of FJ.slice(0, nJ)) {
            const cJ = "player" === JJ.kind ? `player "${JJ.name||"?"}"` : JJ.name && JJ.name !== JJ.kind ? `${JJ.kind} "${JJ.name}"` : JJ.kind,
              eJ = Math.round(xJ(JJ));
            ZJ.push(`- ${cJ} at ${WJ(JJ.position)}, ${eJ} block${1===eJ?"":"s"} away`)
          }
          FJ.length > nJ && ZJ.push(`- and ${FJ.length-nJ} more further away`)
        }
        return JJ.droppedItems > 0 && ZJ.push(`${JJ.droppedItems} dropped item${1===JJ.droppedItems?" is":"s are"} on the ground nearby.`), ZJ.join("\n")
      }({
        game: null !== (ZJ = (0, iJ.b)().gameNameWithVariation) && void 0 !== ZJ ? ZJ : null,
        position: sJ,
        health: null !== (cJ = FJ.b.get("_health")) && void 0 !== cJ ? cJ : null,
        maxHealth: null !== (eJ = FJ.b.get("_totalMaxHealth")) && void 0 !== eJ ? eJ : null,
        creative: !0 === FJ.b.get("creative"),
        heldSlot: SJ,
        slots: hJ,
        nearby: JJ.nearby(),
        droppedItems: JJ.droppedItems()
      })
    }
  },
  42981: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      attachPlayGameSources: () => Be,
      playGameSources: () => De
    });
    var eJ = cJ(2085),
      sJ = cJ(42847),
      nJ = cJ(5671),
      WJ = cJ(42576),
      PJ = cJ(42960),
      xJ = cJ(41335),
      FJ = cJ(18),
      iJ = cJ(5685),
      hJ = cJ(5680),
      SJ = cJ(42606),
      RJ = cJ(42629),
      CJ = cJ(42989),
      tJ = cJ(42617);
    (0, tJ.l)(iJ.yc.Chat, (JJ => {
      if (JJ.payloadKind !== hJ.mc.Msgpack) return;
      const ZJ = function(JJ) {
        if (null === JJ || "object" !== typeof JJ || !("content" in JJ)) return null;
        const {
          chatMsgId: ZJ,
          worldCodeLineId: cJ,
          content: eJ,
          chatterEId: sJ,
          chatterObjectsToReplay: nJ
        } = JJ;
        return {
          serverChatMsgId: null !== ZJ && void 0 !== ZJ ? ZJ : void 0,
          worldCodeLineId: null !== cJ && void 0 !== cJ ? cJ : void 0,
          content: eJ,
          chatterEId: void 0 === sJ || null === sJ ? void 0 : String(sJ),
          chatterObjectsToReplay: nJ
        }
      }((0, SJ.e)(JJ.payload));
      null !== ZJ && FJ.j.ph("chat", ZJ, !0)
    })), (0, tJ.l)(iJ.yc.ChatRemoved, (JJ => {
      if (JJ.payloadKind === hJ.mc.Msgpack) {
        const {
          chatMsgId: ZJ
        } = (0, SJ.e)(JJ.payload);
        FJ.j.ph("chatRemoved", ZJ, !0)
      }
    }));
    const gJ = {
        chatReceived: (0, xJ.j)((function(JJ) {
          var ZJ, cJ, eJ;
          return {
            id: JJ,
            name: null !== (ZJ = CJ.f.getName(JJ)) && void 0 !== ZJ ? ZJ : null,
            local: (0, RJ.h)() === JJ,
            profileEffect: null !== (cJ = null === (eJ = (0, CJ.g)(JJ)) || void 0 === eJ ? void 0 : eJ.profileEffect) && void 0 !== cJ ? cJ : null
          }
        })),
        chatRemoved: xJ.n
      },
      pJ = {
        sendChatMessage(JJ) {
          var ZJ, cJ;
          let {
            HW: eJ,
            channelName: sJ
          } = JJ;
          return null !== (ZJ = null === (cJ = (0, WJ.f)()) || void 0 === cJ ? void 0 : cJ.clientApi.sendChat(eJ, sJ)) && void 0 !== ZJ && ZJ
        }
      };
    var qJ = cJ(186),
      jJ = cJ(2113),
      IJ = cJ(42561),
      wJ = cJ(41332);
    const LJ = [0, 0, 0],
      AJ = {
        codeBlockClickable(JJ) {
          var ZJ;
          const cJ = (0, WJ.f)();
          if (null === cJ || void 0 === cJ || !cJ.isSessionLive) return !1;
          const eJ = cJ.api;
          if (0 !== (IJ.z.playerFlags(eJ.apiView, 0) & IJ.Vd.Crouching)) return !1;
          const sJ = eJ.queries.directorEntity(eJ.localId) >= IJ.Fb.BYTES ? eJ.memoryData(eJ.scratch(), IJ.Fb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === sJ) return !1;
          for (let nJ = 0; nJ < 3; nJ++) LJ[nJ] = IJ.Fb.feet(sJ, 0, nJ);
          return LJ[1] += IJ.Fb.eyeHeight(sJ, 0), (0, wJ.e)(LJ, JJ, null !== (ZJ = jJ.b.get("blockReach")) && void 0 !== ZJ ? ZJ : qJ.h.Lp)
        }
      },
      bJ = {
        clickCodeBlock(JJ) {
          var ZJ;
          null === (ZJ = (0, WJ.f)()) || void 0 === ZJ || ZJ.clickCodeBlock(JJ)
        }
      };
    var EJ = cJ(42585),
      HJ = cJ(42993),
      aJ = cJ(1084),
      vJ = cJ(40606),
      zJ = cJ(5664),
      QJ = cJ(42596),
      VJ = cJ(42579),
      GJ = cJ(42598);

    function kJ(JJ) {
      if (null === JJ) return null;
      const ZJ = [];
      for (const cJ of JJ) {
        const JJ = Object.keys(cJ)[0];
        if ("NZ" === JJ) {
          const {
            str: JJ,
            style: eJ,
            clickableUrl: sJ
          } = cJ.NZ, nJ = Object.keys(JJ)[0], WJ = JJ[nJ];
          "string" !== nJ && "styledEntityName" !== nJ && "styledTranslatedText" !== nJ || ZJ.push({
            str: WJ,
            style: eJ,
            clickableUrl: sJ
          })
        } else ZJ.push(cJ[JJ])
      }
      return ZJ
    }
    const dJ = {
      screenPos(JJ) {
        var ZJ, cJ;
        return null !== (ZJ = null === (cJ = (0, WJ.f)()) || void 0 === cJ ? void 0 : cJ.renderFrame.projectWorldPosToScreenPos(JJ)) && void 0 !== ZJ ? ZJ : {
          x: 0,
          y: 0
        }
      }
    };
    let MJ = !1;

    function YJ() {
      MJ || (MJ = !0, (0, tJ.l)(iJ.yc.ProgressBarUpdate, (JJ => {
        const ZJ = (0, GJ.i)(JJ);
        (0, GJ.c)(ZJ) && FJ.j.ph("progressBarUpdate", ZJ, !0)
      })), (0, tJ.l)(QJ.A, (JJ => {
        const ZJ = (0, GJ.g)(QJ.A, JJ);
        ZJ && FJ.j.ph("middleScreenBarInitiate", {
          duration: ZJ.En,
          Hn: ZJ.Hn,
          horizBarRemOffset: ZJ.vn
        }, !0)
      })), (0, tJ.l)(iJ.yc.RemoveMiddleScreenBar, (() => {
        FJ.j.ph("middleScreenBarRemove")
      })), (0, tJ.l)(QJ.eb, (JJ => {
        const ZJ = (0, GJ.g)(QJ.eb, JJ);
        if (ZJ) {
          var cJ;
          const JJ = ZJ.zZ ? null === (cJ = (0, WJ.f)()) || void 0 === cJ ? void 0 : cJ.renderFrame.projectDirectionToScreenPos(ZJ.zZ) : void 0;
          FJ.j.ph("sendHitmarker", {
            vZ: ZJ.vZ,
            screenPos: JJ
          }, !0)
        }
      })), (0, tJ.l)(QJ.kb, (JJ => {
        const ZJ = (0, GJ.g)(QJ.kb, JJ);
        if (ZJ) {
          const {
            id: JJ,
            position: cJ,
            style: eJ,
            lZ: sJ,
            BZ: nJ
          } = ZJ;
          FJ.j.ph("setDirectionArrow", {
            id: JJ,
            position: cJ,
            style: eJ,
            text: kJ(sJ),
            BZ: nJ
          }, !0)
        }
      })), (0, tJ.l)(QJ.g, (JJ => {
        const ZJ = (0, GJ.g)(QJ.g, JJ);
        ZJ && FJ.j.ph("clearDirectionArrow", {
          id: ZJ.id
        }, !0)
      })), (0, tJ.l)(QJ.r, (JJ => {
        const ZJ = (0, GJ.g)(QJ.r, JJ);
        ZJ && FJ.j.ph("flyingMiddleMessage", {
          content: kJ(ZJ.PW),
          xW: ZJ.xW,
          FW: ZJ.FW
        }, !0)
      })), (0, tJ.l)(iJ.yc.WorldVariation, (JJ => {
        const ZJ = (0, GJ.i)(JJ);
        if ("string" === typeof ZJ) {
          const JJ = ZJ === aJ.g ? null : {
            message: `Currently loaded as variation: ${ZJ}`,
            type: "Warning"
          };
          FJ.j.ph("showPermanentBottomMessage", JJ, !0)
        }
      })), (0, tJ.l)(QJ.L, (JJ => {
        const ZJ = (0, GJ.g)(QJ.L, JJ);
        ZJ && function(JJ, ZJ) {
          const {
            type: cJ,
            params: eJ
          } = (0, vJ.h)(ZJ), sJ = {
            ...eJ
          };
          for (const nJ of vJ.e) sJ[nJ] && (sJ[nJ] = kJ(sJ[nJ]));
          zJ.b.queueQTE(JJ, cJ, sJ).getResult().then((ZJ => {
            var cJ;
            "boolean" === typeof ZJ && (null === (cJ = (0, WJ.f)()) || void 0 === cJ || cJ.send(VJ.b.QteResponse, {
              qteId: JJ,
              qteResponse: ZJ
            }))
          }))
        }(ZJ.id, ZJ.zn)
      })), (0, tJ.l)(QJ.X, (JJ => {
        const ZJ = (0, GJ.g)(QJ.X, JJ);
        "number" === typeof ZJ && zJ.b.cancelQTE(ZJ)
      })), (0, tJ.f)((() => {
        zJ.b.reset()
      })), (0, tJ.j)((() => {
        zJ.b.reset()
      })), (0, tJ.l)(iJ.yc.EditItemCraftingRecipes, (JJ => {
        const ZJ = (0, GJ.i)(JJ);
        (0, GJ.c)(ZJ) && FJ.j.ph("craftingRecipesEdited", {
          itemName: ZJ.craftingRecipeItemName,
          recipesForItem: ZJ.recipesForItem
        })
      })), (0, tJ.l)(QJ.U, (JJ => {
        const ZJ = (0, GJ.g)(QJ.U, JJ);
        ZJ && FJ.j.ph("craftingRecipesEdited", {
          itemName: ZJ.ZZ,
          recipesForItem: []
        })
      })))
    }
    var uJ = cJ(16);
    const OJ = [{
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

    function KJ(JJ) {
      return IJ.z.playerFlags(JJ.api.apiView, 0)
    }
    const lJ = {
        freeCamera: (0, RJ.e)((JJ => () => {
          const ZJ = JJ.isSessionLive && 0 !== (KJ(JJ) & IJ.Vd.FreeCamMoves),
            cJ = JJ.freeCameraAllowed() && null === uJ.d.get("scriptedCameraFacing");
          return OJ[(cJ ? 2 : 0) + (ZJ ? 1 : 0)]
        }), OJ[0], (JJ => (0, nJ.u)(JJ)))
      },
      NJ = {
        setFreeCameraMovesFly: JJ => {
          var ZJ;
          null === (ZJ = (0, WJ.f)()) || void 0 === ZJ || ZJ.setFreeCameraMovesFly(JJ)
        }
      },
      yJ = {
        freeCameraPos: () => {
          const JJ = (0, WJ.f)();
          return null !== JJ && void 0 !== JJ && JJ.isSessionLive && JJ.renderFrame.hasView && 0 !== (KJ(JJ) & IJ.Vd.FreeCam) ? JJ.renderFrame.cameraPosition : null
        }
      };
    var DJ = cJ(40802);
    let BJ = !1,
      rJ = !1;

    function mJ() {
      const JJ = (0, WJ.f)();
      if (null === JJ || void 0 === JJ || !JJ.isSessionLive) return void(BJ = !1);
      const ZJ = 0 !== (IJ.z.playerFlags(JJ.api.apiView, 0) & IJ.Vd.FreeCam);
      ZJ !== BJ && (BJ = ZJ, (0, DJ.d)(ZJ))
    }
    var fJ = cJ(378),
      XJ = cJ(38521),
      UJ = cJ(2129);
    var TJ = cJ(42996),
      oJ = cJ(42626);
    const JZ = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let ZZ = "off";

    function cZ(JJ) {
      var ZJ;
      return null === JJ ? null : {
        label: null !== (ZJ = (0, TJ.e)(JJ, "interactionPrompt")) && void 0 !== ZJ ? ZJ : null
      }
    }
    const eZ = new Map([
      [IJ.Kc.Open, {
        label: xJ.f.open
      }],
      [IJ.Kc.Close, {
        label: xJ.f.close
      }],
      [IJ.Kc.Milk, {
        label: xJ.f.milk
      }],
      [IJ.Kc.Shear, {
        label: xJ.f.shear
      }],
      [IJ.Kc.Tame, {
        label: xJ.f.tame
      }],
      [IJ.Kc.Feed, {
        label: xJ.f.feed
      }],
      [IJ.Kc.Ride, {
        label: xJ.f.ride
      }]
    ]);
    class sZ {
      constructor() {
        this.target = JZ, this.IP = IJ.xd, this.optionName = null, this.pickaxe = new xJ.e
      }
      read(JJ) {
        var ZJ;
        const cJ = IJ.z.targetBlockId(JJ.api.apiView, 0);
        cJ !== this.IP && (this.IP = cJ, this.optionName = cJ === IJ.xd ? null : `${JJ.tables.getMetaInfo(cJ).rootName}CrosshairText`);
        const eJ = null === this.optionName ? null : null !== (ZJ = JJ.tables.getClientOption(this.optionName)) && void 0 !== ZJ ? ZJ : null;
        this.pickaxe.update(function(JJ, ZJ) {
          var cJ, eJ, sJ;
          if (0 === (IJ.z.playerFlags(JJ.api.apiView, 0) & IJ.Vd.Breaking) || ZJ === IJ.xd || 0 === ZJ) return null;
          const {
            tables: nJ
          } = JJ;
          if (!0 === nJ.getClientOption("creative")) return null;
          const WJ = nJ.nameOfId(ZJ),
            PJ = null === (cJ = JJ.items.xx()) || void 0 === cJ ? void 0 : cJ.name,
            xJ = null !== (eJ = nJ.getItemStat(WJ, "harvestLevel")) && void 0 !== eJ ? eJ : 0;
          return (0, fJ.Oc)({
            blockHarvestType: nJ.getDefaultItemStat(WJ, "harvestType"),
            blockHarvestLevel: nJ.getDefaultItemStat(WJ, "harvestLevel"),
            harvestLevel: xJ,
            heldToolType: void 0 === PJ ? void 0 : nJ.getDefaultItemStat(PJ, "harvests"),
            heldToolLevel: void 0 === PJ ? void 0 : nJ.getDefaultItemStat(PJ, "level")
          }) && null !== (sJ = XJ.l[xJ]) && void 0 !== sJ ? sJ : null
        }(JJ, cJ)), JJ.watchPromptPick(ZZ);
        const sJ = "touch" === ZZ ? function(JJ) {
          var ZJ;
          const cJ = JJ.interactLabel;
          return cJ === IJ.Kc.Entity ? cZ(JJ.promptEntity) : cJ === IJ.Kc.TameWith ? {
            label: (0, xJ.w)(JJ.tables.nameOfId(JJ.interactIcon))
          } : null !== (ZJ = eZ.get(cJ)) && void 0 !== ZJ ? ZJ : null
        }(JJ) : cZ(JJ.promptEntity);
        return this.target = (0, UJ.n)(this.target, {
          interactPrompt: sJ,
          blockText: eJ,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let nZ = null;
    const WZ = {
      current: () => {
        var JJ, ZJ;
        return null !== (JJ = null === (ZJ = nZ) || void 0 === ZJ ? void 0 : ZJ.target) && void 0 !== JJ ? JJ : JZ
      },
      watch: JJ => {
        const ZJ = new sZ;
        nZ = ZJ;
        const cJ = (0, RJ.i)((cJ => {
          let eJ = ZJ.read(cJ);
          JJ(eJ);
          const sJ = (0, nJ.y)((() => {
            const sJ = ZJ.read(cJ);
            sJ !== eJ && (eJ = sJ, JJ(sJ))
          }));
          return () => {
            sJ(), cJ.watchPromptPick("off")
          }
        }));
        return () => {
          cJ(), nZ === ZJ && (nZ = null)
        }
      }
    };
    let PZ = 0,
      xZ = 0;
    const FZ = {
        health: xJ.s,
        aura: xJ.h,
        hotbar: oJ.e.states.hotbar,
        heldItemAim: oJ.e.states.heldItemAim,
        crouching: (0, RJ.e)((JJ => function(JJ) {
          const ZJ = () => 0 !== (IJ.z.playerFlags(JJ.apiView, 0) & IJ.Vd.Crouching);
          return {
            current: ZJ,
            watch(JJ) {
              let cJ = ZJ();
              return (0, nJ.u)((() => {
                const eJ = ZJ();
                eJ !== cJ && (cJ = eJ, JJ(eJ))
              }))
            }
          }
        }(JJ.api).current), !1, (JJ => (0, nJ.u)(JJ))),
        flight: (0, RJ.e)((JJ => () => function(JJ) {
          const ZJ = IJ.z.playerFlags(JJ.apiView, 0);
          return (0, xJ.r)(0 !== (ZJ & IJ.Vd.CanFly), 0 !== (ZJ & IJ.Vd.Flying))
        }(JJ.api)), (0, xJ.r)(!1, !1), (JJ => (0, nJ.u)(JJ))),
        gliderBoostFuel: (0, RJ.e)((JJ => () => IJ.z.gliderBoostFuel(JJ.api.apiView, 0)), 0, (JJ => (0, nJ.u)(JJ))),
        crosshairTarget: WZ
      },
      iZ = {
        hotbarSlotRequested: oJ.e.events.hotbarSlotRequested,
        hotbarScrolled: oJ.e.events.hotbarScrolled,
        numberKeyPressed: oJ.e.events.numberKeyPressed,
        shotDamageToShow: (0, xJ.v)((JJ => !0 === (0, TJ.e)(JJ, "showDamageAmounts")))
      },
      hZ = {
        selectHotbarSlot: oJ.e.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: JJ => {
          ZZ = JJ
        }
      },
      SZ = {
        momentumFrac: function() {
          var JJ, ZJ, cJ;
          const eJ = (0, WJ.f)(),
            sJ = performance.now(),
            nJ = null === eJ || void 0 === eJ || null === (JJ = eJ.items.xx()) || void 0 === JJ || null === (ZJ = JJ.attributes) || void 0 === ZJ || null === (cJ = ZJ.customAttributes) || void 0 === cJ ? void 0 : cJ.enchantments;
          return PZ = null !== eJ && null !== nJ && void 0 !== nJ && nJ.Momentum ? 0 !== (IJ.z.playerFlags(eJ.api.apiView, 0) & IJ.Vd.Breaking) ? Math.max(0, IJ.z.momentumFrac(eJ.api.apiView, 0)) : Math.max(0, PZ - (sJ - xZ) / 1500) : 0, xZ = sJ, PZ
        }
      };
    var RZ = cJ(42569);
    const CZ = {
      lobbyManage(JJ) {
        var ZJ;
        null === (ZJ = (0, WJ.f)()) || void 0 === ZJ || ZJ.send(VJ.b.LobbyManage, JJ)
      }
    };
    var tZ = cJ(1266),
      gZ = cJ(38062),
      pZ = cJ(10092),
      qZ = cJ(1748),
      jZ = cJ(3445),
      IZ = cJ(5687);
    let wZ = !1;

    function LZ(JJ) {
      wZ = JJ
    }

    function AZ() {
      "inGame" !== uJ.d.get("gameState") || (0, qZ.m)() || FJ.j.ph("ctrlCrouchWithoutFullscreen")
    }
    let bZ = !1;
    const EZ = {
        OpenEmoteWheel: () => {
          LZ(!0), bZ = !0, queueMicrotask((() => {
            bZ && (bZ = !1, FJ.j.ph("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          FJ.j.ph("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, gZ.c)() || FJ.j.ph("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, gZ.c)() || FJ.j.ph("XKeyPressed")
        },
        CtrlCrouch: AZ,
        "primary-fire": () => {
          FJ.j.ph("mouseState", {
            Sx: tZ.b.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          FJ.j.ph("mouseState", {
            Sx: tZ.b.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          FJ.j.ph("mouseState", {
            Sx: tZ.b.TouchDownLong,
            isDown: !0
          })
        }
      },
      HZ = {
        OpenEmoteWheel: () => {
          LZ(!1), bZ ? (bZ = !1, (0, pZ.b)() || FJ.j.ph("requestEmoteWheelHoldOpen")) : FJ.j.ph("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: AZ,
        "primary-fire": () => {
          FJ.j.ph("mouseState", {
            Sx: tZ.b.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          FJ.j.ph("mouseState", {
            Sx: tZ.b.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          FJ.j.ph("mouseState", {
            Sx: tZ.b.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let aZ = !1;

    function vZ() {
      aZ || (aZ = !0, (0, IZ.h)((JJ => {
        if ((0, sJ.d)()) return;
        const ZJ = (0, IZ.d)(JJ) ? "primary-fire" : JJ.action;
        var cJ;
        if (JJ.down) {
          if (0 === (JJ.flags & jZ.b.Synthetic)) {
            var eJ;
            null === (eJ = EZ[ZJ]) || void 0 === eJ || eJ.call(EZ)
          }
        } else null === (cJ = HZ[ZJ]) || void 0 === cJ || cJ.call(HZ)
      })))
    }
    var zZ = cJ(365),
      QZ = cJ(80),
      VZ = cJ(31),
      GZ = cJ(42865),
      kZ = cJ(1385),
      dZ = cJ(3471);
    let MZ = !1;
    const YZ = {
      sendCodeCollab(JJ) {
        var ZJ;
        null === (ZJ = (0, WJ.f)()) || void 0 === ZJ || ZJ.send(VJ.b.CodeCollab, (0, VJ.k)(JJ), (0, dZ.f)(JJ))
      }
    };
    var uZ = cJ(40690),
      OZ = cJ(10026);
    let KZ = null,
      lZ = !1,
      NZ = null;

    function yZ() {
      return "inGame" === uJ.d.get("gameState") && !(0, gZ.c)()
    }
    const DZ = {
        OpenInventory: JJ => {
          (0, qZ.s)(JJ, "inventory", (0, RZ.l)())
        },
        OpenShop: JJ => {
          KZ && yZ() && (0, qZ.p)(JJ, zZ.o.SHOP, !KZ.shopIsEmpty(jJ.b.get("shopInfo")))
        },
        OpenLobbyLeaderboard: JJ => {
          var ZJ, cJ;
          yZ() && (0, qZ.t)(JJ, (0, uZ.c)({
            lobbyLeaderboardInfo: jJ.b.get("lobbyLeaderboardInfo"),
            lobbyManage: jJ.b.get("lobbyManage")
          }), null !== (ZJ = null === (cJ = KZ) || void 0 === cJ ? void 0 : cJ.getClientGameLeaderboardKey()) && void 0 !== ZJ ? ZJ : null)
        },
        OpenTasksAndLeaderboard: JJ => {
          var ZJ;
          const cJ = null === (ZJ = KZ) || void 0 === ZJ ? void 0 : ZJ.getClientGameMapKey();
          cJ ? (0, qZ.u)(JJ, !0, cJ) : (0, qZ.s)(JJ, "retentionFeatures", !(!jJ.b.get("_tasks") && !jJ.b.get("_availableLeaderboards")))
        },
        OpenInviteLink: JJ => {
          (0, qZ.s)(JJ, "inviteLink", QZ.featureFlags.canUseInviteLinks)
        },
        OpenCodeEditor: JJ => {
          yZ() && function(JJ) {
            const ZJ = (0, WJ.f)(),
              cJ = null !== ZJ && void 0 !== ZJ && ZJ.isSessionLive ? ZJ.api : null,
              eJ = cJ ? cJ.vI(cJ.localId) : null;
            (0, qZ.u)(JJ, null !== eJ && (0, dZ.c)((0, kZ.b)()), (() => {
              (0, dZ.j)(eJ)
            }))
          }(JJ)
        },
        HideUi: () => {
          FJ.j.ph("showUi", !1)
        }
      },
      BZ = {
        HideUi: () => {
          FJ.j.ph("showUi", !0)
        }
      };

    function rZ() {
      lZ || (lZ = !0, cJ.e(183).then((() => cJ(64858))).then((JJ => {
        KZ = JJ
      }), (JJ => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", JJ)
      })), (0, GZ.x)((JJ => {
        JJ || !(0, GZ.i)() || (0, QZ.isMobile)() || !VZ.k.getItem("disableFullscreen") || (0, qZ.l)() || uJ.d.set({
          openEverythingMenuName: zZ.o.SETTINGS
        })
      })), (0, IZ.h)((JJ => {
        let {
          action: ZJ,
          down: cJ,
          press: eJ
        } = JJ;
        var nJ, WJ;
        (0, sJ.d)() || (cJ ? null === (nJ = DZ[ZJ]) || void 0 === nJ || nJ.call(DZ, function(JJ) {
          var ZJ;
          if (0 === JJ || (null === (ZJ = NZ) || void 0 === ZJ ? void 0 : ZJ.press) !== JJ) {
            const ZJ = {
              press: JJ,
              event: (0, OZ.d)("inputAction")
            };
            NZ = ZJ, queueMicrotask((() => {
              NZ === ZJ && (NZ = null)
            }))
          }
          return NZ.event
        }(eJ)) : null === (WJ = BZ[ZJ]) || void 0 === WJ || WJ.call(BZ))
      })))
    }
    var mZ = cJ(40592),
      fZ = cJ(40586),
      XZ = cJ(40580);
    const UZ = {
      completeTask(JJ) {
        var ZJ;
        null === (ZJ = (0, WJ.f)()) || void 0 === ZJ || ZJ.send(VJ.b.CompleteTask, (0, VJ.m)(JJ))
      },
      setServerCookie(JJ) {
        var ZJ;
        let {
          key: cJ,
          value: eJ
        } = JJ;
        null === (ZJ = (0, WJ.f)()) || void 0 === ZJ || ZJ.send(VJ.b.GeneralCookieSet, (0, VJ.r)({
          Gi: cJ,
          ki: eJ
        }))
      },
      answerUiRequest(JJ) {
        var ZJ;
        let {
          id: cJ,
          Ei: eJ
        } = JJ;
        null === (ZJ = (0, WJ.f)()) || void 0 === ZJ || ZJ.send(VJ.b.UiRequestResp, (0, VJ.Q)({
          GW: cJ,
          kW: eJ,
          dW: 5
        }))
      },
      chooseRewardedAd(JJ) {
        var ZJ;
        let {
          id: cJ,
          Ei: eJ
        } = JJ;
        null === (ZJ = (0, WJ.f)()) || void 0 === ZJ || ZJ.send(VJ.b.UiRequestResponded, (0, VJ.O)({
          id: cJ,
          Ei: eJ
        }))
      },
      requestLeaderboard(JJ) {
        var ZJ;
        let {
          category: cJ,
          timeframe: eJ,
          seeTop: sJ
        } = JJ;
        null === (ZJ = (0, WJ.f)()) || void 0 === ZJ || ZJ.send(VJ.b.LeaderboardRequest, {
          category: cJ,
          timeframe: eJ,
          seeTop: sJ
        })
      }
    };
    let TZ = !1;
    const oZ = qJ.h.jp / 2,
      Jc = [oZ, -oZ, -oZ, -oZ, oZ, oZ, -oZ, oZ],
      Zc = [0, 0, 0];

    function cc(JJ, ZJ, cJ) {
      for (let eJ = 0; eJ < JJ.length; eJ += 2)
        if (JJ[eJ] === ZJ && JJ[eJ + 1] === cJ) return !0;
      return !1
    }
    const ec = {
      blocksStandingOn: function() {
        const JJ = (0, WJ.f)();
        if (null === JJ) return [];
        const {
          api: ZJ,
          chunks: cJ,
          tables: eJ
        } = JJ;
        if (!ZJ.readPosition(ZJ.localId, Zc)) return [];
        const [sJ, nJ, PJ] = Zc, xJ = Math.ceil(nJ) - 1, FJ = [], iJ = [];
        for (let WJ = 0; WJ < Jc.length; WJ += 2) {
          const JJ = sJ + Jc[WJ],
            ZJ = PJ + Jc[WJ + 1];
          if (Number.isInteger(JJ) || Number.isInteger(ZJ)) continue;
          const nJ = Math.floor(JJ),
            hJ = Math.floor(ZJ);
          if (cc(iJ, nJ, hJ)) continue;
          const SJ = cJ.IP(nJ, xJ, hJ);
          eJ.isSolidBlockId(SJ) && (iJ.push(nJ, hJ), FJ.push(eJ.nameOfId(SJ)))
        }
        return FJ
      },
      dropAhead: function() {
        const JJ = (0, WJ.f)();
        return null !== JJ && 0 !== (IJ.z.playerFlags(JJ.api.apiView, 0) & IJ.Vd.DropAhead)
      }
    };
    var sc = cJ(38434),
      nc = cJ(40661),
      Wc = cJ(1427),
      Pc = cJ(42634);
    const xc = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      Fc = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function ic() {
      const JJ = new Set;
      return {
        add: ZJ => (JJ.add(ZJ), () => {
          JJ.delete(ZJ)
        }),
        fire() {
          for (const ZJ of JJ) ZJ()
        }
      }
    }
    const hc = Object.freeze([]);

    function Sc(JJ, ZJ) {
      let cJ, {
        rereads: eJ,
        followLocalId: sJ
      } = ZJ;
      const WJ = () => (cJ = (0, UJ.n)(cJ, JJ()), cJ);
      return {
        current: WJ,
        watch(JJ) {
          const ZJ = (0, CJ.e)((ZJ => {
            eJ(ZJ) && JJ(WJ())
          }));
          if (!sJ) return ZJ;
          let cJ = (0, RJ.h)();
          const PJ = (0, nJ.y)((() => {
            const ZJ = (0, RJ.h)();
            ZJ !== cJ && (cJ = ZJ, JJ(WJ()))
          }));
          return () => {
            ZJ(), PJ()
          }
        }
      }
    }
    const Rc = {
        players: Sc((function() {
          const JJ = CJ.f.ids(),
            ZJ = {};
          for (const nJ of JJ) {
            var cJ, eJ, sJ;
            ZJ[nJ] = {
              name: null !== (cJ = CJ.f.getName(nJ)) && void 0 !== cJ ? cJ : null,
              ranks: null !== (eJ = CJ.f.getSetting(nJ, "ranks")) && void 0 !== eJ ? eJ : hc,
              cosmetics: null !== (sJ = (0, CJ.g)(nJ)) && void 0 !== sJ ? sJ : null
            }
          }
          return {
            ids: JJ,
            byId: ZJ,
            localId: (0, RJ.h)()
          }
        }), {
          rereads: JJ => "roster" !== JJ.kind || JJ.members || JJ.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: Sc((function() {
          const JJ = {};
          for (const sJ of CJ.f.ids()) {
            var ZJ, cJ, eJ;
            JJ[sJ] = {
              colour: null !== (ZJ = CJ.f.getSetting(sJ, "colorInLobbyLeaderboard")) && void 0 !== ZJ ? ZJ : null,
              values: null !== (cJ = CJ.f.getSetting(sJ, "lobbyLeaderboardValues")) && void 0 !== cJ ? cJ : null,
              tags: null !== (eJ = CJ.f.getSetting(sJ, "lobbyLeaderboardTags")) && void 0 !== eJ ? eJ : null
            }
          }
          return JJ
        }), {
          rereads: function(JJ) {
            if ("roster" !== JJ.kind) return "reset" === JJ.kind;
            const {
              members: ZJ,
              settings: cJ
            } = JJ;
            return ZJ || cJ.has("colorInLobbyLeaderboard") || cJ.has("lobbyLeaderboardValues") || cJ.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      Cc = {
        cosmeticsUpdated: {
          watch: JJ => (0, CJ.e)((ZJ => {
            if ("cosmetics" !== ZJ.kind) return;
            const cJ = (0, RJ.h)();
            JJ(ZJ.updates.map((JJ => {
              let {
                Ps: ZJ,
                xs: eJ,
                Fs: sJ
              } = JJ;
              return {
                local: ZJ === cJ,
                xs: eJ,
                Fs: sJ
              }
            })))
          }))
        }
      };
    var tc = cJ(4097),
      gc = cJ(1880),
      pc = cJ(689),
      qc = cJ(42905);
    let jc = !1,
      Ic = null;
    const wc = {
      setShopOpen(JJ) {
        var ZJ;
        null === (ZJ = (0, WJ.f)()) || void 0 === ZJ || ZJ.send(VJ.b.ShopMenuChanged, (0, VJ.L)(JJ))
      },
      buyShopItem(JJ) {
        var ZJ;
        let {
          categoryKey: cJ,
          itemKey: eJ,
          userInput: sJ
        } = JJ;
        null === (ZJ = (0, WJ.f)()) || void 0 === ZJ || ZJ.send(VJ.b.ItemBought, {
          categoryKey: cJ,
          itemKey: eJ,
          shopVersion: jJ.b.get("_shopVersion"),
          userInput: sJ
        })
      }
    };
    let Lc = !1;
    var Ac = cJ(5695);
    const bc = jZ.z.LookFrozen | jZ.z.ClicksSuppressed;

    function Ec(JJ, ZJ) {
      var cJ;
      null !== (cJ = (0, WJ.f)()) && void 0 !== cJ && cJ.send(JJ, ZJ) || console.warn(`[bloxd-wasm-client] message ${JJ} not sent: no live game or the core's command ring is full`)
    }(0, tJ.l)(QJ.lb, (JJ => {
      const ZJ = (0, GJ.g)(QJ.lb, JJ);
      void 0 !== ZJ && FJ.j.ph("setDiscordReportKey", ZJ)
    }));
    const Hc = {
      ignorePlayer(JJ) {
        Ec(VJ.b.IgnoreUser, (0, VJ.v)({
          Li: JJ
        }))
      },
      reportPlayer(JJ) {
        let {
          playerId: ZJ,
          chatMsgId: cJ,
          contextChatMsgIds: eJ,
          policy: sJ,
          details: nJ
        } = JJ;
        Ec(VJ.b.UserReport, (0, VJ.X)({
          oi: ZJ,
          Jh: cJ,
          policy: sJ,
          wP: nJ,
          Zh: eJ
        }))
      },
      reportWorldCodeChat(JJ) {
        let {
          chatMsgId: ZJ,
          policy: cJ,
          details: eJ
        } = JJ;
        Ec(VJ.b.UserReport, (0, VJ.X)({
          oi: "",
          Jh: ZJ,
          policy: cJ,
          wP: eJ,
          Zh: []
        }))
      },
      requestDiscordReportKey(JJ) {
        Ec(VJ.b.ReqDiscordReportKey, (0, VJ.H)(JJ))
      },
      reportLobbyOrGame(JJ) {
        let {
          target: ZJ,
          policy: cJ,
          details: eJ
        } = JJ;
        "customGame" === ZJ ? Ec(VJ.b.CustomGameReport, (0, VJ.n)({
          policy: cJ,
          wP: eJ
        })) : Ec(VJ.b.LobbyReport, (0, VJ.z)({
          policy: cJ,
          wP: eJ
        }))
      },
      updateMyCosmetic(JJ) {
        Ec(VJ.b.UpdateMyCosmetic, (0, VJ.V)(JJ))
      },
      holdEmoteWheel(JJ) {
        !JJ || wZ ? (0, Ac.h)(bc, JJ ? bc : 0) : FJ.j.ph("requestEmoteWheelHoldRelease")
      }
    };
    var ac = cJ(42999),
      vc = cJ(5835),
      zc = cJ(41356);
    const Qc = [0, 0, 0],
      Vc = [0, 0, 0],
      Gc = [0, 0, 0],
      kc = {
        blockAtViewPoint(JJ) {
          let {
            x: ZJ,
            y: cJ
          } = JJ;
          const eJ = (0, WJ.f)();
          if (null === eJ || void 0 === eJ || !eJ.renderFrame.hasView) return null;
          const {
            renderFrame: sJ,
            clientApi: nJ,
            api: PJ
          } = eJ;
          let xJ = 0;
          return (0, zc.g)(((JJ, ZJ, cJ) => (xJ = nJ.getBlockId(JJ, ZJ, cJ), 0 !== xJ)), sJ.cameraPosition, (0, zc.i)((JJ => IJ.z.viewProj(PJ.apiView, 0, JJ)), ZJ, cJ, Qc), zc.d, Vc, Gc) ? {
            pos: [Vc[0], Vc[1], Vc[2]],
            normal: [Gc[0], Gc[1], Gc[2]],
            name: (0, vc.g)(xJ)
          } : null
        }
      },
      dc = {
        setBlockHighlight(JJ) {
          var ZJ;
          null === (ZJ = (0, WJ.f)()) || void 0 === ZJ || ZJ.setBlockHighlight(JJ)
        }
      };
    var Mc = cJ(2094),
      Yc = cJ(42894),
      uc = cJ(43006),
      Oc = cJ(2139),
      Kc = cJ(37968),
      lc = cJ(259);
    const Nc = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      yc = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * Nc.fallbackRem,
        asked: new Set
      },
      Dc = 2e3,
      Bc = 4;
    let rc = [],
      mc = !1,
      fc = !1,
      Xc = !1;
    const Uc = new Set,
      Tc = [];
    let oc = 0,
      Je = null;

    function Ze() {
      return mc && (0, Kc.g)()
    }

    function ce() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eJ.gameBridge.latest("inventory");
      if (Xc && !fc) {
        for (const cJ of JJ.player) {
          var ZJ;
          if (null !== cJ) ee(null !== (ZJ = cJ.icon) && void 0 !== ZJ ? ZJ : cJ.name, Nc)
        }
        for (const JJ of [...IJ.V, ...rc]) ee(JJ, yc);
        ne()
      }
    }

    function ee(JJ, ZJ) {
      ZJ.asked.has(JJ) || Uc.has(JJ) || ("model" === eJ.gameBridge.lookup("itemIcon", JJ).kind ? (ZJ.asked.add(JJ), Tc.push({
        name: JJ,
        slot: ZJ
      })) : Uc.add(JJ))
    }

    function se(JJ) {
      rc = JJ, ce()
    }

    function ne() {
      !Xc || fc || null !== Je || 0 === Tc.length || oc >= Bc || (Je = (0, lc.d)((() => {
        Je = null;
        const JJ = Tc.shift();
        void 0 !== JJ && Xc && (oc++, async function(JJ, ZJ) {
          var cJ, sJ;
          if (await (0, Kc.i)(), !Xc) return void ZJ.asked.delete(JJ);
          if (!(0, Kc.g)()) return void(fc = !0);
          const nJ = window.devicePixelRatio,
            WJ = null !== (cJ = null === (sJ = document.querySelector(ZJ.icon)) || void 0 === sJ ? void 0 : sJ.getBoundingClientRect().width) && void 0 !== cJ ? cJ : 0,
            PJ = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            xJ = Math.round((WJ > 0 ? WJ : ZJ.fallbackRem * PJ) * nJ);
          try {
            await eJ.gameBridge.query("blockIcon", {
              name: JJ,
              size: xJ,
              lineWidth: (0, Oc.c)(nJ)
            }) || ZJ.asked.delete(JJ)
          } catch {
            ZJ.asked.delete(JJ)
          }
        }(JJ.name, JJ.slot).finally((() => {
          oc--, ne()
        })), ne())
      }), {
        timeoutMs: Dc
      }))
    }
    var We = cJ(5298),
      Pe = cJ(5269),
      xe = cJ(43015),
      Fe = cJ(4588),
      ie = cJ(4593);
    let he = null,
      Se = null;

    function Re(JJ) {
      const ZJ = JJ.startsWith(ie.i),
        [cJ, eJ = cJ, sJ = cJ] = (ZJ ? JJ.slice(ie.i.length) : JJ).split(ie.h);
      return {
        top: cJ,
        left: eJ,
        right: sJ,
        half: ZJ
      }
    }

    function Ce(JJ) {
      const ZJ = null === he ? void 0 : (0, Fe.d)(JJ),
        cJ = void 0 === ZJ ? 0 : he.codes[ZJ];
      return 0 === cJ ? void 0 : he.pool[cJ - 1]
    }
    var te = cJ(4582),
      ge = cJ(5252),
      pe = cJ(5289),
      qe = cJ(37761),
      je = cJ(37768);
    const Ie = "item:";
    let we = null,
      Le = null,
      Ae = null,
      be = null,
      Ee = !1,
      He = !1;

    function ae() {
      return He || (He = !0, (0, pe.o)().then((JJ => {
        JJ && (0, Mc.d)()
      }))), Ae ??= Promise.all([(0, te.e)(), (Se ??= cJ.e(1).then((() => cJ(64871))).then((JJ => {
        let {
          BLOCK_FACE_RUNS: ZJ,
          BLOCK_FACES: cJ,
          MAX_FACE_ITEM_ID: eJ
        } = JJ;
        he = {
          codes: (0, ie.s)(ZJ, eJ + 1),
          pool: cJ.split(ie.n).map(Re)
        }
      }), (JJ => {
        throw Se = null, JJ
      })), Se), (0, je.g)(), cJ.e(225).then((() => cJ(35483)))]).then((JJ => {
        let [, , ZJ, cJ] = JJ;
        ZJ.followBundledTextures(), we = ZJ, Le = cJ, (0, Mc.d)()
      }), (JJ => {
        Ae = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", JJ)
      })), Ae
    }

    function ve(JJ) {
      var ZJ, cJ;
      return null !== (ZJ = null === (cJ = (0, qe.i)()) || void 0 === cJ ? void 0 : cJ.textureUrl(JJ)) && void 0 !== ZJ ? ZJ : we.itemSpriteUrl(JJ)
    }

    function ze(JJ) {
      var ZJ, cJ;
      return null !== (ZJ = null === (cJ = (0, qe.i)()) || void 0 === cJ ? void 0 : cJ.textureUrl(JJ)) && void 0 !== ZJ ? ZJ : we.blockTextureUrl(JJ)
    }

    function Qe(JJ) {
      var ZJ;
      return null !== (ZJ = (0, te.d)(JJ)) && void 0 !== ZJ ? ZJ : JJ
    }

    function Ve(JJ, ZJ) {
      var cJ, eJ, sJ;
      return null !== (cJ = null !== (eJ = null !== (sJ = ze(JJ)) && void 0 !== sJ ? sJ : null === ZJ || void 0 === ZJ ? void 0 : ZJ.rotated[JJ]) && void 0 !== eJ ? eJ : null === ZJ || void 0 === ZJ ? void 0 : ZJ.animated[JJ]) && void 0 !== cJ ? cJ : we.notFoundUrl()
    }

    function Ge(JJ) {
      return void 0 !== (0, Fe.d)(JJ) ? JJ : /^[1-9][0-9]*$/.test(JJ) ? (0, Fe.g)(Number(JJ)) : void 0
    }

    function ke(JJ) {
      var ZJ;
      if (JJ.startsWith(Ie)) {
        var cJ;
        const ZJ = (0, te.d)(JJ.slice(5));
        return null !== (cJ = void 0 === ZJ ? null : ve(ZJ)) && void 0 !== cJ ? cJ : we.notFoundUrl()
      }
      return null !== (ZJ = we.particleUrl(JJ)) && void 0 !== ZJ ? ZJ : we.notFoundUrl()
    }

    function de(JJ, ZJ) {
      return "StairsBlock" === JJ ? JJ : ZJ ? "SlabBlock" : "CubeBlock"
    }
    const Me = {
        async blockIcon(JJ) {
          var ZJ;
          let {
            name: eJ,
            size: sJ,
            lineWidth: nJ
          } = JJ;
          await ae();
          const WJ = null !== (ZJ = Ge(eJ)) && void 0 !== ZJ ? ZJ : eJ,
            PJ = (0, pe.h)(WJ, sJ, nJ);
          if (null !== PJ) return PJ;
          const xJ = Ce(WJ),
            FJ = (0, Fe.d)(WJ),
            iJ = void 0 === FJ || null === Le ? void 0 : Le.itemTypeNameOf(FJ);
          if (null === we || void 0 === xJ) return "";
          const hJ = [xJ.top, xJ.left, xJ.right].some((JJ => null === ze(JJ))),
            SJ = hJ ? await (be ??= cJ.e(235).then((() => cJ(35566))).then((JJ => (Ee && (Ee = !1, (0, Mc.d)()), {
              rotated: JJ.rotatedBlockTextures,
              animated: JJ.animatedBlockTextures
            })), (JJ => (be = null, Ee = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", JJ), null))), be) : null;
          if (hJ && null === SJ) return "";
          const RJ = {
              top: Ve(xJ.top, SJ),
              left: Ve(xJ.left, SJ),
              right: Ve(xJ.right, SJ),
              itemType: de(iJ, xJ.half)
            },
            CJ = (0, qe.e)(),
            tJ = 0 === CJ ? WJ : `${WJ}#${CJ}`;
          return (await (0, ge.e)()).drawBlockIconUrl(tJ, sJ, nJ, (() => RJ))
        }
      },
      Ye = {
        itemIcon: function(JJ) {
          var ZJ, cJ, sJ, nJ;
          if (null === we) return ae(), eJ.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(JJ);
          if ((0, Pe.j)(JJ)) return {
            kind: "icon",
            url: null !== (cJ = null !== (sJ = null === (nJ = (0, qe.i)()) || void 0 === nJ ? void 0 : nJ.textureUrl(JJ)) && void 0 !== sJ ? sJ : we.ingameIconUrl(JJ)) && void 0 !== cJ ? cJ : we.notFoundUrl()
          };
          if (JJ.startsWith(Pe.e)) return {
            kind: "icon",
            url: ke(JJ.slice(Pe.e.length))
          };
          if (0 === (0, Fe.h)()) return (0, xe.e)(), eJ.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(JJ);
          const WJ = null !== (ZJ = Ge(JJ)) && void 0 !== ZJ ? ZJ : JJ,
            PJ = (0, Fe.d)(WJ),
            xJ = void 0 === PJ ? void 0 : Le.itemTypeNameOf(PJ);
          if (void 0 !== Ce(WJ)) return {
            kind: "drawnBlock"
          };
          const FJ = function(JJ) {
            var ZJ;
            return null !== (ZJ = ve(Qe(JJ))) && void 0 !== ZJ ? ZJ : we.notFoundUrl()
          }(WJ);
          if ((0, pe.l)(WJ) && ! function(JJ) {
              const ZJ = (0, qe.i)();
              return null !== ZJ && (null !== ZJ.textureUrl(Qe(JJ)) || (0, pe.d)(JJ).some((JJ => null !== ZJ.modelUrl(JJ))))
            }(WJ)) return {
            kind: "model",
            url: FJ,
            drawn: (0, pe.j)(WJ)
          };
          if ("Gun" === xJ) return {
            kind: "gun",
            url: FJ
          };
          if (void 0 !== PJ && "GrayscaleArmour" === Le.itemTypeOf(PJ) || Object.hasOwn(We.c, WJ)) {
            var iJ;
            const ZJ = null !== (iJ = (0, We.d)(JJ)) && void 0 !== iJ ? iJ : (0, We.d)(WJ);
            if (ZJ) return {
              kind: "item",
              url: FJ,
              tint: ZJ
            }
          }
          return {
            kind: "item",
            url: FJ
          }
        },
        hasIcon: function(JJ) {
          return void 0 !== Ge(JJ) || (0, Pe.j)(JJ) || JJ.startsWith(Pe.e)
        },
        isItemName: function(JJ) {
          return void 0 !== Ge(JJ)
        }
      };

    function ue() {
      (0, eJ.installPageSources)({
        commands: {
          ...eJ.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: Yc.m,
          prewarmCreativeIcons: se
        },
        queries: Me,
        lookups: {
          ...eJ.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...Ye,
          pw: Yc.f,
          drawCallStats: uc.i,
          iconsDrawAhead: Ze
        }
      }), (0, Mc.d)(), ae(), mc || (mc = !0, FJ.j.subscribe("gameJoined", (() => {
        var JJ;
        Xc = !1, null === (JJ = Je) || void 0 === JJ || JJ(), Je = null;
        for (const {
            name: ZJ,
            slot: cJ
          }
          of Tc.splice(0)) cJ.asked.delete(ZJ)
      })), FJ.j.subscribe("gamePlayable", (() => {
        Xc = !0, ce()
      })), eJ.gameBridge.subscribe("inventory", ce), eJ.gameBridge.subscribe("itemIconsVersion", (() => {
        Uc.clear(), ce()
      })))
    }
    var Oe = cJ(636),
      Ke = cJ(41363);

    function le(JJ) {
      if (null === JJ || void 0 === JJ || !JJ.isCoreRunning) return null;
      const {
        api: ZJ,
        chunks: cJ,
        items: eJ,
        tables: sJ
      } = JJ;
      return {
        playerFeet() {
          const JJ = ZJ.vI(ZJ.localId);
          return null !== JJ && void 0 !== JJ && JJ.every(Number.isFinite) ? JJ : null
        },
        chunkBlocks: JJ => cJ.isLoaded(JJ[0], JJ[1], JJ[2]) ? (JJ, ZJ, eJ) => cJ.IP(JJ, ZJ, eJ) : null,
        blockName: JJ => sJ.nameOfId(JJ),
        inventory: () => ({
          slots: eJ.playerItems().map((JJ => JJ ? {
            name: JJ.name,
            amount: JJ.amount
          } : null)),
          heldSlot: eJ.selectedSlot
        }),
        nearby() {
          const cJ = [];
          for (let sJ = 0; sJ < ZJ.idStr.length; sJ++) {
            var eJ;
            const nJ = ZJ.idStr[sJ],
              WJ = ZJ.serverIds[sJ],
              PJ = ZJ.kinds[sJ];
            if (null === nJ || ZJ.isLocal(WJ) || PJ >>> IJ.e !== IJ.x.Lifeform) continue;
            const xJ = ZJ.vI(WJ),
              FJ = Oe.i[PJ & IJ.i];
            xJ && void 0 !== FJ && cJ.push({
              kind: "Player" === FJ ? "player" : FJ,
              name: null !== (eJ = JJ.clientApi.getEntityName(nJ)) && void 0 !== eJ ? eJ : null,
              position: xJ
            })
          }
          return cJ
        },
        droppedItems() {
          let JJ = 0;
          for (let cJ = 0; cJ < ZJ.idStr.length; cJ++) null !== ZJ.idStr[cJ] && ZJ.kinds[cJ] >>> IJ.e === IJ.x.Item && JJ++;
          return JJ
        }
      }
    }
    const Ne = {
        worldCodeAiChunk: JJ => Promise.resolve((0, Ke.d)(le((0, WJ.f)()), JJ)),
        worldCodeAiGameState: () => Promise.resolve((0, Ke.e)(le((0, WJ.f)())))
      },
      ye = function(JJ) {
        const ZJ = ic(),
          eJ = ic(),
          sJ = new Set,
          nJ = new Set,
          WJ = () => {
            var ZJ, cJ;
            return null !== (ZJ = null === (cJ = JJ.runtime()) || void 0 === cJ ? void 0 : cJ.currentViewer) && void 0 !== ZJ ? ZJ : null
          };
        let PJ = null,
          xJ = null;
        const iJ = (JJ, ZJ) => ({
            current: JJ,
            watch(cJ) {
              let eJ = JJ();
              return ZJ.add((() => {
                const ZJ = JJ();
                ZJ !== eJ && (eJ = ZJ, cJ(ZJ))
              }))
            }
          }),
          SJ = JJ => ({
            watch: ZJ => (JJ.add(ZJ), () => {
              JJ.delete(ZJ)
            })
          }),
          RJ = JJ => {
            const ZJ = WJ(),
              cJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.view;
            ZJ && cJ && ZJ.seek(Math.max(0, Math.min(cJ.totalTicks - 1, cJ.rh + JJ * hJ.Od)))
          },
          CJ = {
            replay: iJ((() => {
              var JJ;
              const ZJ = WJ(),
                cJ = null !== (JJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.view) && void 0 !== JJ ? JJ : null;
              return null === ZJ || null === cJ || cJ.state === hJ.wd.None ? (PJ = null, null) : (PJ = (0, UJ.n)(PJ, {
                id: ZJ.id,
                rh: cJ.rh,
                totalTicks: cJ.totalTicks,
                Nk: hJ.Od,
                playing: cJ.state === hJ.wd.Playing,
                speed: cJ.speed,
                cameraMode: cJ.cameraMode,
                freecam: "freecam" === cJ.cameraMode
              }), PJ)
            }), ZJ),
            replayEdits: iJ((() => {
              var JJ;
              const ZJ = WJ(),
                cJ = null !== (JJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.view) && void 0 !== JJ ? JJ : null;
              return null === ZJ || null === cJ || cJ.state === hJ.wd.None ? (xJ = null, null) : (xJ = (0, UJ.n)(xJ, {
                cameraKeyframes: [...ZJ.keyframes],
                playbackMark: cJ.mark,
                fileName: ZJ.fileName,
                unsavedChanges: ZJ.unsavedChanges,
                suggestSaveAs: ZJ.suggestSaveAs
              }), xJ)
            }), ZJ),
            replayRecorder: iJ((() => {
              var ZJ, cJ;
              return null !== (ZJ = null === (cJ = JJ.runtime()) || void 0 === cJ ? void 0 : cJ.recorder.current) && void 0 !== ZJ ? ZJ : Pc.c.states.replayRecorder.current()
            }), eJ),
            replayVideoExporting: {
              current: nc.c,
              watch: JJ => (0, FJ.k)("replayViewer|videoExportChanged", (() => {
                JJ((0, nc.c)())
              }))
            }
          },
          tJ = {
            replayUiActionRequested: SJ(nJ),
            replayViewerRequested: SJ(sJ)
          },
          gJ = JJ => {
            for (const ZJ of sJ) ZJ(JJ)
          },
          pJ = () => {
            var eJ;
            !0 === (null === (eJ = WJ()) || void 0 === eJ ? void 0 : eJ.isOpen) && Promise.all([cJ.e(113), cJ.e(79)]).then((() => cJ(64866))).then((cJ => {
              let {
                startWasmReplayVideoExport: eJ
              } = cJ;
              return eJ({
                viewer: WJ,
                canvas: () => {
                  var ZJ, cJ;
                  return null !== (ZJ = null === (cJ = JJ.canvas) || void 0 === cJ ? void 0 : cJ.call(JJ)) && void 0 !== ZJ ? ZJ : null
                },
                watchViewer: ZJ.add,
                requestViewer: gJ
              })
            }), (JJ => {
              console.error("Couldn't load the video export", JJ), Wc.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((JJ => {
              console.error("The video export failed", JJ)
            }))
          },
          qJ = {
            replayAction(JJ) {
              if ((0, nc.c)()) return;
              const ZJ = WJ();
              switch (JJ) {
                case "replaySkipBack":
                  RJ(-1);
                  break;
                case "replaySkipForward":
                  RJ(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== ZJ && void 0 !== ZJ && ZJ.view && ZJ.setSpeed((0, sc.k)(ZJ.view.speed, "replaySpeedUp" === JJ ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === ZJ || void 0 === ZJ || ZJ.addKeyframe()
              }
            },
            setReplayPlaying(JJ) {
              var ZJ, cJ;
              (0, nc.c)() || (JJ ? null === (ZJ = WJ()) || void 0 === ZJ || ZJ.play() : null === (cJ = WJ()) || void 0 === cJ || cJ.pause())
            },
            seekReplay(JJ) {
              var ZJ;
              let {
                rh: cJ,
                ignorePlaybackMark: eJ
              } = JJ;
              null === (ZJ = WJ()) || void 0 === ZJ || ZJ.seek(cJ, null !== eJ && void 0 !== eJ && eJ)
            },
            setReplayCameraMode(JJ) {
              var ZJ;
              null === (ZJ = WJ()) || void 0 === ZJ || ZJ.setCameraMode(JJ)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(JJ) {
              var ZJ;
              null === (ZJ = WJ()) || void 0 === ZJ || ZJ.setKeyframe(JJ)
            },
            moveReplayCameraKeyframe(JJ) {
              var ZJ;
              let {
                from: cJ,
                to: eJ
              } = JJ;
              null === (ZJ = WJ()) || void 0 === ZJ || ZJ.moveKeyframe(cJ, eJ)
            },
            deleteReplayCameraKeyframes(JJ) {
              var ZJ;
              let {
                start: cJ,
                end: eJ
              } = JJ;
              null === (ZJ = WJ()) || void 0 === ZJ || ZJ.deleteKeyframes(cJ, eJ)
            },
            setReplayPlaybackMark(JJ) {
              var ZJ;
              null === (ZJ = WJ()) || void 0 === ZJ || ZJ.setMark(JJ)
            },
            cropReplay(JJ) {
              var ZJ, cJ;
              let {
                start: eJ,
                end: sJ
              } = JJ;
              return !(0, nc.c)() && (null !== (ZJ = null === (cJ = WJ()) || void 0 === cJ ? void 0 : cJ.crop(eJ, sJ)) && void 0 !== ZJ && ZJ)
            },
            holdReplayForShaderPackFailure(JJ) {
              const ZJ = WJ();
              ZJ && (ZJ.holdForShaderPackFailure(), function(JJ) {
                cJ.e(138).then((() => cJ(40844))).then((ZJ => {
                  let {
                    shaderPackPage: cJ
                  } = ZJ;
                  cJ.block(JJ)
                })).catch((JJ => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", JJ)
                }))
              }(JJ))
            },
            exportReplayVideo() {
              pJ()
            },
            toggleRecording() {
              var ZJ;
              null === (ZJ = JJ.runtime()) || void 0 === ZJ || ZJ.recorder.toggleRecording()
            },
            saveClip() {
              var ZJ;
              null === (ZJ = JJ.runtime()) || void 0 === ZJ || ZJ.recorder.saveClip()
            },
            setRecorderPrefs(ZJ) {
              var cJ;
              let {
                clipping: eJ,
                clipSeconds: sJ
              } = ZJ;
              null === (cJ = JJ.runtime()) || void 0 === cJ || cJ.recorder.setPrefs(eJ, sJ)
            },
            setReplayViewerOpen(ZJ) {
              var cJ;
              (0, gZ.g)(ZJ) && (null === (cJ = JJ.runtime()) || void 0 === cJ || cJ.recorder.viewerShown(ZJ))
            },
            recordFlyingMiddleText(ZJ) {
              var cJ;
              let {
                content: eJ,
                xW: sJ,
                angle: nJ,
                FW: WJ
              } = ZJ;
              null === (cJ = JJ.runtime()) || void 0 === cJ || cJ.recorder.recordFlyingText(JSON.stringify(eJ), sJ, nJ, WJ)
            },
            dragReplayCamera(ZJ) {
              var cJ;
              let {
                dx: eJ,
                dy: sJ
              } = ZJ;
              null === (cJ = JJ.freecam()) || void 0 === cJ || cJ.drag(eJ, sJ)
            },
            moveReplayFreecam(ZJ) {
              var cJ;
              null === (cJ = JJ.freecam()) || void 0 === cJ || cJ.move(ZJ)
            },
            holdReplayFreecamVertical(ZJ) {
              var cJ;
              let {
                action: eJ,
                xx: sJ
              } = ZJ;
              null === (cJ = JJ.freecam()) || void 0 === cJ || cJ.holdVertical(eJ, sJ)
            }
          },
          jJ = JJ => {
            var ZJ;
            const cJ = WJ(),
              eJ = null !== (ZJ = null === cJ || void 0 === cJ ? void 0 : cJ.view) && void 0 !== ZJ ? ZJ : null;
            xc.has(JJ) ? (JJ => {
              for (const ZJ of nJ) ZJ(JJ)
            })(JJ) : Fc.has(JJ) ? qJ.replayAction(JJ) : "replayPlayPause" === JJ ? cJ && eJ && eJ.state !== hJ.wd.None && qJ.setReplayPlaying(eJ.state !== hJ.wd.Playing) : "replayChangeCameraMode" === JJ ? null === cJ || void 0 === cJ || cJ.cycleCameraMode() : "replayExit" === JJ ? !0 === (null === cJ || void 0 === cJ ? void 0 : cJ.inPlayback) && (0, kZ.i)("/") : "replayExportVideo" === JJ && pJ()
          };
        let IJ = !1;
        return {
          states: CJ,
          events: tJ,
          commands: qJ,
          lookups: {
            replayCamera() {
              var ZJ, cJ, eJ;
              return !0 !== (null === (ZJ = WJ()) || void 0 === ZJ ? void 0 : ZJ.isOpen) ? null : null !== (cJ = null === (eJ = JJ.cameraView) || void 0 === eJ ? void 0 : eJ.call(JJ)) && void 0 !== cJ ? cJ : null
            },
            leaveGameReloadsPage() {
              var JJ;
              return !0 === (null === (JJ = WJ()) || void 0 === JJ ? void 0 : JJ.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var JJ;
              const cJ = !0 === (null === (JJ = WJ()) || void 0 === JJ ? void 0 : JJ.inPlayback);
              cJ !== IJ && (IJ = cJ, FJ.j.ph("connectedGameChanged")), ZJ.fire()
            },
            recorderChanged: eJ.fire,
            keyDown: JJ => {
              var ZJ;
              switch (JJ) {
                case "recordGame":
                  return void qJ.toggleRecording();
                case "recordClip":
                  return void((0, gZ.c)() || qJ.saveClip())
              }(0, nc.c)() || ("replayViewerOpen" !== JJ ? JJ.startsWith("replay") && ((0, gZ.c)() || !0 === (null === (ZJ = WJ()) || void 0 === ZJ ? void 0 : ZJ.inPlayback)) && jJ(JJ) : gJ("toggle"))
            }
          }
        }
      }({
        runtime: sJ.k,
        cameraView: () => {
          var JJ;
          const ZJ = null === (JJ = (0, WJ.f)()) || void 0 === JJ ? void 0 : JJ.renderFrame;
          if (!ZJ) return null;
          const [cJ, eJ, sJ] = ZJ.cameraPosition, [nJ, PJ, xJ] = ZJ.cameraDirection;
          return {
            position: [cJ, eJ, sJ],
            direction: [nJ, PJ, xJ]
          }
        },
        canvas: () => {
          var JJ, ZJ, cJ;
          return null !== (JJ = null === (ZJ = (cJ = (0, nJ.I)()).canvas) || void 0 === ZJ ? void 0 : ZJ.call(cJ)) && void 0 !== JJ ? JJ : null
        },
        freecam: sJ.j
      }),
      De = {
        states: {
          ...FZ,
          ...RZ.k,
          ...ye.states,
          ...Rc,
          ...lJ
        },
        events: {
          ...iZ,
          ...gJ,
          ...RZ.f,
          ...HJ.e,
          ...ac.j,
          ...ye.events,
          ...Cc,
          ...EJ.f
        },
        commands: {
          ...bJ,
          ...hZ,
          ...pJ,
          ...RZ.c,
          ...UZ,
          ...Hc,
          ...EJ.e,
          ...YZ,
          ...ye.commands,
          ...wc,
          ...NJ,
          ...dc,
          ...CZ
        },
        queries: {
          ...RZ.h,
          ...Ne
        },
        lookups: {
          ...SZ,
          ...dJ,
          ...ac.l,
          ...ye.lookups,
          ...AJ,
          ...ec,
          ...kc,
          ...yJ
        }
      };

    function Be() {
      (0, PJ.f)(tJ.o), (0, sJ.o)(ye.feed), (0, HJ.g)(), TZ || (TZ = !0, (0, tJ.l)(QJ.n, (JJ => {
        const ZJ = (0, GJ.g)(QJ.n, JJ);
        "string" === typeof ZJ && Promise.resolve().then((() => cJ(4964))).then((JJ => {
          let {
            onCosmeticPackGranted: cJ
          } = JJ;
          cJ(ZJ)
        }))
      })), (0, tJ.l)(QJ.hb, (JJ => {
        const ZJ = (0, GJ.g)(QJ.hb, JJ);
        "number" === typeof ZJ && FJ.j.ph("serverUpdating", Date.now() + ZJ, !0)
      })), (0, tJ.l)(QJ.K, (JJ => {
        const ZJ = (0, GJ.g)(QJ.K, JJ);
        if ((0, GJ.c)(ZJ)) {
          const {
            jn: JJ,
            wn: cJ
          } = ZJ;
          (0, fZ.e)({
            jn: "string" === typeof JJ ? JJ : null,
            wn: "string" === typeof cJ ? cJ : null
          })
        }
      })), (0, tJ.l)(iJ.yc.NewUiRequest, (JJ => {
        const ZJ = (0, GJ.i)(JJ);
        (0, GJ.c)(ZJ) && "number" === typeof ZJ.id && (0, GJ.c)(ZJ.clientParameters) && (0, XZ.g)(ZJ.id, ZJ.clientParameters)
      })), (0, tJ.l)(QJ._, (JJ => {
        const ZJ = (0, GJ.g)(QJ._, JJ);
        "number" === typeof ZJ && (0, XZ.i)(ZJ)
      })), (0, tJ.j)(XZ.d), (0, tJ.l)(iJ.yc.UiRequestPopup, (JJ => {
        const ZJ = (0, GJ.i)(JJ);
        if ((0, GJ.c)(ZJ) && "number" === typeof ZJ.id && ("string" === typeof ZJ.text || (0, GJ.c)(ZJ.text) && "string" === typeof ZJ.text.translationKey)) {
          const JJ = ZJ.id;
          (0, XZ.k)(JJ, ZJ.text, !0 === ZJ.destructive, (ZJ => {
            UZ.answerUiRequest({
              id: JJ,
              Ei: ZJ
            })
          }))
        }
      })), (0, tJ.l)(iJ.yc.TopRightHelper, (JJ => {
        const ZJ = (0, GJ.i)(JJ);
        void 0 !== ZJ && FJ.j.ph("TopRightHelper", ZJ, !0)
      })), (0, tJ.l)(iJ.yc.TaskProgress, (JJ => {
        const ZJ = (0, GJ.i)(JJ);
        (0, GJ.c)(ZJ) && "string" === typeof ZJ.taskId && "number" === typeof ZJ.progress && (0, mZ.c)({
          taskId: ZJ.taskId,
          progress: ZJ.progress
        })
      }))), Lc || (Lc = !0, (0, tJ.l)(QJ.v, (JJ => {
        const ZJ = (0, GJ.g)(QJ.v, JJ);
        (0, GJ.c)(ZJ) && FJ.j.ph("showShopFromServer", {
          toggle: ZJ.HZ,
          aZ: ZJ.aZ
        }, !0)
      })), (0, tJ.l)(iJ.yc.OverShopInfo, (JJ => {
        const ZJ = (0, GJ.i)(JJ);
        (0, GJ.c)(ZJ) && FJ.j.ph("overShopInfo", ZJ.info, !0)
      })), (0, tJ.l)(iJ.yc.ShowShopTutorial, (() => {
        FJ.j.ph("showShopTutorial", null, !0)
      }))), jc || (jc = !0, (0, tJ.f)((() => {
        var JJ;
        (0, tc.resetLeaveEvents)(), null === (JJ = Ic) || void 0 === JJ || JJ(), Ic = (0, tJ.d)() ? (0, pc.onVisitSessionGameServerConnected)(tJ.d) : null, (0, tJ.d)() || FJ.j.Iq()
      })), (0, tJ.l)(iJ.yc.SetCookie, (JJ => {
        const ZJ = (0, GJ.i)(JJ),
          cJ = (0, kZ.b)().gameNameWithVariation;
        (0, GJ.c)(ZJ) && "string" === typeof ZJ.key && null !== cJ && (0, gc.setCookie)(cJ, ZJ.key, ZJ.value)
      })), (0, tJ.l)(iJ.yc.LeaveValues, (JJ => {
        const ZJ = (0, GJ.i)(JJ);
        if ((0, GJ.c)(ZJ) && "string" === typeof ZJ.leaveEventType) {
          const {
            leaveEventType: JJ,
            category: cJ,
            subCategory: eJ,
            value: sJ
          } = ZJ;
          (0, tc.updateLeaveValue)({
            leaveEventType: JJ,
            category: cJ,
            subCategory: eJ,
            value: sJ
          })
        }
      })), (0, tJ.l)(iJ.yc.CustomAnalyticsEvent, (JJ => {
        const ZJ = (0, GJ.i)(JJ);
        if ((0, GJ.c)(ZJ) && "string" === typeof ZJ.cat1) {
          const {
            cat1: JJ,
            cat2: cJ,
            cat3: eJ,
            value: sJ
          } = ZJ;
          (0, tc.logCustomAnalyticsEvent)({
            cat1: JJ,
            cat2: cJ,
            cat3: eJ,
            value: sJ
          })
        }
      })), (0, tJ.l)(iJ.yc.ProgressionEvent, (JJ => {
        const ZJ = (0, GJ.i)(JJ);
        if ((0, GJ.c)(ZJ)) {
          const {
            type: JJ,
            location1: cJ,
            location2: eJ,
            location3: sJ,
            score: nJ
          } = ZJ;
          (0, tc.logProgressionEvent)({
            type: JJ,
            location1: cJ,
            location2: eJ,
            location3: sJ,
            score: nJ
          })
        }
      })), (0, tJ.l)(iJ.yc.ResourceEvent, (JJ => {
        const ZJ = (0, GJ.i)(JJ);
        if ((0, GJ.c)(ZJ)) {
          const {
            type: JJ,
            resourceType: cJ,
            amount: eJ,
            category: sJ,
            itemName: nJ
          } = ZJ;
          (0, tc.logResourceEvent)({
            type: JJ,
            resourceType: cJ,
            amount: eJ,
            category: sJ,
            itemName: nJ
          })
        }
      })), (0, tJ.l)(iJ.yc.LeaderboardResponse, (JJ => {
        const ZJ = (0, GJ.i)(JJ);
        if ((0, GJ.c)(ZJ)) {
          const {
            category: JJ,
            timeframe: cJ,
            data: eJ
          } = ZJ;
          FJ.j.ph("leaderboardResponse", {
            category: JJ,
            timeframe: cJ,
            data: eJ
          })
        }
      })), (0, tJ.l)(QJ.E, (JJ => {
        const ZJ = (0, GJ.g)(QJ.E, JJ);
        "string" === typeof ZJ && (0, qc.e)(JJ.conn, ZJ)
      })), (0, tJ.l)(QJ.G, (JJ => {
        const ZJ = (0, GJ.g)(QJ.G, JJ);
        "string" === typeof ZJ && console.error(`[logErrorToConsole]: ${ZJ}`)
      }))), YJ(), (0, ac.d)(), MZ || (MZ = !0, (0, tJ.l)(QJ.k, (JJ => {
        const ZJ = (0, GJ.g)(QJ.k, JJ);
        void 0 !== ZJ && (0, dZ.l)(ZJ)
      }))), rZ(), vZ(), rJ || (rJ = !0, (0, nJ.u)(mJ)), eJ.gameBridge.attach(De), ue()
    }
  },
  37768: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => WJ,
      g: () => PJ
    });
    var eJ = cJ(37775);
    let sJ = null,
      nJ = null;

    function WJ() {
      return sJ ??= cJ.e(74).then((() => cJ(43176))).catch((JJ => {
        throw sJ = null, JJ
      })), sJ
    }

    function PJ() {
      return nJ ??= Promise.all([WJ(), (0, eJ.i)()]).then((JJ => {
        let [ZJ] = JJ;
        return ZJ
      }), (JJ => {
        throw nJ = null, JJ
      })), nJ
    }
  },
  37972: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => sJ
    });
    const eJ = {
      wait: function(JJ) {
        return new Promise((ZJ => {
          setTimeout(ZJ, JJ)
        }))
      },
      stallMs: 2e4
    };
    class sJ {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eJ;
        this.url = JJ, this.options = ZJ, this.timing = cJ, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = JJ
      }
      ready() {
        if (null === this.fetched) {
          const JJ = new AbortController;
          this.fetchAbort = JJ, this.fetched = this.fetchWithRetries(JJ.signal).then((ZJ => (this.fetchAbort === JJ && (this.fetchAbort = null), ZJ)))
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
      async fetchWithRetries(JJ) {
        for (let ZJ = 0;; ZJ++) {
          const cJ = new URL(this.url);
          if (ZJ > 0 && cJ.searchParams.set("cache-bust", `${Date.now()}-${ZJ}`), await this.fetchWhole(cJ, JJ)) return this.scriptUrl = cJ, !0;
          if (ZJ >= 3 || JJ.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** ZJ), JJ.aborted) return !1
        }
      }
      async fetchWhole(JJ, ZJ) {
        const cJ = new AbortController;
        let eJ;
        const sJ = () => {
            clearTimeout(eJ), eJ = setTimeout((() => {
              cJ.abort()
            }), this.timing.stallMs)
          },
          nJ = () => {
            cJ.abort()
          };
        ZJ.addEventListener("abort", nJ, {
          once: !0
        }), sJ();
        try {
          var WJ;
          const ZJ = await fetch(JJ, {
            signal: cJ.signal
          });
          if (!ZJ.ok) return !1;
          const eJ = null === (WJ = ZJ.body) || void 0 === WJ ? void 0 : WJ.getReader();
          if (!eJ) return !1;
          for (;;) {
            const {
              done: JJ
            } = await eJ.read();
            if (JJ) return !0;
            sJ()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(eJ), ZJ.removeEventListener("abort", nJ)
        }
      }
    }
  },
  38556: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ
    });
    const eJ = {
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
  40606: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ,
      h: () => sJ
    });
    const eJ = ["description", "label"];

    function sJ(JJ) {
      const ZJ = JJ.type;
      return {
        type: ZJ,
        params: JJ[ZJ]
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);