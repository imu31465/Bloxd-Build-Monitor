export const id = 55;
export const ids = [55];
export const modules = {
  41392: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => iX,
      h: () => nX,
      l: () => aX
    });
    const fX = 6e3;

    function aX(XX, RX) {
      return [Math.floor(XX[0] / RX) * RX, Math.floor(XX[1] / RX) * RX, Math.floor(XX[2] / RX) * RX]
    }

    function nX(XX) {
      const RX = (null !== XX && void 0 !== XX ? XX : "").match(/-?\d+(?:\.\d+)?/g);
      return RX && RX.length >= 3 ? [Number(RX[0]), Number(RX[1]), Number(RX[2])] : null
    }

    function AX(XX, RX) {
      return XX === RX ? String(XX) : `${XX}-${RX}`
    }

    function oX(XX, RX, CX, fX) {
      const aX = [];
      let nX = new Map;
      for (let AX = XX[2]; AX < XX[2] + RX; AX++) {
        const oX = new Map;
        let iX = XX[0];
        for (; iX < XX[0] + RX;) {
          const aX = fX(iX, CX, AX);
          let LX = iX;
          for (; LX + 1 < XX[0] + RX && fX(LX + 1, CX, AX) === aX;) LX++;
          if (null !== aX) {
            const XX = `${iX} ${LX} ${aX}`,
              RX = nX.get(XX);
            RX ? (RX.z1 = AX, nX.delete(XX), oX.set(XX, RX)) : oX.set(XX, {
              x0: iX,
              x1: LX,
              z0: AX,
              z1: AX,
              name: aX
            })
          }
          iX = LX + 1
        }
        aX.push(...nX.values()), nX = oX
      }
      return aX.push(...nX.values()), aX.sort(((XX, RX) => XX.z0 - RX.z0 || XX.x0 - RX.x0)).map((XX => `x${AX(XX.x0,XX.x1)} z${AX(XX.z0,XX.z1)} ${XX.name}`))
    }

    function iX(XX, RX, CX, aX) {
      let nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : fX;
      const iX = [XX[0] + RX - 1, XX[1] + RX - 1, XX[2] + RX - 1],
        LX = null !== aX && aX.every(((RX, CX) => Math.floor(RX) >= XX[CX] && Math.floor(RX) <= iX[CX])),
        cX = [`The chunk from ${XX.join(" ")} to ${iX.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== aX && cX.push(`The player's feet are at ${aX.map(Math.floor).join(" ")}, ${LX?"in this chunk":"outside this chunk"}.`);
      const dX = [];
      for (let fX = XX[1]; fX <= iX[1]; fX++) {
        const aX = oX(XX, RX, fX, CX).join("; "),
          nX = dX[dX.length - 1];
        (null === nX || void 0 === nX ? void 0 : nX.boxes) === aX ? nX.to = fX : dX.push({
          from: fX,
          to: fX,
          boxes: aX
        })
      }
      const hX = dX.filter((XX => "" !== XX.boxes));
      0 === hX.length && cX.push("It is all air.");
      let PX = cX.join("\n").length;
      for (const fX of hX) {
        const XX = `y${AX(fX.from,fX.to)}: ${fX.boxes}`;
        if (PX += XX.length + 1, PX > nX) {
          cX.push(`Cut short: the layers from y${fX.from} up aren't shown, as there are too many blocks.`);
          break
        }
        cX.push(XX)
      }
      return cX.join("\n")
    }
  },
  9985: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX
    });
    var fX = CX(23);

    function aX() {
      return !fX.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  38416: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX,
      h: () => nX,
      l: () => aX
    });
    const fX = [.25, .5, 1, 2, 4, 8, 16];

    function aX(XX, RX) {
      const CX = fX;
      let aX = CX.indexOf(XX);
      return -1 === aX && (aX = CX.findIndex((RX => RX >= XX)), -1 === aX && (aX = CX.length - 1)), "up" === RX ? CX[Math.min(aX + 1, CX.length - 1)] : CX[Math.max(aX - 1, 0)]
    }

    function nX(XX) {
      return XX <= fX[0]
    }

    function AX(XX) {
      return XX >= fX[fX.length - 1]
    }
  },
  38018: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => aX,
      h: () => nX
    });
    let fX = !1;

    function aX() {
      return fX
    }

    function nX(XX) {
      return fX !== XX && (fX = XX, !0)
    }
  },
  40630: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX
    });
    var fX = CX(27),
      aX = CX(2165);

    function nX(XX) {
      let {
        taskId: RX,
        progress: CX
      } = XX;
      const fX = aX.d.get("_tasks");
      null !== fX && void 0 !== fX && fX[RX] && aX.d.apply({
        _tasks: {
          ...fX,
          [RX]: {
            ...fX[RX],
            progress: CX
          }
        }
      })
    }
    fX.j.subscribe("clientTaskProgress", (XX => {
      nX(XX)
    }))
  },
  41368: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => PX,
      d: () => NX,
      h: () => LX,
      j: () => dX,
      k: () => hX,
      n: () => iX,
      o: () => AX,
      s: () => cX,
      t: () => eX
    });
    var fX = CX(2165),
      aX = CX(27),
      nX = CX(2183);
    const AX = (0, nX.n)((function() {
        var XX, RX, CX, aX;
        return {
          health: null !== (XX = fX.d.get("_health")) && void 0 !== XX ? XX : null,
          maxHealth: null !== (RX = fX.d.get("_totalMaxHealth")) && void 0 !== RX ? RX : null,
          shield: null !== (CX = fX.d.get("_shield")) && void 0 !== CX ? CX : null,
          maxShield: null !== (aX = fX.d.get("maxShield")) && void 0 !== aX ? aX : null
        }
      }), [], (0, nX.m)("_health", "_totalMaxHealth", "_shield", "maxShield")),
      oX = [{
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

    function iX(XX, RX) {
      return oX[(XX ? 2 : 0) + (RX ? 1 : 0)]
    }
    const LX = (0, nX.n)((function() {
      var XX;
      return null !== (XX = fX.d.get("_aura")) && void 0 !== XX ? XX : null
    }), [], (0, nX.m)("_aura"));

    function cX(XX) {
      return {
        watch: RX => (0, aX.m)("shotPlayer", (CX => {
          let {
            playerId: fX,
            damage: aX,
            wasCrit: nX,
            distance: AX
          } = CX;
          XX(fX) && RX({
            damage: aX,
            wasCrit: nX,
            distance: AX
          })
        }))
      }
    }

    function dX(XX) {
      return (0, nX.d)("chat", (RX => {
        let {
          serverChatMsgId: CX,
          worldCodeLineId: fX,
          content: aX,
          chatterEId: nX,
          chatterObjectsToReplay: AX
        } = RX;
        return {
          serverChatMsgId: null !== CX && void 0 !== CX ? CX : null,
          worldCodeLineId: null !== fX && void 0 !== fX ? fX : null,
          content: aX,
          author: nX ? XX(nX) : null,
          hiddenFromReplay: !0 === AX
        }
      }))
    }
    const hX = (0, nX.d)("chatRemoved");
    class PX {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const CX = this.shown;
        return XX !== this.needed && (this.needed = XX, this.neededSince = RX, null === XX && (this.shown = null)), this.shown !== this.needed && RX - this.neededSince > 200 && (this.shown = this.needed), this.shown !== CX
      }
    }

    function GX(XX) {
      return [{
        translationKey: `touchKeys:${XX}`
      }]
    }
    const NX = {
      open: GX("open"),
      close: GX("close"),
      milk: GX("milk"),
      shear: GX("shear"),
      tame: GX("tame"),
      feed: GX("feed"),
      ride: GX("ride")
    };

    function eX(XX) {
      return [{
        translationKey: "touchKeys:tameWith"
      }, " ", {
        icon: XX
      }]
    }
  },
  37735: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => oX,
      h: () => AX
    });
    var fX = CX(4515);
    let aX = null,
      nX = null;

    function AX() {
      return nX ??= CX.e(242).then((() => CX(37612))).then((XX => {
        let {
          ITEM_SPRITES: RX,
          ITEM_SPRITES_WITHOUT_FILE: CX,
          ITEM_FILES_WITHOUT_SPRITE: nX
        } = XX;
        aX = function(XX, RX, CX) {
          const aX = new Set,
            nX = (0, fX.C)(RX);
          let AX = 0;
          for (const [fX, oX] of XX.entries()) fX === nX[AX] ? AX++ : aX.add(oX);
          if ("" !== CX)
            for (const oX of CX.split(fX.x)) aX.add(oX);
          return aX
        }(RX.split(fX.x), CX, nX)
      }), (XX => {
        throw nX = null, XX
      })), nX
    }

    function oX(XX) {
      var RX, CX;
      return null !== (RX = null === (CX = aX) || void 0 === CX ? void 0 : CX.has(XX)) && void 0 !== RX && RX
    }
  },
  41383: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => fX,
      i: () => nX,
      l: () => aX
    });
    const fX = 128;

    function aX(XX, RX, CX, fX) {
      const aX = 2 * RX - 1,
        nX = 1 - 2 * CX,
        AX = XX(0) - aX * XX(3),
        oX = XX(4) - aX * XX(7),
        iX = XX(8) - aX * XX(11),
        LX = XX(1) - nX * XX(3),
        cX = XX(5) - nX * XX(7),
        dX = XX(9) - nX * XX(11);
      fX[0] = oX * dX - iX * cX, fX[1] = iX * LX - AX * dX, fX[2] = AX * cX - oX * LX;
      const hX = fX[0] * XX(3) + fX[1] * XX(7) + fX[2] * XX(11) < 0 ? -1 : 1,
        PX = Math.hypot(fX[0], fX[1], fX[2]) * hX;
      return fX[0] /= PX, fX[1] /= PX, fX[2] /= PX, fX
    }

    function nX(XX, RX, CX, fX, aX, nX) {
      const AX = [Math.floor(RX[0]), Math.floor(RX[1]), Math.floor(RX[2])],
        oX = [0, 0, 0],
        iX = [1 / 0, 1 / 0, 1 / 0],
        LX = [1 / 0, 1 / 0, 1 / 0];
      for (let hX = 0; hX < 3; hX++) oX[hX] = Math.sign(CX[hX]), 0 !== oX[hX] && (LX[hX] = Math.abs(1 / CX[hX]), iX[hX] = (AX[hX] + (oX[hX] > 0 ? 1 : 0) - RX[hX]) / CX[hX]);
      let cX = 0,
        dX = Math.abs(CX[0]) > Math.abs(CX[1]) ? 0 : 1;
      for (Math.abs(CX[2]) > Math.abs(CX[dX]) && (dX = 2); cX <= fX;) {
        if (XX(AX[0], AX[1], AX[2])) return aX[0] = AX[0], aX[1] = AX[1], aX[2] = AX[2], nX[0] = 0, nX[1] = 0, nX[2] = 0, nX[dX] = -oX[dX], !0;
        dX = iX[0] < iX[1] ? 0 : 1, iX[2] < iX[dX] && (dX = 2), cX = iX[dX], AX[dX] += oX[dX], iX[dX] += LX[dX]
      }
      return !1
    }
  },
  37918: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => pX,
      e: () => BX,
      h: () => jX,
      k: () => TX,
      l: () => SX
    });
    var fX = CX(305),
      aX = CX(104);
    const nX = new(CX(37920).e)(new URL(CX.p + CX.u(3), CX.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var AX = CX(1837),
      oX = CX(2371);
    const iX = 1e4,
      LX = 3e4;
    let cX = null,
      dX = null,
      hX = null,
      PX = !1,
      GX = 0;
    const NX = new Map;
    let eX = null;
    const bX = new Map,
      QX = new Map;

    function TX(XX) {
      const RX = new Promise(((RX, CX) => {
        const fX = new Image;
        fX.crossOrigin = "anonymous", fX.fetchPriority = "high", fX.onload = () => {
          RX(fX)
        }, fX.onerror = () => {
          CX(new Error(`A block icon's texture did not load: ${XX.slice(0,100)}`))
        }, fX.src = XX
      }));
      return (0, oX.i)(RX)
    }

    function uX(XX) {
      var RX, CX;
      PX || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${XX}`), PX = !0, null === (RX = cX) || void 0 === RX || RX.terminate(), cX = null, dX = null, bX.clear(), QX.clear();
      for (const fX of NX.values()) fX(null);
      NX.clear(), null === (CX = eX) || void 0 === CX || CX()
    }

    function jX() {
      return null !== dX
    }

    function SX() {
      return hX ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === fX.d.ios_icon_worker_v1 && (0, aX.isWebKit)()) return;
        try {
          cX = await async function() {
            return await nX.ready(), nX.start()
          }()
        } catch (oX) {
          return void uX(`did not start (${String(oX)})`)
        }
        let XX = () => {};
        const RX = new Promise((RX => {
          XX = RX
        }));
        cX.onmessage = RX => {
          let {
            data: CX
          } = RX;
          if ("started" === CX.type) dX = cX, XX();
          else if ("failed" === CX.type) uX(`failed a draw (${CX.message})`);
          else {
            var fX, aX;
            null === (fX = NX.get(CX.id)) || void 0 === fX || fX(CX.url), NX.delete(CX.id), null === (aX = eX) || void 0 === aX || aX()
          }
        }, cX.onerror = RX => {
          RX.preventDefault(), uX(`stopped (${RX.message||"its script did not load or run"})`), XX()
        };
        const CX = `did not start in ${LX/1e3} s`;
        await (0, AX.j)(RX, LX, CX).catch((() => {
          uX(CX)
        }))
      }(), hX
    }

    function zX() {
      if (null !== eX || 0 === NX.size) return;
      const XX = new Promise((XX => {
          eX = XX
        })),
        RX = `did not answer in ${iX/1e3} s`;
      (0, AX.j)(XX, iX, RX).then((() => {
        eX = null, zX()
      }), (() => {
        eX = null, uX(RX)
      }))
    }

    function WX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      XX.postMessage(RX, CX)
    }

    function ZX(XX, RX, CX, fX) {
      let aX = RX.get(CX);
      return void 0 === aX && (aX = fX().then((async RX => {
        let {
          image: CX,
          request: fX
        } = RX;
        try {
          const RX = await createImageBitmap(CX);
          WX(XX, fX(RX), [RX])
        } catch (aX) {
          uX(`could not take an image (${String(aX)})`)
        }
      })), aX.catch((() => {
        RX.get(CX) === aX && RX.delete(CX)
      })), RX.set(CX, aX)), aX
    }
    async function JX(XX, RX) {
      SX();
      const CX = dX;
      if (null === CX) return null;
      if (await XX(CX), dX !== CX) return null;
      const fX = ++GX;
      return new Promise((XX => {
        NX.set(fX, XX), WX(CX, RX(fX)), zX()
      }))
    }

    function pX(XX, RX, CX) {
      return JX((RX => Promise.all([XX.top, XX.left, XX.right].map((XX => function(XX, RX) {
        return ZX(XX, bX, RX, (async () => ({
          image: await TX(RX),
          request: XX => ({
            type: "texture",
            url: RX,
            bitmap: XX
          })
        })))
      }(RX, XX))))), (fX => ({
        type: "draw",
        id: fX,
        ...XX,
        size: RX,
        outlineWidth: CX
      })))
    }

    function BX(XX, RX, CX, fX) {
      return JX((CX => function(XX, RX, CX) {
        return ZX(XX, QX, RX, (async () => {
          const {
            texture: XX,
            ...fX
          } = await CX();
          return {
            image: await TX(XX),
            request: XX => ({
              type: "model",
              name: RX,
              bitmap: XX,
              geometry: fX
            })
          }
        }))
      }(CX, XX, RX)), (RX => ({
        type: "drawModel",
        id: RX,
        name: XX,
        size: CX,
        outlineWidth: fX
      })))
    }
  },
  41360: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX
    });
    var fX = CX(2110);

    function aX(XX, RX, CX) {
      return (0, fX.o)(XX, RX) < CX
    }
  },
  9893: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX
    });
    var fX = CX(1340);

    function aX(XX, RX) {
      var CX, aX;
      try {
        const CX = (0, fX.e)();
        if ("function" === typeof CX) {
          const fX = new CX(XX, RX);
          if (fX.type === XX) return fX
        }
      } catch {}
      const nX = document.createEvent("Event");
      return nX.initEvent(XX, null !== (CX = null === RX || void 0 === RX ? void 0 : RX.bubbles) && void 0 !== CX && CX, null !== (aX = null === RX || void 0 === RX ? void 0 : RX.cancelable) && void 0 !== aX && aX), nX
    }
  },
  40617: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => cX
    });
    var fX = CX(1314),
      aX = CX(1466),
      nX = CX(23),
      AX = CX(1445),
      oX = CX(1459),
      iX = CX(1665),
      LX = CX(37989);

    function cX(XX) {
      let {
        hn: RX,
        Pn: CX
      } = XX;
      const cX = null !== RX && void 0 !== RX ? RX : (0, oX.b)().gameNameWithVariation;
      (0, fX.C)(cX) && ((0, LX.j)(), (0, AX.cb)((() => {
        console.log("Received matchmaking order from game server to game", RX), (0, nX.k)("inGameReplay"), (0, iX.navigatePreserveSearch)((0, aX.b)(cX, null !== CX && void 0 !== CX ? CX : void 0))
      }), "video_start"))
    }
  },
  40822: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX
    });
    var fX = CX(27),
      aX = CX(2206);

    function nX(XX) {
      var RX, CX;
      const nX = (0, aX.s)(null !== (RX = null === (CX = aX.A.toggleFreeCam) || void 0 === CX ? void 0 : CX[0]) && void 0 !== RX ? RX : null);
      fX.j.ed("showBottomMessage", {
        message: `Free Camera ${XX?"Enabled":"Disabled"}${nX?` - Press ${nX} to toggle`:""}`,
        timeoutLength: 2e3,
        type: "Warning"
      })
    }
  },
  40612: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => cX,
      e: () => iX,
      f: () => LX,
      h: () => dX
    });
    var fX = CX(2140),
      aX = CX(27),
      nX = CX(1503),
      AX = CX(1344);
    const oX = new Map;

    function iX(XX, RX) {
      aX.j.ed("newUiRequest", {
        id: XX,
        clientParameters: RX
      }, !0)
    }

    function LX(XX) {
      aX.j.ed("removeUiRequest", XX, !0);
      const RX = oX.get(XX);
      RX && (RX.tearDownNotification(), oX.delete(XX))
    }

    function cX() {
      aX.j.ed("clearUiRequests");
      for (const XX of oX.values()) XX.tearDownNotification();
      oX.clear()
    }

    function dX(XX, RX, CX, aX) {
      const iX = "string" === typeof RX ? {
          translationKey: RX
        } : RX,
        LX = nX.NotificationProvider.showPromptPopup({
          title: iX.translationKey,
          textOpts: {
            title: (0, AX.h)(iX.params, fX.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: CX,
          unlockPointerKey: "uiRequestPopup"
        });
      oX.set(XX, LX), LX.getResult().then((RX => {
        oX.delete(XX), "notificationTornDown" !== RX && aX(RX)
      }))
    }
  },
  41388: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => dX,
      g: () => hX
    });
    var fX = CX(210),
      aX = CX(41392);
    const nX = 20;

    function AX(XX) {
      return XX.map(Math.floor).join(" ")
    }

    function oX(XX) {
      return null === XX.amount || 1 === XX.amount ? XX.name : `${XX.amount} ${XX.name}`
    }
    var iX = CX(41400),
      LX = CX(2165),
      cX = CX(1459);

    function dX(XX, RX) {
      if (!XX) return iX.c;
      const CX = XX.playerFeet();
      if (!CX) return "The player isn't in the world yet, so no blocks can be seen.";
      const nX = fX.d.Ud,
        AX = (0, aX.l)(null !== RX && void 0 !== RX ? RX : CX, nX),
        oX = XX.chunkBlocks(AX);
      return oX ? (0, aX.d)(AX, nX, ((RX, CX, fX) => {
        const aX = oX(RX, CX, fX);
        return 0 === aX ? null : XX.blockName(aX).split("|")[0]
      }), CX) : `The chunk from ${AX.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${CX.map(Math.floor).join(" ")}.`
    }

    function hX(XX) {
      var RX, CX, fX;
      if (!XX) return iX.f;
      const aX = XX.playerFeet();
      if (!aX) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: dX,
        heldSlot: hX
      } = XX.inventory();
      return function(XX) {
        const RX = [];
        null !== XX.game && RX.push(`Game: ${XX.game}.`);
        const CX = null === XX.health ? "" : `, health ${Math.round(XX.health)}${null===XX.maxHealth?"":` of ${Math.round(XX.maxHealth)}`}`;
        RX.push(`The player (the creator) stands at ${AX(XX.position)}${CX}, ${XX.creative?"in":"not in"} creative mode.`);
        const fX = XX.slots[XX.heldSlot];
        RX.push(fX ? `Holding (slot ${XX.heldSlot}): ${oX(fX)}.` : `Holding nothing (slot ${XX.heldSlot} is empty).`);
        const aX = XX.slots.flatMap(((XX, RX) => XX ? [`slot ${RX}: ${oX(XX)}`] : []));
        RX.push(aX.length > 0 ? `Inventory: ${aX.join(", ")}.` : "Inventory: empty.");
        const iX = RX => Math.hypot(RX.position[0] - XX.position[0], RX.position[1] - XX.position[1], RX.position[2] - XX.position[2]),
          LX = [...XX.nearby].sort(((XX, RX) => iX(XX) - iX(RX)));
        if (0 === LX.length) RX.push("No other players or mobs are near enough to see.");
        else {
          RX.push("Near them, nearest first:");
          for (const XX of LX.slice(0, nX)) {
            const CX = "player" === XX.kind ? `player "${XX.name||"?"}"` : XX.name && XX.name !== XX.kind ? `${XX.kind} "${XX.name}"` : XX.kind,
              fX = Math.round(iX(XX));
            RX.push(`- ${CX} at ${AX(XX.position)}, ${fX} block${1===fX?"":"s"} away`)
          }
          LX.length > nX && RX.push(`- and ${LX.length-nX} more further away`)
        }
        return XX.droppedItems > 0 && RX.push(`${XX.droppedItems} dropped item${1===XX.droppedItems?" is":"s are"} on the ground nearby.`), RX.join("\n")
      }({
        game: null !== (RX = (0, cX.b)().gameNameWithVariation) && void 0 !== RX ? RX : null,
        position: aX,
        health: null !== (CX = LX.d.get("_health")) && void 0 !== CX ? CX : null,
        maxHealth: null !== (fX = LX.d.get("_totalMaxHealth")) && void 0 !== fX ? fX : null,
        creative: !0 === LX.d.get("creative"),
        heldSlot: hX,
        slots: dX,
        nearby: XX.nearby(),
        droppedItems: XX.droppedItems()
      })
    }
  },
  43017: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      attachPlayGameSources: () => sf,
      playGameSources: () => Hf
    });
    var fX = CX(2140),
      aX = CX(42870),
      nX = CX(5525),
      AX = CX(42566),
      oX = CX(42998),
      iX = CX(41368),
      LX = CX(27),
      cX = CX(5538),
      dX = CX(5536),
      hX = CX(42603),
      PX = CX(42630),
      GX = CX(43020),
      NX = CX(42611);
    (0, NX.n)(cX.sc.Chat, (XX => {
      if (XX.payloadKind !== dX.fc.Msgpack) return;
      const RX = function(XX) {
        if (null === XX || "object" !== typeof XX || !("content" in XX)) return null;
        const {
          chatMsgId: RX,
          worldCodeLineId: CX,
          content: fX,
          chatterEId: aX,
          chatterObjectsToReplay: nX
        } = XX;
        return {
          serverChatMsgId: null !== RX && void 0 !== RX ? RX : void 0,
          worldCodeLineId: null !== CX && void 0 !== CX ? CX : void 0,
          content: fX,
          chatterEId: void 0 === aX || null === aX ? void 0 : String(aX),
          chatterObjectsToReplay: nX
        }
      }((0, hX.e)(XX.payload));
      null !== RX && LX.j.ed("chat", RX, !0)
    })), (0, NX.n)(cX.sc.ChatRemoved, (XX => {
      if (XX.payloadKind === dX.fc.Msgpack) {
        const {
          chatMsgId: RX
        } = (0, hX.e)(XX.payload);
        LX.j.ed("chatRemoved", RX, !0)
      }
    }));
    const eX = {
        chatReceived: (0, iX.j)((function(XX) {
          var RX, CX, fX;
          return {
            id: XX,
            name: null !== (RX = GX.g.getName(XX)) && void 0 !== RX ? RX : null,
            local: (0, PX.e)() === XX,
            profileEffect: null !== (CX = null === (fX = (0, GX.j)(XX)) || void 0 === fX ? void 0 : fX.profileEffect) && void 0 !== CX ? CX : null
          }
        })),
        chatRemoved: iX.k
      },
      bX = {
        sendChatMessage(XX) {
          var RX, CX;
          let {
            bA: fX,
            channelName: aX
          } = XX;
          return null !== (RX = null === (CX = (0, AX.h)()) || void 0 === CX ? void 0 : CX.clientApi.sendChat(fX, aX)) && void 0 !== RX && RX
        }
      };
    var QX = CX(210),
      TX = CX(2165),
      uX = CX(42555),
      jX = CX(41360);
    const SX = [0, 0, 0],
      zX = {
        codeBlockClickable(XX) {
          var RX;
          const CX = (0, AX.h)();
          if (null === CX || void 0 === CX || !CX.isSessionLive) return !1;
          const fX = CX.api;
          if (0 !== (uX.v.playerFlags(fX.apiView, 0) & uX.Kd.Crouching)) return !1;
          const aX = fX.queries.directorEntity(fX.localId) >= uX.vb.BYTES ? fX.memoryData(fX.scratch(), uX.vb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === aX) return !1;
          for (let nX = 0; nX < 3; nX++) SX[nX] = uX.vb.feet(aX, 0, nX);
          return SX[1] += uX.vb.eyeHeight(aX, 0), (0, jX.c)(SX, XX, null !== (RX = TX.d.get("blockReach")) && void 0 !== RX ? RX : QX.d.bb)
        }
      },
      WX = {
        clickCodeBlock(XX) {
          var RX;
          null === (RX = (0, AX.h)()) || void 0 === RX || RX.clickCodeBlock(XX)
        }
      };
    var ZX = CX(42581),
      JX = CX(43024),
      pX = CX(1157),
      BX = CX(40636),
      VX = CX(5518),
      MX = CX(42596),
      UX = CX(42575),
      FX = CX(42601);

    function xX(XX) {
      if (null === XX) return null;
      const RX = [];
      for (const CX of XX) {
        const XX = Object.keys(CX)[0];
        if ("IR" === XX) {
          const {
            str: XX,
            style: fX,
            clickableUrl: aX
          } = CX.IR, nX = Object.keys(XX)[0], AX = XX[nX];
          "string" !== nX && "styledEntityName" !== nX && "styledTranslatedText" !== nX || RX.push({
            str: AX,
            style: fX,
            clickableUrl: aX
          })
        } else RX.push(CX[XX])
      }
      return RX
    }
    const yX = {
      screenPos(XX) {
        var RX, CX;
        return null !== (RX = null === (CX = (0, AX.h)()) || void 0 === CX ? void 0 : CX.renderFrame.projectWorldPosToScreenPos(XX)) && void 0 !== RX ? RX : {
          x: 0,
          y: 0
        }
      }
    };
    let kX = !1;

    function mX() {
      kX || (kX = !0, (0, NX.n)(cX.sc.ProgressBarUpdate, (XX => {
        const RX = (0, FX.i)(XX);
        (0, FX.b)(RX) && LX.j.ed("progressBarUpdate", RX, !0)
      })), (0, NX.n)(MX.t, (XX => {
        const RX = (0, FX.f)(MX.t, XX);
        RX && LX.j.ed("middleScreenBarInitiate", {
          duration: RX.bn,
          Qn: RX.Qn,
          horizBarRemOffset: RX.Tn
        }, !0)
      })), (0, NX.n)(cX.sc.RemoveMiddleScreenBar, (() => {
        LX.j.ed("middleScreenBarRemove")
      })), (0, NX.n)(MX.eb, (XX => {
        const RX = (0, FX.f)(MX.eb, XX);
        if (RX) {
          var CX;
          const XX = RX.UR ? null === (CX = (0, AX.h)()) || void 0 === CX ? void 0 : CX.renderFrame.projectDirectionToScreenPos(RX.UR) : void 0;
          LX.j.ed("sendHitmarker", {
            MR: RX.MR,
            screenPos: XX
          }, !0)
        }
      })), (0, NX.n)(MX.hb, (XX => {
        const RX = (0, FX.f)(MX.hb, XX);
        if (RX) {
          const {
            id: XX,
            position: CX,
            style: fX,
            DR: aX,
            sR: nX
          } = RX;
          LX.j.ed("setDirectionArrow", {
            id: XX,
            position: CX,
            style: fX,
            text: xX(aX),
            sR: nX
          }, !0)
        }
      })), (0, NX.n)(MX.f, (XX => {
        const RX = (0, FX.f)(MX.f, XX);
        RX && LX.j.ed("clearDirectionArrow", {
          id: RX.id
        }, !0)
      })), (0, NX.n)(MX.l, (XX => {
        const RX = (0, FX.f)(MX.l, XX);
        RX && LX.j.ed("flyingMiddleMessage", {
          content: xX(RX.tn),
          rn: RX.rn,
          XA: RX.XA
        }, !0)
      })), (0, NX.n)(cX.sc.WorldVariation, (XX => {
        const RX = (0, FX.i)(XX);
        if ("string" === typeof RX) {
          const XX = RX === pX.e ? null : {
            message: `Currently loaded as variation: ${RX}`,
            type: "Warning"
          };
          LX.j.ed("showPermanentBottomMessage", XX, !0)
        }
      })), (0, NX.n)(MX.G, (XX => {
        const RX = (0, FX.f)(MX.G, XX);
        RX && function(XX, RX) {
          const {
            type: CX,
            params: fX
          } = (0, BX.e)(RX), aX = {
            ...fX
          };
          for (const nX of BX.c) aX[nX] && (aX[nX] = xX(aX[nX]));
          VX.d.queueQTE(XX, CX, aX).getResult().then((RX => {
            var CX;
            "boolean" === typeof RX && (null === (CX = (0, AX.h)()) || void 0 === CX || CX.send(UX.e.QteResponse, {
              qteId: XX,
              qteResponse: RX
            }))
          }))
        }(RX.id, RX.un)
      })), (0, NX.n)(MX.W, (XX => {
        const RX = (0, FX.f)(MX.W, XX);
        "number" === typeof RX && VX.d.cancelQTE(RX)
      })), (0, NX.h)((() => {
        VX.d.reset()
      })), (0, NX.l)((() => {
        VX.d.reset()
      })), (0, NX.n)(cX.sc.EditItemCraftingRecipes, (XX => {
        const RX = (0, FX.i)(XX);
        (0, FX.b)(RX) && LX.j.ed("craftingRecipesEdited", {
          itemName: RX.craftingRecipeItemName,
          recipesForItem: RX.recipesForItem
        })
      })), (0, NX.n)(MX.S, (XX => {
        const RX = (0, FX.f)(MX.S, XX);
        RX && LX.j.ed("craftingRecipesEdited", {
          itemName: RX.RR,
          recipesForItem: []
        })
      })))
    }
    var vX = CX(23);
    const KX = [{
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

    function qX(XX) {
      return uX.v.playerFlags(XX.api.apiView, 0)
    }
    const lX = {
        freeCamera: (0, PX.b)((XX => () => {
          const RX = XX.isSessionLive && 0 !== (qX(XX) & uX.Kd.FreeCamMoves),
            CX = XX.freeCameraAllowed() && null === vX.d.get("scriptedCameraFacing");
          return KX[(CX ? 2 : 0) + (RX ? 1 : 0)]
        }), KX[0], (XX => (0, nX.s)(XX)))
      },
      YX = {
        setFreeCameraMovesFly: XX => {
          var RX;
          null === (RX = (0, AX.h)()) || void 0 === RX || RX.setFreeCameraMovesFly(XX)
        }
      },
      DX = {
        freeCameraPos: () => {
          const XX = (0, AX.h)();
          return null !== XX && void 0 !== XX && XX.isSessionLive && XX.renderFrame.hasView && 0 !== (qX(XX) & uX.Kd.FreeCam) ? XX.renderFrame.cameraPosition : null
        }
      };
    var IX = CX(40822);
    let wX = !1,
      HX = !1;

    function sX() {
      const XX = (0, AX.h)();
      if (null === XX || void 0 === XX || !XX.isSessionLive) return void(wX = !1);
      const RX = 0 !== (uX.v.playerFlags(XX.api.apiView, 0) & uX.Kd.FreeCam);
      RX !== wX && (wX = RX, (0, IX.e)(RX))
    }
    var OX = CX(395),
      gX = CX(38496),
      EX = CX(2183);
    var tX = CX(43033),
      rX = CX(42624);
    const XR = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let RR = "off";

    function CR(XX) {
      var RX;
      return null === XX ? null : {
        label: null !== (RX = (0, tX.e)(XX, "interactionPrompt")) && void 0 !== RX ? RX : null
      }
    }
    const fR = new Map([
      [uX.zc.Open, {
        label: iX.d.open
      }],
      [uX.zc.Close, {
        label: iX.d.close
      }],
      [uX.zc.Milk, {
        label: iX.d.milk
      }],
      [uX.zc.Shear, {
        label: iX.d.shear
      }],
      [uX.zc.Tame, {
        label: iX.d.tame
      }],
      [uX.zc.Feed, {
        label: iX.d.feed
      }],
      [uX.zc.Ride, {
        label: iX.d.ride
      }]
    ]);
    class aR {
      constructor() {
        this.target = XR, this.eo = uX.$c, this.optionName = null, this.pickaxe = new iX.b
      }
      read(XX) {
        var RX;
        const CX = uX.v.targetBlockId(XX.api.apiView, 0);
        CX !== this.eo && (this.eo = CX, this.optionName = CX === uX.$c ? null : `${XX.tables.getMetaInfo(CX).rootName}CrosshairText`);
        const fX = null === this.optionName ? null : null !== (RX = XX.tables.getClientOption(this.optionName)) && void 0 !== RX ? RX : null;
        this.pickaxe.update(function(XX, RX) {
          var CX, fX, aX;
          if (0 === (uX.v.playerFlags(XX.api.apiView, 0) & uX.Kd.Breaking) || RX === uX.$c || 0 === RX) return null;
          const {
            tables: nX
          } = XX;
          if (!0 === nX.getClientOption("creative")) return null;
          const AX = nX.nameOfId(RX),
            oX = null === (CX = XX.items.ii()) || void 0 === CX ? void 0 : CX.name,
            iX = null !== (fX = nX.getItemStat(AX, "harvestLevel")) && void 0 !== fX ? fX : 0;
          return (0, OX.Zc)({
            blockHarvestType: nX.getDefaultItemStat(AX, "harvestType"),
            blockHarvestLevel: nX.getDefaultItemStat(AX, "harvestLevel"),
            harvestLevel: iX,
            heldToolType: void 0 === oX ? void 0 : nX.getDefaultItemStat(oX, "harvests"),
            heldToolLevel: void 0 === oX ? void 0 : nX.getDefaultItemStat(oX, "level")
          }) && null !== (aX = gX.v[iX]) && void 0 !== aX ? aX : null
        }(XX, CX)), XX.watchPromptPick(RR);
        const aX = "touch" === RR ? function(XX) {
          var RX;
          const CX = XX.interactLabel;
          return CX === uX.zc.Entity ? CR(XX.promptEntity) : CX === uX.zc.TameWith ? {
            label: (0, iX.t)(XX.tables.nameOfId(XX.interactIcon))
          } : null !== (RX = fR.get(CX)) && void 0 !== RX ? RX : null
        }(XX) : CR(XX.promptEntity);
        return this.target = (0, EX.r)(this.target, {
          interactPrompt: aX,
          blockText: fX,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let nR = null;
    const AR = {
      current: () => {
        var XX, RX;
        return null !== (XX = null === (RX = nR) || void 0 === RX ? void 0 : RX.target) && void 0 !== XX ? XX : XR
      },
      watch: XX => {
        const RX = new aR;
        nR = RX;
        const CX = (0, PX.h)((CX => {
          let fX = RX.read(CX);
          XX(fX);
          const aX = (0, nX.w)((() => {
            const aX = RX.read(CX);
            aX !== fX && (fX = aX, XX(aX))
          }));
          return () => {
            aX(), CX.watchPromptPick("off")
          }
        }));
        return () => {
          CX(), nR === RX && (nR = null)
        }
      }
    };
    let oR = 0,
      iR = 0;
    const LR = {
        health: iX.o,
        aura: iX.h,
        hotbar: rX.d.states.hotbar,
        heldItemAim: rX.d.states.heldItemAim,
        crouching: (0, PX.b)((XX => function(XX) {
          const RX = () => 0 !== (uX.v.playerFlags(XX.apiView, 0) & uX.Kd.Crouching);
          return {
            current: RX,
            watch(XX) {
              let CX = RX();
              return (0, nX.s)((() => {
                const fX = RX();
                fX !== CX && (CX = fX, XX(fX))
              }))
            }
          }
        }(XX.api).current), !1, (XX => (0, nX.s)(XX))),
        flight: (0, PX.b)((XX => () => function(XX) {
          const RX = uX.v.playerFlags(XX.apiView, 0);
          return (0, iX.n)(0 !== (RX & uX.Kd.CanFly), 0 !== (RX & uX.Kd.Flying))
        }(XX.api)), (0, iX.n)(!1, !1), (XX => (0, nX.s)(XX))),
        gliderBoostFuel: (0, PX.b)((XX => () => uX.v.gliderBoostFuel(XX.api.apiView, 0)), 0, (XX => (0, nX.s)(XX))),
        crosshairTarget: AR
      },
      cR = {
        hotbarSlotRequested: rX.d.events.hotbarSlotRequested,
        hotbarScrolled: rX.d.events.hotbarScrolled,
        numberKeyPressed: rX.d.events.numberKeyPressed,
        shotDamageToShow: (0, iX.s)((XX => !0 === (0, tX.e)(XX, "showDamageAmounts")))
      },
      dR = {
        selectHotbarSlot: rX.d.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: XX => {
          RR = XX
        }
      },
      hR = {
        momentumFrac: function() {
          var XX, RX, CX;
          const fX = (0, AX.h)(),
            aX = performance.now(),
            nX = null === fX || void 0 === fX || null === (XX = fX.items.ii()) || void 0 === XX || null === (RX = XX.attributes) || void 0 === RX || null === (CX = RX.customAttributes) || void 0 === CX ? void 0 : CX.enchantments;
          return oR = null !== fX && null !== nX && void 0 !== nX && nX.Momentum ? 0 !== (uX.v.playerFlags(fX.api.apiView, 0) & uX.Kd.Breaking) ? Math.max(0, uX.v.momentumFrac(fX.api.apiView, 0)) : Math.max(0, oR - (aX - iR) / 1500) : 0, iR = aX, oR
        }
      };
    var PR = CX(42561);
    const GR = {
      lobbyManage(XX) {
        var RX;
        null === (RX = (0, AX.h)()) || void 0 === RX || RX.send(UX.e.LobbyManage, XX)
      }
    };
    var NR = CX(1329),
      eR = CX(38018),
      bR = CX(9985),
      QR = CX(1803),
      TR = CX(3440),
      uR = CX(5542);
    let jR = !1;

    function SR(XX) {
      jR = XX
    }

    function zR() {
      "inGame" !== vX.d.get("gameState") || (0, QR.s)() || LX.j.ed("ctrlCrouchWithoutFullscreen")
    }
    let WR = !1;
    const ZR = {
        OpenEmoteWheel: () => {
          SR(!0), WR = !0, queueMicrotask((() => {
            WR && (WR = !1, LX.j.ed("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          LX.j.ed("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, eR.d)() || LX.j.ed("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, eR.d)() || LX.j.ed("XKeyPressed")
        },
        CtrlCrouch: zR,
        "primary-fire": () => {
          LX.j.ed("mouseState", {
            Pi: NR.c.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          LX.j.ed("mouseState", {
            Pi: NR.c.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          LX.j.ed("mouseState", {
            Pi: NR.c.TouchDownLong,
            isDown: !0
          })
        }
      },
      JR = {
        OpenEmoteWheel: () => {
          SR(!1), WR ? (WR = !1, (0, bR.e)() || LX.j.ed("requestEmoteWheelHoldOpen")) : LX.j.ed("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: zR,
        "primary-fire": () => {
          LX.j.ed("mouseState", {
            Pi: NR.c.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          LX.j.ed("mouseState", {
            Pi: NR.c.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          LX.j.ed("mouseState", {
            Pi: NR.c.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let pR = !1;

    function BR() {
      pR || (pR = !0, (0, uR.k)((XX => {
        if ((0, aX.d)()) return;
        const RX = (0, uR.i)(XX) ? "primary-fire" : XX.action;
        var CX;
        if (XX.down) {
          if (0 === (XX.flags & TR.e.Synthetic)) {
            var fX;
            null === (fX = ZR[RX]) || void 0 === fX || fX.call(ZR)
          }
        } else null === (CX = JR[RX]) || void 0 === CX || CX.call(JR)
      })))
    }
    var VR = CX(381),
      MR = CX(104),
      UR = CX(34),
      FR = CX(42897),
      xR = CX(1459),
      yR = CX(3453);
    let kR = !1;
    const mR = {
      sendCodeCollab(XX) {
        var RX;
        null === (RX = (0, AX.h)()) || void 0 === RX || RX.send(UX.e.CodeCollab, (0, UX.n)(XX), (0, yR.i)(XX))
      }
    };
    var vR = CX(40719),
      KR = CX(9893);
    let qR = null,
      lR = !1,
      YR = null;

    function DR() {
      return "inGame" === vX.d.get("gameState") && !(0, eR.d)()
    }
    const IR = {
        OpenInventory: XX => {
          (0, QR.A)(XX, "inventory", (0, PR.m)())
        },
        OpenShop: XX => {
          qR && DR() && (0, QR.y)(XX, VR.p.SHOP, !qR.shopIsEmpty(TX.d.get("shopInfo")))
        },
        OpenLobbyLeaderboard: XX => {
          var RX, CX;
          DR() && (0, QR.D)(XX, (0, vR.b)({
            lobbyLeaderboardInfo: TX.d.get("lobbyLeaderboardInfo"),
            lobbyManage: TX.d.get("lobbyManage")
          }), null !== (RX = null === (CX = qR) || void 0 === CX ? void 0 : CX.getClientGameLeaderboardKey()) && void 0 !== RX ? RX : null)
        },
        OpenTasksAndLeaderboard: XX => {
          var RX;
          const CX = null === (RX = qR) || void 0 === RX ? void 0 : RX.getClientGameMapKey();
          CX ? (0, QR.F)(XX, !0, CX) : (0, QR.A)(XX, "retentionFeatures", !(!TX.d.get("_tasks") && !TX.d.get("_availableLeaderboards")))
        },
        OpenInviteLink: XX => {
          (0, QR.A)(XX, "inviteLink", MR.featureFlags.canUseInviteLinks)
        },
        OpenCodeEditor: XX => {
          DR() && function(XX) {
            const RX = (0, AX.h)(),
              CX = null !== RX && void 0 !== RX && RX.isSessionLive ? RX.api : null,
              fX = CX ? CX.iW(CX.localId) : null;
            (0, QR.F)(XX, null !== fX && (0, yR.e)((0, xR.b)()), (() => {
              (0, yR.m)(fX)
            }))
          }(XX)
        },
        HideUi: () => {
          LX.j.ed("showUi", !1)
        }
      },
      wR = {
        HideUi: () => {
          LX.j.ed("showUi", !0)
        }
      };

    function HR() {
      lR || (lR = !0, CX.e(183).then((() => CX(64746))).then((XX => {
        qR = XX
      }), (XX => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", XX)
      })), (0, FR.C)((XX => {
        XX || !(0, FR.h)() || (0, MR.isMobile)() || !UR.k.getItem("disableFullscreen") || (0, QR.p)() || vX.d.set({
          openEverythingMenuName: VR.p.SETTINGS
        })
      })), (0, uR.k)((XX => {
        let {
          action: RX,
          down: CX,
          press: fX
        } = XX;
        var nX, AX;
        (0, aX.d)() || (CX ? null === (nX = IR[RX]) || void 0 === nX || nX.call(IR, function(XX) {
          var RX;
          if (0 === XX || (null === (RX = YR) || void 0 === RX ? void 0 : RX.press) !== XX) {
            const RX = {
              press: XX,
              event: (0, KR.c)("inputAction")
            };
            YR = RX, queueMicrotask((() => {
              YR === RX && (YR = null)
            }))
          }
          return YR.event
        }(fX)) : null === (AX = wR[RX]) || void 0 === AX || AX.call(wR))
      })))
    }
    var sR = CX(40630),
      OR = CX(40617),
      gR = CX(40612);
    const ER = {
      completeTask(XX) {
        var RX;
        null === (RX = (0, AX.h)()) || void 0 === RX || RX.send(UX.e.CompleteTask, (0, UX.p)(XX))
      },
      setServerCookie(XX) {
        var RX;
        let {
          key: CX,
          value: fX
        } = XX;
        null === (RX = (0, AX.h)()) || void 0 === RX || RX.send(UX.e.GeneralCookieSet, (0, UX.u)({
          Uc: CX,
          Fc: fX
        }))
      },
      answerUiRequest(XX) {
        var RX;
        let {
          id: CX,
          Wc: fX
        } = XX;
        null === (RX = (0, AX.h)()) || void 0 === RX || RX.send(UX.e.UiRequestResp, (0, UX.U)({
          zA: CX,
          WA: fX,
          ZA: 5
        }))
      },
      chooseRewardedAd(XX) {
        var RX;
        let {
          id: CX,
          Wc: fX
        } = XX;
        null === (RX = (0, AX.h)()) || void 0 === RX || RX.send(UX.e.UiRequestResponded, (0, UX.Q)({
          id: CX,
          Wc: fX
        }))
      },
      requestLeaderboard(XX) {
        var RX;
        let {
          category: CX,
          timeframe: fX,
          seeTop: aX
        } = XX;
        null === (RX = (0, AX.h)()) || void 0 === RX || RX.send(UX.e.LeaderboardRequest, {
          category: CX,
          timeframe: fX,
          seeTop: aX
        })
      }
    };
    let tR = !1;
    const rR = QX.d.Gb / 2,
      XC = [rR, -rR, -rR, -rR, rR, rR, -rR, rR],
      RC = [0, 0, 0];

    function CC(XX, RX, CX) {
      for (let fX = 0; fX < XX.length; fX += 2)
        if (XX[fX] === RX && XX[fX + 1] === CX) return !0;
      return !1
    }
    const fC = {
      blocksStandingOn: function() {
        const XX = (0, AX.h)();
        if (null === XX) return [];
        const {
          api: RX,
          chunks: CX,
          tables: fX
        } = XX;
        if (!RX.readPosition(RX.localId, RC)) return [];
        const [aX, nX, oX] = RC, iX = Math.ceil(nX) - 1, LX = [], cX = [];
        for (let AX = 0; AX < XC.length; AX += 2) {
          const XX = aX + XC[AX],
            RX = oX + XC[AX + 1];
          if (Number.isInteger(XX) || Number.isInteger(RX)) continue;
          const nX = Math.floor(XX),
            dX = Math.floor(RX);
          if (CC(cX, nX, dX)) continue;
          const hX = CX.eo(nX, iX, dX);
          fX.isSolidBlockId(hX) && (cX.push(nX, dX), LX.push(fX.nameOfId(hX)))
        }
        return LX
      },
      dropAhead: function() {
        const XX = (0, AX.h)();
        return null !== XX && 0 !== (uX.v.playerFlags(XX.api.apiView, 0) & uX.Kd.DropAhead)
      }
    };
    var aC = CX(38416),
      nC = CX(40694),
      AC = CX(1503),
      oC = CX(42637);
    const iC = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      LC = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function cC() {
      const XX = new Set;
      return {
        add: RX => (XX.add(RX), () => {
          XX.delete(RX)
        }),
        fire() {
          for (const RX of XX) RX()
        }
      }
    }
    const dC = Object.freeze([]);

    function hC(XX, RX) {
      let CX, {
        rereads: fX,
        followLocalId: aX
      } = RX;
      const AX = () => (CX = (0, EX.r)(CX, XX()), CX);
      return {
        current: AX,
        watch(XX) {
          const RX = (0, GX.e)((RX => {
            fX(RX) && XX(AX())
          }));
          if (!aX) return RX;
          let CX = (0, PX.e)();
          const oX = (0, nX.w)((() => {
            const RX = (0, PX.e)();
            RX !== CX && (CX = RX, XX(AX()))
          }));
          return () => {
            RX(), oX()
          }
        }
      }
    }
    const PC = {
        players: hC((function() {
          const XX = GX.g.ids(),
            RX = {};
          for (const nX of XX) {
            var CX, fX, aX;
            RX[nX] = {
              name: null !== (CX = GX.g.getName(nX)) && void 0 !== CX ? CX : null,
              ranks: null !== (fX = GX.g.getSetting(nX, "ranks")) && void 0 !== fX ? fX : dC,
              cosmetics: null !== (aX = (0, GX.j)(nX)) && void 0 !== aX ? aX : null
            }
          }
          return {
            ids: XX,
            byId: RX,
            localId: (0, PX.e)()
          }
        }), {
          rereads: XX => "roster" !== XX.kind || XX.members || XX.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: hC((function() {
          const XX = {};
          for (const aX of GX.g.ids()) {
            var RX, CX, fX;
            XX[aX] = {
              colour: null !== (RX = GX.g.getSetting(aX, "colorInLobbyLeaderboard")) && void 0 !== RX ? RX : null,
              values: null !== (CX = GX.g.getSetting(aX, "lobbyLeaderboardValues")) && void 0 !== CX ? CX : null,
              tags: null !== (fX = GX.g.getSetting(aX, "lobbyLeaderboardTags")) && void 0 !== fX ? fX : null
            }
          }
          return XX
        }), {
          rereads: function(XX) {
            if ("roster" !== XX.kind) return "reset" === XX.kind;
            const {
              members: RX,
              settings: CX
            } = XX;
            return RX || CX.has("colorInLobbyLeaderboard") || CX.has("lobbyLeaderboardValues") || CX.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      GC = {
        cosmeticsUpdated: {
          watch: XX => (0, GX.e)((RX => {
            if ("cosmetics" !== RX.kind) return;
            const CX = (0, PX.e)();
            XX(RX.updates.map((XX => {
              let {
                na: RX,
                Aa: fX,
                oa: aX
              } = XX;
              return {
                local: RX === CX,
                Aa: fX,
                oa: aX
              }
            })))
          }))
        }
      };
    var NC = CX(4035),
      eC = CX(1926),
      bC = CX(723),
      QC = CX(42953);
    let TC = !1,
      uC = null;
    const jC = {
      setShopOpen(XX) {
        var RX;
        null === (RX = (0, AX.h)()) || void 0 === RX || RX.send(UX.e.ShopMenuChanged, (0, UX.K)(XX))
      },
      buyShopItem(XX) {
        var RX;
        let {
          categoryKey: CX,
          itemKey: fX,
          userInput: aX
        } = XX;
        null === (RX = (0, AX.h)()) || void 0 === RX || RX.send(UX.e.ItemBought, {
          categoryKey: CX,
          itemKey: fX,
          shopVersion: TX.d.get("_shopVersion"),
          userInput: aX
        })
      }
    };
    let SC = !1;
    var zC = CX(5555);
    const WC = TR.v.LookFrozen | TR.v.ClicksSuppressed;

    function ZC(XX, RX) {
      var CX;
      null !== (CX = (0, AX.h)()) && void 0 !== CX && CX.send(XX, RX) || console.warn(`[bloxd-wasm-client] message ${XX} not sent: no live game or the core's command ring is full`)
    }(0, NX.n)(MX.jb, (XX => {
      const RX = (0, FX.f)(MX.jb, XX);
      void 0 !== RX && LX.j.ed("setDiscordReportKey", RX)
    }));
    const JC = {
      ignorePlayer(XX) {
        ZC(UX.e.IgnoreUser, (0, UX.y)({
          jc: XX
        }))
      },
      reportPlayer(XX) {
        let {
          playerId: RX,
          chatMsgId: CX,
          contextChatMsgIds: fX,
          policy: aX,
          details: nX
        } = XX;
        ZC(UX.e.UserReport, (0, UX.fb)({
          Ec: RX,
          tc: CX,
          policy: aX,
          bo: nX,
          rc: fX
        }))
      },
      reportWorldCodeChat(XX) {
        let {
          chatMsgId: RX,
          policy: CX,
          details: fX
        } = XX;
        ZC(UX.e.UserReport, (0, UX.fb)({
          Ec: "",
          tc: RX,
          policy: CX,
          bo: fX,
          rc: []
        }))
      },
      requestDiscordReportKey(XX) {
        ZC(UX.e.ReqDiscordReportKey, (0, UX.G)(XX))
      },
      reportLobbyOrGame(XX) {
        let {
          target: RX,
          policy: CX,
          details: fX
        } = XX;
        "customGame" === RX ? ZC(UX.e.CustomGameReport, (0, UX.t)({
          policy: CX,
          bo: fX
        })) : ZC(UX.e.LobbyReport, (0, UX.B)({
          policy: CX,
          bo: fX
        }))
      },
      updateMyCosmetic(XX) {
        ZC(UX.e.UpdateMyCosmetic, (0, UX.cb)(XX))
      },
      holdEmoteWheel(XX) {
        !XX || jR ? (0, zC.l)(WC, XX ? WC : 0) : LX.j.ed("requestEmoteWheelHoldRelease")
      }
    };
    var pC = CX(43036),
      BC = CX(5691),
      VC = CX(41383);
    const MC = [0, 0, 0],
      UC = [0, 0, 0],
      FC = [0, 0, 0],
      xC = {
        blockAtViewPoint(XX) {
          let {
            x: RX,
            y: CX
          } = XX;
          const fX = (0, AX.h)();
          if (null === fX || void 0 === fX || !fX.renderFrame.hasView) return null;
          const {
            renderFrame: aX,
            clientApi: nX,
            api: oX
          } = fX;
          let iX = 0;
          return (0, VC.i)(((XX, RX, CX) => (iX = nX.getBlockId(XX, RX, CX), 0 !== iX)), aX.cameraPosition, (0, VC.l)((XX => uX.v.viewProj(oX.apiView, 0, XX)), RX, CX, MC), VC.e, UC, FC) ? {
            pos: [UC[0], UC[1], UC[2]],
            normal: [FC[0], FC[1], FC[2]],
            name: (0, BC.g)(iX)
          } : null
        }
      },
      yC = {
        setBlockHighlight(XX) {
          var RX;
          null === (RX = (0, AX.h)()) || void 0 === RX || RX.setBlockHighlight(XX)
        }
      };
    var kC = CX(2150),
      mC = CX(42947),
      vC = CX(43041),
      KC = CX(2195),
      qC = CX(37918),
      lC = CX(266);
    const YC = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      DC = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * YC.fallbackRem,
        asked: new Set
      },
      IC = 2e3,
      wC = 4;
    let HC = [],
      sC = !1,
      OC = !1,
      gC = !1;
    const EC = new Set,
      tC = [];
    let rC = 0,
      Xf = null;

    function Rf() {
      return sC && (0, qC.h)()
    }

    function Cf() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fX.gameBridge.latest("inventory");
      if (gC && !OC) {
        for (const CX of XX.player) {
          var RX;
          if (null !== CX) ff(null !== (RX = CX.icon) && void 0 !== RX ? RX : CX.name, YC)
        }
        for (const XX of [...uX.L, ...HC]) ff(XX, DC);
        nf()
      }
    }

    function ff(XX, RX) {
      RX.asked.has(XX) || EC.has(XX) || ("model" === fX.gameBridge.lookup("itemIcon", XX).kind ? (RX.asked.add(XX), tC.push({
        name: XX,
        slot: RX
      })) : EC.add(XX))
    }

    function af(XX) {
      HC = XX, Cf()
    }

    function nf() {
      !gC || OC || null !== Xf || 0 === tC.length || rC >= wC || (Xf = (0, lC.c)((() => {
        Xf = null;
        const XX = tC.shift();
        void 0 !== XX && gC && (rC++, async function(XX, RX) {
          var CX, aX;
          if (await (0, qC.l)(), !gC) return void RX.asked.delete(XX);
          if (!(0, qC.h)()) return void(OC = !0);
          const nX = window.devicePixelRatio,
            AX = null !== (CX = null === (aX = document.querySelector(RX.icon)) || void 0 === aX ? void 0 : aX.getBoundingClientRect().width) && void 0 !== CX ? CX : 0,
            oX = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            iX = Math.round((AX > 0 ? AX : RX.fallbackRem * oX) * nX);
          try {
            await fX.gameBridge.query("blockIcon", {
              name: XX,
              size: iX,
              lineWidth: (0, KC.c)(nX)
            }) || RX.asked.delete(XX)
          } catch {
            RX.asked.delete(XX)
          }
        }(XX.name, XX.slot).finally((() => {
          rC--, nf()
        })), nf())
      }), {
        timeoutMs: IC
      }))
    }
    var Af = CX(5188),
      of = CX(5152),
      Lf = CX(43047),
      df = CX(4511),
      hf = CX(4515);
    let Pf = null,
      Gf = null;

    function Nf(XX) {
      const RX = XX.startsWith(hf.o),
        [CX, fX = CX, aX = CX] = (RX ? XX.slice(hf.o.length) : XX).split(hf.k);
      return {
        top: CX,
        left: fX,
        right: aX,
        half: RX
      }
    }

    function ef(XX) {
      const RX = null === Pf ? void 0 : (0, df.e)(XX),
        CX = void 0 === RX ? 0 : Pf.codes[RX];
      return 0 === CX ? void 0 : Pf.pool[CX - 1]
    }
    var bf = CX(4504),
      Qf = CX(5142),
      Tf = CX(5180),
      uf = CX(37730),
      jf = CX(37732);
    const Sf = "item:";
    let zf = null,
      Wf = null,
      Zf = null,
      Jf = null,
      pf = !1,
      Bf = !1;

    function Vf() {
      return Bf || (Bf = !0, (0, Tf.h)().then((XX => {
        XX && (0, kC.e)()
      }))), Zf ??= Promise.all([(0, bf.h)(), (Gf ??= CX.e(1).then((() => CX(64758))).then((XX => {
        let {
          BLOCK_FACE_RUNS: RX,
          BLOCK_FACES: CX,
          MAX_FACE_ITEM_ID: fX
        } = XX;
        Pf = {
          codes: (0, hf.G)(RX, fX + 1),
          pool: CX.split(hf.x).map(Nf)
        }
      }), (XX => {
        throw Gf = null, XX
      })), Gf), (0, jf.e)(), CX.e(225).then((() => CX(35503)))]).then((XX => {
        let [, , RX, CX] = XX;
        RX.followBundledTextures(), zf = RX, Wf = CX, (0, kC.e)()
      }), (XX => {
        Zf = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", XX)
      })), Zf
    }

    function Mf(XX) {
      var RX, CX;
      return null !== (RX = null === (CX = (0, uf.h)()) || void 0 === CX ? void 0 : CX.textureUrl(XX)) && void 0 !== RX ? RX : zf.itemSpriteUrl(XX)
    }

    function Uf(XX) {
      var RX, CX;
      return null !== (RX = null === (CX = (0, uf.h)()) || void 0 === CX ? void 0 : CX.textureUrl(XX)) && void 0 !== RX ? RX : zf.blockTextureUrl(XX)
    }

    function Ff(XX) {
      var RX;
      return null !== (RX = (0, bf.d)(XX)) && void 0 !== RX ? RX : XX
    }

    function xf(XX, RX) {
      var CX, fX, aX;
      return null !== (CX = null !== (fX = null !== (aX = Uf(XX)) && void 0 !== aX ? aX : null === RX || void 0 === RX ? void 0 : RX.rotated[XX]) && void 0 !== fX ? fX : null === RX || void 0 === RX ? void 0 : RX.animated[XX]) && void 0 !== CX ? CX : zf.notFoundUrl()
    }

    function yf(XX) {
      return void 0 !== (0, df.e)(XX) ? XX : /^[1-9][0-9]*$/.test(XX) ? (0, df.h)(Number(XX)) : void 0
    }

    function kf(XX) {
      var RX;
      if (XX.startsWith(Sf)) {
        var CX;
        const RX = (0, bf.d)(XX.slice(5));
        return null !== (CX = void 0 === RX ? null : Mf(RX)) && void 0 !== CX ? CX : zf.notFoundUrl()
      }
      return null !== (RX = zf.particleUrl(XX)) && void 0 !== RX ? RX : zf.notFoundUrl()
    }

    function mf(XX, RX) {
      return "StairsBlock" === XX ? XX : RX ? "SlabBlock" : "CubeBlock"
    }
    const vf = {
        async blockIcon(XX) {
          var RX;
          let {
            name: fX,
            size: aX,
            lineWidth: nX
          } = XX;
          await Vf();
          const AX = null !== (RX = yf(fX)) && void 0 !== RX ? RX : fX,
            oX = (0, Tf.c)(AX, aX, nX);
          if (null !== oX) return oX;
          const iX = ef(AX),
            LX = (0, df.e)(AX),
            cX = void 0 === LX || null === Wf ? void 0 : Wf.itemTypeNameOf(LX);
          if (null === zf || void 0 === iX) return "";
          const dX = [iX.top, iX.left, iX.right].some((XX => null === Uf(XX))),
            hX = dX ? await (Jf ??= CX.e(235).then((() => CX(35613))).then((XX => (pf && (pf = !1, (0, kC.e)()), {
              rotated: XX.rotatedBlockTextures,
              animated: XX.animatedBlockTextures
            })), (XX => (Jf = null, pf = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", XX), null))), Jf) : null;
          if (dX && null === hX) return "";
          const PX = {
              top: xf(iX.top, hX),
              left: xf(iX.left, hX),
              right: xf(iX.right, hX),
              itemType: mf(cX, iX.half)
            },
            GX = (0, uf.g)(),
            NX = 0 === GX ? AX : `${AX}#${GX}`;
          return (await (0, Qf.c)()).drawBlockIconUrl(NX, aX, nX, (() => PX))
        }
      },
      Kf = {
        itemIcon: function(XX) {
          var RX, CX, aX, nX;
          if (null === zf) return Vf(), fX.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(XX);
          if ((0, of.g)(XX)) return {
            kind: "icon",
            url: null !== (CX = null !== (aX = null === (nX = (0, uf.h)()) || void 0 === nX ? void 0 : nX.textureUrl(XX)) && void 0 !== aX ? aX : zf.ingameIconUrl(XX)) && void 0 !== CX ? CX : zf.notFoundUrl()
          };
          if (XX.startsWith(of.b)) return {
            kind: "icon",
            url: kf(XX.slice(of.b.length))
          };
          if (0 === (0, df.l)()) return (0, Lf.e)(), fX.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(XX);
          const AX = null !== (RX = yf(XX)) && void 0 !== RX ? RX : XX,
            oX = (0, df.e)(AX),
            iX = void 0 === oX ? void 0 : Wf.itemTypeNameOf(oX);
          if (void 0 !== ef(AX)) return {
            kind: "drawnBlock"
          };
          const LX = function(XX) {
            var RX;
            return null !== (RX = Mf(Ff(XX))) && void 0 !== RX ? RX : zf.notFoundUrl()
          }(AX);
          if ((0, Tf.g)(AX) && ! function(XX) {
              const RX = (0, uf.h)();
              return null !== RX && (null !== RX.textureUrl(Ff(XX)) || (0, Tf.b)(XX).some((XX => null !== RX.modelUrl(XX))))
            }(AX)) return {
            kind: "model",
            url: LX,
            drawn: (0, Tf.f)(AX)
          };
          if ("Gun" === iX) return {
            kind: "gun",
            url: LX
          };
          if (void 0 !== oX && "GrayscaleArmour" === Wf.itemTypeOf(oX) || Object.hasOwn(Af.d, AX)) {
            var cX;
            const RX = null !== (cX = (0, Af.f)(XX)) && void 0 !== cX ? cX : (0, Af.f)(AX);
            if (RX) return {
              kind: "item",
              url: LX,
              tint: RX
            }
          }
          return {
            kind: "item",
            url: LX
          }
        },
        hasIcon: function(XX) {
          return void 0 !== yf(XX) || (0, of.g)(XX) || XX.startsWith(of.b)
        },
        isItemName: function(XX) {
          return void 0 !== yf(XX)
        }
      };

    function qf() {
      (0, fX.installPageSources)({
        commands: {
          ...fX.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: mC.m,
          prewarmCreativeIcons: af
        },
        queries: vf,
        lookups: {
          ...fX.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...Kf,
          pW: mC.e,
          drawCallStats: vC.d,
          iconsDrawAhead: Rf
        }
      }), (0, kC.e)(), Vf(), sC || (sC = !0, LX.j.subscribe("gameJoined", (() => {
        var XX;
        gC = !1, null === (XX = Xf) || void 0 === XX || XX(), Xf = null;
        for (const {
            name: RX,
            slot: CX
          }
          of tC.splice(0)) CX.asked.delete(RX)
      })), LX.j.subscribe("gamePlayable", (() => {
        gC = !0, Cf()
      })), fX.gameBridge.subscribe("inventory", Cf), fX.gameBridge.subscribe("itemIconsVersion", (() => {
        EC.clear(), Cf()
      })))
    }
    var lf = CX(671),
      Yf = CX(41388);

    function Df(XX) {
      if (null === XX || void 0 === XX || !XX.isCoreRunning) return null;
      const {
        api: RX,
        chunks: CX,
        items: fX,
        tables: aX
      } = XX;
      return {
        playerFeet() {
          const XX = RX.iW(RX.localId);
          return null !== XX && void 0 !== XX && XX.every(Number.isFinite) ? XX : null
        },
        chunkBlocks: XX => CX.isLoaded(XX[0], XX[1], XX[2]) ? (XX, RX, fX) => CX.eo(XX, RX, fX) : null,
        blockName: XX => aX.nameOfId(XX),
        inventory: () => ({
          slots: fX.playerItems().map((XX => XX ? {
            name: XX.name,
            amount: XX.amount
          } : null)),
          heldSlot: fX.selectedSlot
        }),
        nearby() {
          const CX = [];
          for (let aX = 0; aX < RX.idStr.length; aX++) {
            var fX;
            const nX = RX.idStr[aX],
              AX = RX.serverIds[aX],
              oX = RX.kinds[aX];
            if (null === nX || RX.isLocal(AX) || oX >>> uX.d !== uX.s.Lifeform) continue;
            const iX = RX.iW(AX),
              LX = lf.l[oX & uX.g];
            iX && void 0 !== LX && CX.push({
              kind: "Player" === LX ? "player" : LX,
              name: null !== (fX = XX.clientApi.getEntityName(nX)) && void 0 !== fX ? fX : null,
              position: iX
            })
          }
          return CX
        },
        droppedItems() {
          let XX = 0;
          for (let CX = 0; CX < RX.idStr.length; CX++) null !== RX.idStr[CX] && RX.kinds[CX] >>> uX.d === uX.s.Item && XX++;
          return XX
        }
      }
    }
    const If = {
        worldCodeAiChunk: XX => Promise.resolve((0, Yf.d)(Df((0, AX.h)()), XX)),
        worldCodeAiGameState: () => Promise.resolve((0, Yf.g)(Df((0, AX.h)())))
      },
      wf = function(XX) {
        const RX = cC(),
          fX = cC(),
          aX = new Set,
          nX = new Set,
          AX = () => {
            var RX, CX;
            return null !== (RX = null === (CX = XX.runtime()) || void 0 === CX ? void 0 : CX.currentViewer) && void 0 !== RX ? RX : null
          };
        let oX = null,
          iX = null;
        const cX = (XX, RX) => ({
            current: XX,
            watch(CX) {
              let fX = XX();
              return RX.add((() => {
                const RX = XX();
                RX !== fX && (fX = RX, CX(RX))
              }))
            }
          }),
          hX = XX => ({
            watch: RX => (XX.add(RX), () => {
              XX.delete(RX)
            })
          }),
          PX = XX => {
            const RX = AX(),
              CX = null === RX || void 0 === RX ? void 0 : RX.view;
            RX && CX && RX.seek(Math.max(0, Math.min(CX.totalTicks - 1, CX.Id + XX * dX.Bd)))
          },
          GX = {
            replay: cX((() => {
              var XX;
              const RX = AX(),
                CX = null !== (XX = null === RX || void 0 === RX ? void 0 : RX.view) && void 0 !== XX ? XX : null;
              return null === RX || null === CX || CX.state === dX.od.None ? (oX = null, null) : (oX = (0, EX.r)(oX, {
                id: RX.id,
                Id: CX.Id,
                totalTicks: CX.totalTicks,
                mF: dX.Bd,
                playing: CX.state === dX.od.Playing,
                speed: CX.speed,
                cameraMode: CX.cameraMode,
                freecam: "freecam" === CX.cameraMode
              }), oX)
            }), RX),
            replayEdits: cX((() => {
              var XX;
              const RX = AX(),
                CX = null !== (XX = null === RX || void 0 === RX ? void 0 : RX.view) && void 0 !== XX ? XX : null;
              return null === RX || null === CX || CX.state === dX.od.None ? (iX = null, null) : (iX = (0, EX.r)(iX, {
                cameraKeyframes: [...RX.keyframes],
                playbackMark: CX.mark,
                fileName: RX.fileName,
                unsavedChanges: RX.unsavedChanges,
                suggestSaveAs: RX.suggestSaveAs
              }), iX)
            }), RX),
            replayRecorder: cX((() => {
              var RX, CX;
              return null !== (RX = null === (CX = XX.runtime()) || void 0 === CX ? void 0 : CX.recorder.current) && void 0 !== RX ? RX : oC.e.states.replayRecorder.current()
            }), fX),
            replayVideoExporting: {
              current: nC.d,
              watch: XX => (0, LX.m)("replayViewer|videoExportChanged", (() => {
                XX((0, nC.d)())
              }))
            }
          },
          NX = {
            replayUiActionRequested: hX(nX),
            replayViewerRequested: hX(aX)
          },
          eX = XX => {
            for (const RX of aX) RX(XX)
          },
          bX = () => {
            var fX;
            !0 === (null === (fX = AX()) || void 0 === fX ? void 0 : fX.isOpen) && Promise.all([CX.e(113), CX.e(79)]).then((() => CX(64748))).then((CX => {
              let {
                startWasmReplayVideoExport: fX
              } = CX;
              return fX({
                viewer: AX,
                canvas: () => {
                  var RX, CX;
                  return null !== (RX = null === (CX = XX.canvas) || void 0 === CX ? void 0 : CX.call(XX)) && void 0 !== RX ? RX : null
                },
                watchViewer: RX.add,
                requestViewer: eX
              })
            }), (XX => {
              console.error("Couldn't load the video export", XX), AC.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((XX => {
              console.error("The video export failed", XX)
            }))
          },
          QX = {
            replayAction(XX) {
              if ((0, nC.d)()) return;
              const RX = AX();
              switch (XX) {
                case "replaySkipBack":
                  PX(-1);
                  break;
                case "replaySkipForward":
                  PX(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== RX && void 0 !== RX && RX.view && RX.setSpeed((0, aC.l)(RX.view.speed, "replaySpeedUp" === XX ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === RX || void 0 === RX || RX.addKeyframe()
              }
            },
            setReplayPlaying(XX) {
              var RX, CX;
              (0, nC.d)() || (XX ? null === (RX = AX()) || void 0 === RX || RX.play() : null === (CX = AX()) || void 0 === CX || CX.pause())
            },
            seekReplay(XX) {
              var RX;
              let {
                Id: CX,
                ignorePlaybackMark: fX
              } = XX;
              null === (RX = AX()) || void 0 === RX || RX.seek(CX, null !== fX && void 0 !== fX && fX)
            },
            setReplayCameraMode(XX) {
              var RX;
              null === (RX = AX()) || void 0 === RX || RX.setCameraMode(XX)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(XX) {
              var RX;
              null === (RX = AX()) || void 0 === RX || RX.setKeyframe(XX)
            },
            moveReplayCameraKeyframe(XX) {
              var RX;
              let {
                from: CX,
                to: fX
              } = XX;
              null === (RX = AX()) || void 0 === RX || RX.moveKeyframe(CX, fX)
            },
            deleteReplayCameraKeyframes(XX) {
              var RX;
              let {
                start: CX,
                end: fX
              } = XX;
              null === (RX = AX()) || void 0 === RX || RX.deleteKeyframes(CX, fX)
            },
            setReplayPlaybackMark(XX) {
              var RX;
              null === (RX = AX()) || void 0 === RX || RX.setMark(XX)
            },
            cropReplay(XX) {
              var RX, CX;
              let {
                start: fX,
                end: aX
              } = XX;
              return !(0, nC.d)() && (null !== (RX = null === (CX = AX()) || void 0 === CX ? void 0 : CX.crop(fX, aX)) && void 0 !== RX && RX)
            },
            holdReplayForShaderPackFailure(XX) {
              const RX = AX();
              RX && (RX.holdForShaderPackFailure(), function(XX) {
                CX.e(138).then((() => CX(40862))).then((RX => {
                  let {
                    shaderPackPage: CX
                  } = RX;
                  CX.block(XX)
                })).catch((XX => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", XX)
                }))
              }(XX))
            },
            exportReplayVideo() {
              bX()
            },
            toggleRecording() {
              var RX;
              null === (RX = XX.runtime()) || void 0 === RX || RX.recorder.toggleRecording()
            },
            saveClip() {
              var RX;
              null === (RX = XX.runtime()) || void 0 === RX || RX.recorder.saveClip()
            },
            setRecorderPrefs(RX) {
              var CX;
              let {
                clipping: fX,
                clipSeconds: aX
              } = RX;
              null === (CX = XX.runtime()) || void 0 === CX || CX.recorder.setPrefs(fX, aX)
            },
            setReplayViewerOpen(RX) {
              var CX;
              (0, eR.h)(RX) && (null === (CX = XX.runtime()) || void 0 === CX || CX.recorder.viewerShown(RX))
            },
            recordFlyingMiddleText(RX) {
              var CX;
              let {
                content: fX,
                rn: aX,
                angle: nX,
                XA: AX
              } = RX;
              null === (CX = XX.runtime()) || void 0 === CX || CX.recorder.recordFlyingText(JSON.stringify(fX), aX, nX, AX)
            },
            dragReplayCamera(RX) {
              var CX;
              let {
                dx: fX,
                dy: aX
              } = RX;
              null === (CX = XX.freecam()) || void 0 === CX || CX.drag(fX, aX)
            },
            moveReplayFreecam(RX) {
              var CX;
              null === (CX = XX.freecam()) || void 0 === CX || CX.move(RX)
            },
            holdReplayFreecamVertical(RX) {
              var CX;
              let {
                action: fX,
                ii: aX
              } = RX;
              null === (CX = XX.freecam()) || void 0 === CX || CX.holdVertical(fX, aX)
            }
          },
          TX = XX => {
            var RX;
            const CX = AX(),
              fX = null !== (RX = null === CX || void 0 === CX ? void 0 : CX.view) && void 0 !== RX ? RX : null;
            iC.has(XX) ? (XX => {
              for (const RX of nX) RX(XX)
            })(XX) : LC.has(XX) ? QX.replayAction(XX) : "replayPlayPause" === XX ? CX && fX && fX.state !== dX.od.None && QX.setReplayPlaying(fX.state !== dX.od.Playing) : "replayChangeCameraMode" === XX ? null === CX || void 0 === CX || CX.cycleCameraMode() : "replayExit" === XX ? !0 === (null === CX || void 0 === CX ? void 0 : CX.inPlayback) && (0, xR.g)("/") : "replayExportVideo" === XX && bX()
          };
        let uX = !1;
        return {
          states: GX,
          events: NX,
          commands: QX,
          lookups: {
            replayCamera() {
              var RX, CX, fX;
              return !0 !== (null === (RX = AX()) || void 0 === RX ? void 0 : RX.isOpen) ? null : null !== (CX = null === (fX = XX.cameraView) || void 0 === fX ? void 0 : fX.call(XX)) && void 0 !== CX ? CX : null
            },
            leaveGameReloadsPage() {
              var XX;
              return !0 === (null === (XX = AX()) || void 0 === XX ? void 0 : XX.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var XX;
              const CX = !0 === (null === (XX = AX()) || void 0 === XX ? void 0 : XX.inPlayback);
              CX !== uX && (uX = CX, LX.j.ed("connectedGameChanged")), RX.fire()
            },
            recorderChanged: fX.fire,
            keyDown: XX => {
              var RX;
              switch (XX) {
                case "recordGame":
                  return void QX.toggleRecording();
                case "recordClip":
                  return void((0, eR.d)() || QX.saveClip())
              }(0, nC.d)() || ("replayViewerOpen" !== XX ? XX.startsWith("replay") && ((0, eR.d)() || !0 === (null === (RX = AX()) || void 0 === RX ? void 0 : RX.inPlayback)) && TX(XX) : eX("toggle"))
            }
          }
        }
      }({
        runtime: aX.l,
        cameraView: () => {
          var XX;
          const RX = null === (XX = (0, AX.h)()) || void 0 === XX ? void 0 : XX.renderFrame;
          if (!RX) return null;
          const [CX, fX, aX] = RX.cameraPosition, [nX, oX, iX] = RX.cameraDirection;
          return {
            position: [CX, fX, aX],
            direction: [nX, oX, iX]
          }
        },
        canvas: () => {
          var XX, RX, CX;
          return null !== (XX = null === (RX = (CX = (0, nX.D)()).canvas) || void 0 === RX ? void 0 : RX.call(CX)) && void 0 !== XX ? XX : null
        },
        freecam: aX.j
      }),
      Hf = {
        states: {
          ...LR,
          ...PR.l,
          ...wf.states,
          ...PC,
          ...lX
        },
        events: {
          ...cR,
          ...eX,
          ...PR.g,
          ...JX.e,
          ...pC.g,
          ...wf.events,
          ...GC,
          ...ZX.k
        },
        commands: {
          ...WX,
          ...dR,
          ...bX,
          ...PR.d,
          ...ER,
          ...JC,
          ...ZX.h,
          ...mR,
          ...wf.commands,
          ...jC,
          ...YX,
          ...yC,
          ...GR
        },
        queries: {
          ...PR.k,
          ...If
        },
        lookups: {
          ...hR,
          ...yX,
          ...pC.h,
          ...wf.lookups,
          ...zX,
          ...fC,
          ...xC,
          ...DX
        }
      };

    function sf() {
      (0, oX.d)(NX.q), (0, aX.m)(wf.feed), (0, JX.h)(), tR || (tR = !0, (0, NX.n)(MX.j, (XX => {
        const RX = (0, FX.f)(MX.j, XX);
        "string" === typeof RX && Promise.resolve().then((() => CX(4858))).then((XX => {
          let {
            onCosmeticPackGranted: CX
          } = XX;
          CX(RX)
        }))
      })), (0, NX.n)(MX.gb, (XX => {
        const RX = (0, FX.f)(MX.gb, XX);
        "number" === typeof RX && LX.j.ed("serverUpdating", Date.now() + RX, !0)
      })), (0, NX.n)(MX.D, (XX => {
        const RX = (0, FX.f)(MX.D, XX);
        if ((0, FX.b)(RX)) {
          const {
            hn: XX,
            Pn: CX
          } = RX;
          (0, OR.b)({
            hn: "string" === typeof XX ? XX : null,
            Pn: "string" === typeof CX ? CX : null
          })
        }
      })), (0, NX.n)(cX.sc.NewUiRequest, (XX => {
        const RX = (0, FX.i)(XX);
        (0, FX.b)(RX) && "number" === typeof RX.id && (0, FX.b)(RX.clientParameters) && (0, gR.e)(RX.id, RX.clientParameters)
      })), (0, NX.n)(MX._, (XX => {
        const RX = (0, FX.f)(MX._, XX);
        "number" === typeof RX && (0, gR.f)(RX)
      })), (0, NX.l)(gR.d), (0, NX.n)(cX.sc.UiRequestPopup, (XX => {
        const RX = (0, FX.i)(XX);
        if ((0, FX.b)(RX) && "number" === typeof RX.id && ("string" === typeof RX.text || (0, FX.b)(RX.text) && "string" === typeof RX.text.translationKey)) {
          const XX = RX.id;
          (0, gR.h)(XX, RX.text, !0 === RX.destructive, (RX => {
            ER.answerUiRequest({
              id: XX,
              Wc: RX
            })
          }))
        }
      })), (0, NX.n)(cX.sc.TopRightHelper, (XX => {
        const RX = (0, FX.i)(XX);
        void 0 !== RX && LX.j.ed("TopRightHelper", RX, !0)
      })), (0, NX.n)(cX.sc.TaskProgress, (XX => {
        const RX = (0, FX.i)(XX);
        (0, FX.b)(RX) && "string" === typeof RX.taskId && "number" === typeof RX.progress && (0, sR.e)({
          taskId: RX.taskId,
          progress: RX.progress
        })
      }))), SC || (SC = !0, (0, NX.n)(MX.n, (XX => {
        const RX = (0, FX.f)(MX.n, XX);
        (0, FX.b)(RX) && LX.j.ed("showShopFromServer", {
          toggle: RX.BR,
          VR: RX.VR
        }, !0)
      })), (0, NX.n)(cX.sc.OverShopInfo, (XX => {
        const RX = (0, FX.i)(XX);
        (0, FX.b)(RX) && LX.j.ed("overShopInfo", RX.info, !0)
      })), (0, NX.n)(cX.sc.ShowShopTutorial, (() => {
        LX.j.ed("showShopTutorial", null, !0)
      }))), TC || (TC = !0, (0, NX.h)((() => {
        var XX;
        (0, NC.resetLeaveEvents)(), null === (XX = uC) || void 0 === XX || XX(), uC = (0, NX.d)() ? (0, bC.onVisitSessionGameServerConnected)(NX.d) : null, (0, NX.d)() || LX.j.pT()
      })), (0, NX.n)(cX.sc.SetCookie, (XX => {
        const RX = (0, FX.i)(XX),
          CX = (0, xR.b)().gameNameWithVariation;
        (0, FX.b)(RX) && "string" === typeof RX.key && null !== CX && (0, eC.setCookie)(CX, RX.key, RX.value)
      })), (0, NX.n)(cX.sc.LeaveValues, (XX => {
        const RX = (0, FX.i)(XX);
        if ((0, FX.b)(RX) && "string" === typeof RX.leaveEventType) {
          const {
            leaveEventType: XX,
            category: CX,
            subCategory: fX,
            value: aX
          } = RX;
          (0, NC.updateLeaveValue)({
            leaveEventType: XX,
            category: CX,
            subCategory: fX,
            value: aX
          })
        }
      })), (0, NX.n)(cX.sc.CustomAnalyticsEvent, (XX => {
        const RX = (0, FX.i)(XX);
        if ((0, FX.b)(RX) && "string" === typeof RX.cat1) {
          const {
            cat1: XX,
            cat2: CX,
            cat3: fX,
            value: aX
          } = RX;
          (0, NC.logCustomAnalyticsEvent)({
            cat1: XX,
            cat2: CX,
            cat3: fX,
            value: aX
          })
        }
      })), (0, NX.n)(cX.sc.ProgressionEvent, (XX => {
        const RX = (0, FX.i)(XX);
        if ((0, FX.b)(RX)) {
          const {
            type: XX,
            location1: CX,
            location2: fX,
            location3: aX,
            score: nX
          } = RX;
          (0, NC.logProgressionEvent)({
            type: XX,
            location1: CX,
            location2: fX,
            location3: aX,
            score: nX
          })
        }
      })), (0, NX.n)(cX.sc.ResourceEvent, (XX => {
        const RX = (0, FX.i)(XX);
        if ((0, FX.b)(RX)) {
          const {
            type: XX,
            resourceType: CX,
            amount: fX,
            category: aX,
            itemName: nX
          } = RX;
          (0, NC.logResourceEvent)({
            type: XX,
            resourceType: CX,
            amount: fX,
            category: aX,
            itemName: nX
          })
        }
      })), (0, NX.n)(cX.sc.LeaderboardResponse, (XX => {
        const RX = (0, FX.i)(XX);
        if ((0, FX.b)(RX)) {
          const {
            category: XX,
            timeframe: CX,
            data: fX
          } = RX;
          LX.j.ed("leaderboardResponse", {
            category: XX,
            timeframe: CX,
            data: fX
          })
        }
      })), (0, NX.n)(MX.x, (XX => {
        const RX = (0, FX.f)(MX.x, XX);
        "string" === typeof RX && (0, QC.c)(XX.conn, RX)
      })), (0, NX.n)(MX.z, (XX => {
        const RX = (0, FX.f)(MX.z, XX);
        "string" === typeof RX && console.error(`[logErrorToConsole]: ${RX}`)
      }))), mX(), (0, pC.b)(), kR || (kR = !0, (0, NX.n)(MX.g, (XX => {
        const RX = (0, FX.f)(MX.g, XX);
        void 0 !== RX && (0, yR.p)(RX)
      }))), HR(), BR(), HX || (HX = !0, (0, nX.s)(sX)), fX.gameBridge.attach(Hf), qf()
    }
  },
  37732: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => AX,
      e: () => oX
    });
    var fX = CX(37735);
    let aX = null,
      nX = null;

    function AX() {
      return aX ??= CX.e(74).then((() => CX(43215))).catch((XX => {
        throw aX = null, XX
      })), aX
    }

    function oX() {
      return nX ??= Promise.all([AX(), (0, fX.h)()]).then((XX => {
        let [RX] = XX;
        return RX
      }), (XX => {
        throw nX = null, XX
      })), nX
    }
  },
  37920: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX
    });
    const fX = {
      wait: function(XX) {
        return new Promise((RX => {
          setTimeout(RX, XX)
        }))
      },
      stallMs: 2e4
    };
    class aX {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fX;
        this.url = XX, this.options = RX, this.timing = CX, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = XX
      }
      ready() {
        if (null === this.fetched) {
          const XX = new AbortController;
          this.fetchAbort = XX, this.fetched = this.fetchWithRetries(XX.signal).then((RX => (this.fetchAbort === XX && (this.fetchAbort = null), RX)))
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
      async fetchWithRetries(XX) {
        for (let RX = 0;; RX++) {
          const CX = new URL(this.url);
          if (RX > 0 && CX.searchParams.set("cache-bust", `${Date.now()}-${RX}`), await this.fetchWhole(CX, XX)) return this.scriptUrl = CX, !0;
          if (RX >= 3 || XX.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** RX), XX.aborted) return !1
        }
      }
      async fetchWhole(XX, RX) {
        const CX = new AbortController;
        let fX;
        const aX = () => {
            clearTimeout(fX), fX = setTimeout((() => {
              CX.abort()
            }), this.timing.stallMs)
          },
          nX = () => {
            CX.abort()
          };
        RX.addEventListener("abort", nX, {
          once: !0
        }), aX();
        try {
          var AX;
          const RX = await fetch(XX, {
            signal: CX.signal
          });
          if (!RX.ok) return !1;
          const fX = null === (AX = RX.body) || void 0 === AX ? void 0 : AX.getReader();
          if (!fX) return !1;
          for (;;) {
            const {
              done: XX
            } = await fX.read();
            if (XX) return !0;
            aX()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(fX), RX.removeEventListener("abort", nX)
        }
      }
    }
  },
  38513: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX
    });
    const fX = {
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
  40636: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX,
      e: () => aX
    });
    const fX = ["description", "label"];

    function aX(XX) {
      const RX = XX.type;
      return {
        type: RX,
        params: XX[RX]
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);