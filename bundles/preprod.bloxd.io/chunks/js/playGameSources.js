export const id = 60;
export const ids = [60];
export const modules = {
  43917: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => lP,
      d: () => sP,
      e: () => fP
    });
    const AP = 6e3;

    function fP(PP, JP) {
      return [Math.floor(PP[0] / JP) * JP, Math.floor(PP[1] / JP) * JP, Math.floor(PP[2] / JP) * JP]
    }

    function sP(PP) {
      const JP = (null !== PP && void 0 !== PP ? PP : "").match(/-?\d+(?:\.\d+)?/g);
      return JP && JP.length >= 3 ? [Number(JP[0]), Number(JP[1]), Number(JP[2])] : null
    }

    function SP(PP, JP) {
      return PP === JP ? String(PP) : `${PP}-${JP}`
    }

    function GP(PP, JP, RP, AP) {
      const fP = [];
      let sP = new Map;
      for (let SP = PP[2]; SP < PP[2] + JP; SP++) {
        const GP = new Map;
        let lP = PP[0];
        for (; lP < PP[0] + JP;) {
          const fP = AP(lP, RP, SP);
          let wP = lP;
          for (; wP + 1 < PP[0] + JP && AP(wP + 1, RP, SP) === fP;) wP++;
          if (null !== fP) {
            const PP = `${lP} ${wP} ${fP}`,
              JP = sP.get(PP);
            JP ? (JP.z1 = SP, sP.delete(PP), GP.set(PP, JP)) : GP.set(PP, {
              x0: lP,
              x1: wP,
              z0: SP,
              z1: SP,
              name: fP
            })
          }
          lP = wP + 1
        }
        fP.push(...sP.values()), sP = GP
      }
      return fP.push(...sP.values()), fP.sort(((PP, JP) => PP.z0 - JP.z0 || PP.x0 - JP.x0)).map((PP => `x${SP(PP.x0,PP.x1)} z${SP(PP.z0,PP.z1)} ${PP.name}`))
    }

    function lP(PP, JP, RP, fP) {
      let sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : AP;
      const lP = [PP[0] + JP - 1, PP[1] + JP - 1, PP[2] + JP - 1],
        wP = null !== fP && fP.every(((JP, RP) => Math.floor(JP) >= PP[RP] && Math.floor(JP) <= lP[RP])),
        IP = [`The chunk from ${PP.join(" ")} to ${lP.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== fP && IP.push(`The player's feet are at ${fP.map(Math.floor).join(" ")}, ${wP?"in this chunk":"outside this chunk"}.`);
      const gP = [];
      for (let AP = PP[1]; AP <= lP[1]; AP++) {
        const fP = GP(PP, JP, AP, RP).join("; "),
          sP = gP[gP.length - 1];
        (null === sP || void 0 === sP ? void 0 : sP.boxes) === fP ? sP.to = AP : gP.push({
          from: AP,
          to: AP,
          boxes: fP
        })
      }
      const jP = gP.filter((PP => "" !== PP.boxes));
      0 === jP.length && IP.push("It is all air.");
      let vP = IP.join("\n").length;
      for (const AP of jP) {
        const PP = `y${SP(AP.from,AP.to)}: ${AP.boxes}`;
        if (vP += PP.length + 1, vP > sP) {
          IP.push(`Cut short: the layers from y${AP.from} up aren't shown, as there are too many blocks.`);
          break
        }
        IP.push(PP)
      }
      return IP.join("\n")
    }
  },
  11146: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fP
    });
    var AP = RP(16);

    function fP() {
      return !AP.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  40817: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP,
      f: () => sP,
      g: () => fP
    });
    const AP = [.25, .5, 1, 2, 4, 8, 16];

    function fP(PP, JP) {
      const RP = AP;
      let fP = RP.indexOf(PP);
      return -1 === fP && (fP = RP.findIndex((JP => JP >= PP)), -1 === fP && (fP = RP.length - 1)), "up" === JP ? RP[Math.min(fP + 1, RP.length - 1)] : RP[Math.max(fP - 1, 0)]
    }

    function sP(PP) {
      return PP <= AP[0]
    }

    function SP(PP) {
      return PP >= AP[AP.length - 1]
    }
  },
  43148: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP,
      e: () => SP
    });
    var AP = RP(23);
    let fP = !1;

    function sP() {
      return fP
    }

    function SP(PP) {
      fP !== PP && (fP = PP, AP.m.lg("replayViewer|videoExportChanged"))
    }
  },
  40203: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      h: () => SP,
      k: () => GP
    });
    let AP = !1;
    const fP = [];

    function sP() {
      return AP
    }

    function SP(PP) {
      if (AP === PP) return !1;
      AP = PP;
      for (const JP of fP) JP();
      return !0
    }

    function GP(PP) {
      fP.push(PP)
    }
  },
  43096: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP
    });
    var AP = RP(23),
      fP = RP(2437);

    function sP(PP) {
      let {
        taskId: JP,
        progress: RP
      } = PP;
      const AP = fP.b.get("_tasks");
      null !== AP && void 0 !== AP && AP[JP] && fP.b.apply({
        _tasks: {
          ...AP,
          [JP]: {
            ...AP[JP],
            progress: RP
          }
        }
      })
    }
    AP.m.subscribe("clientTaskProgress", (PP => {
      sP(PP)
    }))
  },
  11063: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => GP,
      g: () => sP,
      i: () => SP,
      l: () => lP
    });
    var AP = RP(2437);

    function fP() {
      var PP, JP;
      return null !== (PP = null === (JP = AP.b.get("_spectatorHud")) || void 0 === JP ? void 0 : JP.watchingId) && void 0 !== PP ? PP : null
    }

    function sP() {
      return null !== fP()
    }

    function SP(PP) {
      return function() {
        sP() || PP(...arguments)
      }
    }

    function GP(PP, JP) {
      if (null === PP || void 0 === PP) return !1;
      const RP = fP();
      return null === RP ? JP(PP) : `${PP}` === `${RP}`
    }

    function lP(PP) {
      let JP = fP();
      return AP.b.subscribe("_spectatorHud", (() => {
        const RP = fP();
        RP !== JP && (JP = RP, PP(RP))
      }))
    }
  },
  43889: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => zP,
      i: () => xP,
      l: () => gP,
      m: () => vP,
      o: () => yP,
      s: () => IP,
      t: () => lP,
      w: () => jP,
      z: () => LP
    });
    var AP = RP(3884),
      fP = RP(2437);

    function sP(PP) {
      return (0, AP.g)(fP.b.get("_spectatorHud"), PP, fP.b.get(PP))
    }
    var SP = RP(23),
      GP = RP(2449);
    const lP = (0, GP.k)((function() {
        var PP, JP, RP, AP;
        return {
          health: null !== (PP = sP("_health")) && void 0 !== PP ? PP : null,
          maxHealth: null !== (JP = sP("_totalMaxHealth")) && void 0 !== JP ? JP : null,
          shield: null !== (RP = sP("_shield")) && void 0 !== RP ? RP : null,
          maxShield: null !== (AP = sP("maxShield")) && void 0 !== AP ? AP : null
        }
      }), [], (0, GP.j)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      wP = [{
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

    function IP(PP, JP) {
      return wP[(PP ? 2 : 0) + (JP ? 1 : 0)]
    }
    const gP = (0, GP.k)((function() {
      var PP;
      return null !== (PP = sP("_aura")) && void 0 !== PP ? PP : null
    }), [], (0, GP.j)("_aura", "_spectatorHud"));

    function jP(PP) {
      return {
        watch: JP => (0, SP.o)("shotPlayer", (RP => {
          let {
            playerId: AP,
            damage: fP,
            wasCrit: sP,
            distance: SP
          } = RP;
          PP(AP) && JP({
            damage: fP,
            wasCrit: sP,
            distance: SP
          })
        }))
      }
    }

    function vP(PP) {
      return (0, GP.c)("chat", (JP => {
        let {
          serverChatMsgId: RP,
          worldCodeLineId: AP,
          content: fP,
          chatterEId: sP,
          chatterObjectsToReplay: SP
        } = JP;
        return {
          serverChatMsgId: null !== RP && void 0 !== RP ? RP : null,
          worldCodeLineId: null !== AP && void 0 !== AP ? AP : null,
          content: fP,
          author: sP ? PP(sP) : null,
          hiddenFromReplay: !0 === SP
        }
      }))
    }
    const yP = (0, GP.c)("chatRemoved");
    class zP {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const RP = this.shown;
        return PP !== this.needed && (this.needed = PP, this.neededSince = JP, null === PP && (this.shown = null)), this.shown !== this.needed && JP - this.neededSince > 200 && (this.shown = this.needed), this.shown !== RP
      }
    }

    function pP(PP) {
      return [{
        translationKey: `touchKeys:${PP}`
      }]
    }
    const xP = {
      open: pP("open"),
      close: pP("close"),
      milk: pP("milk"),
      shear: pP("shear"),
      tame: pP("tame"),
      feed: pP("feed"),
      ride: pP("ride")
    };

    function LP(PP) {
      return [{
        translationKey: "touchKeys:tameWith"
      }, " ", {
        icon: PP
      }]
    }
  },
  39649: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => GP,
      g: () => SP
    });
    var AP = RP(5448);
    let fP = null,
      sP = null;

    function SP() {
      return sP ??= RP.e(271).then((() => RP(39467))).then((PP => {
        let {
          ITEM_SPRITES: JP,
          ITEM_SPRITES_WITHOUT_FILE: RP,
          ITEM_FILES_WITHOUT_SPRITE: sP
        } = PP;
        fP = function(PP, JP, RP) {
          const fP = new Set,
            sP = (0, AP.y)(JP);
          let SP = 0;
          for (const [AP, GP] of PP.entries()) AP === sP[SP] ? SP++ : fP.add(GP);
          if ("" !== RP)
            for (const GP of RP.split(AP.t)) fP.add(GP);
          return fP
        }(JP.split(AP.t), RP, sP)
      }), (PP => {
        throw sP = null, PP
      })), sP
    }

    function GP(PP) {
      var JP, RP;
      return null !== (JP = null === (RP = fP) || void 0 === RP ? void 0 : RP.has(PP)) && void 0 !== JP && JP
    }
  },
  43907: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP,
      e: () => sP,
      f: () => fP
    });
    const AP = 128;

    function fP(PP, JP, RP, AP) {
      const fP = 2 * JP - 1,
        sP = 1 - 2 * RP,
        SP = PP(0) - fP * PP(3),
        GP = PP(4) - fP * PP(7),
        lP = PP(8) - fP * PP(11),
        wP = PP(1) - sP * PP(3),
        IP = PP(5) - sP * PP(7),
        gP = PP(9) - sP * PP(11);
      AP[0] = GP * gP - lP * IP, AP[1] = lP * wP - SP * gP, AP[2] = SP * IP - GP * wP;
      const jP = AP[0] * PP(3) + AP[1] * PP(7) + AP[2] * PP(11) < 0 ? -1 : 1,
        vP = Math.hypot(AP[0], AP[1], AP[2]) * jP;
      return AP[0] /= vP, AP[1] /= vP, AP[2] /= vP, AP
    }

    function sP(PP, JP, RP, AP, fP, sP) {
      const SP = [Math.floor(JP[0]), Math.floor(JP[1]), Math.floor(JP[2])],
        GP = [0, 0, 0],
        lP = [1 / 0, 1 / 0, 1 / 0],
        wP = [1 / 0, 1 / 0, 1 / 0];
      for (let jP = 0; jP < 3; jP++) GP[jP] = Math.sign(RP[jP]), 0 !== GP[jP] && (wP[jP] = Math.abs(1 / RP[jP]), lP[jP] = (SP[jP] + (GP[jP] > 0 ? 1 : 0) - JP[jP]) / RP[jP]);
      let IP = 0,
        gP = Math.abs(RP[0]) > Math.abs(RP[1]) ? 0 : 1;
      for (Math.abs(RP[2]) > Math.abs(RP[gP]) && (gP = 2); IP <= AP;) {
        if (PP(SP[0], SP[1], SP[2])) return fP[0] = SP[0], fP[1] = SP[1], fP[2] = SP[2], sP[0] = 0, sP[1] = 0, sP[2] = 0, sP[gP] = -GP[gP], !0;
        gP = lP[0] < lP[1] ? 0 : 1, lP[2] < lP[gP] && (gP = 2), IP = lP[gP], SP[gP] += GP[gP], lP[gP] += wP[gP]
      }
      return !1
    }
  },
  36911: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => yP,
      g: () => vP,
      h: () => IP,
      j: () => gP,
      m: () => lP,
      o: () => wP,
      p: () => GP
    });
    var AP = RP(4492),
      fP = RP(23);
    const sP = {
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

    function SP() {
      return (0, AP.h)("frame")
    }

    function GP(PP, JP) {
      if (!SP()) return JP();
      const RP = performance.now();
      try {
        return JP()
      } finally {
        const JP = performance.now() - RP;
        sP[PP] += JP, sP.maxMs = Math.max(sP.maxMs, JP)
      }
    }

    function lP(PP) {
      SP() && (PP ? sP.modelPageDraws++ : sP.pageDraws++)
    }

    function wP() {
      SP() && sP.workerDraws++
    }

    function IP() {
      SP() && sP.workerAskedMs < 0 && (sP.workerAskedMs = performance.now())
    }

    function gP() {
      SP() && sP.workerStartedMs < 0 && (sP.workerStartedMs = performance.now())
    }
    let jP = null;

    function vP() {
      return jP
    }

    function yP() {
      return {
        ...sP
      }
    }
    fP.m.subscribe("gameJoined", (() => {
      SP() && (sP.maxMs = 0, jP = {
        atJoin: yP(),
        joinedMs: performance.now()
      })
    }))
  },
  40099: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => WP,
      i: () => mP,
      m: () => DP,
      q: () => ZP,
      t: () => TP
    });
    var AP = RP(948),
      fP = RP(115);
    const sP = new(RP(39496).d)(new URL(RP.p + RP.u(3), RP.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var SP = RP(1205),
      GP = RP(2774),
      lP = RP(36911);
    const wP = 1e4,
      IP = 3e4;
    let gP = null,
      jP = null,
      vP = null,
      yP = !1,
      zP = 0;
    const pP = new Map;
    let xP = null;
    const LP = new Map,
      HP = new Map;

    function ZP(PP) {
      const JP = new Promise(((JP, RP) => {
        const AP = new Image;
        AP.crossOrigin = "anonymous", AP.fetchPriority = "high", AP.onload = () => {
          JP(AP)
        }, AP.onerror = () => {
          RP(new Error(`A block icon's texture did not load: ${PP.slice(0,100)}`))
        }, AP.src = PP
      }));
      return (0, GP.f)(JP)
    }

    function nP(PP) {
      var JP, RP;
      yP || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${PP}`), yP = !0, null === (JP = gP) || void 0 === JP || JP.terminate(), gP = null, jP = null, LP.clear(), HP.clear();
      for (const AP of pP.values()) AP(null);
      pP.clear(), null === (RP = xP) || void 0 === RP || RP()
    }

    function DP() {
      return null !== jP
    }

    function TP() {
      return (0, lP.h)(), vP ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === AP.e.ios_icon_worker_v1 && (0, fP.isWebKit)()) return;
        try {
          gP = await async function() {
            return await sP.ready(), sP.start()
          }()
        } catch (GP) {
          return void nP(`did not start (${String(GP)})`)
        }
        let PP = () => {};
        const JP = new Promise((JP => {
          PP = JP
        }));
        gP.onmessage = JP => {
          let {
            data: RP
          } = JP;
          if ("started" === RP.type) jP = gP, (0, lP.j)(), PP();
          else if ("failed" === RP.type) nP(`failed a draw (${RP.message})`);
          else {
            var AP;
            const PP = pP.get(RP.id);
            PP && ((0, lP.o)(), PP(RP.url), pP.delete(RP.id)), null === (AP = xP) || void 0 === AP || AP()
          }
        }, gP.onerror = JP => {
          JP.preventDefault(), nP(`stopped (${JP.message||"its script did not load or run"})`), PP()
        };
        const RP = `did not start in ${IP/1e3} s`;
        await (0, SP.k)(JP, IP, RP).catch((() => {
          nP(RP)
        }))
      }(), vP
    }

    function hP() {
      if (null !== xP || 0 === pP.size) return;
      const PP = new Promise((PP => {
          xP = PP
        })),
        JP = `did not answer in ${wP/1e3} s`;
      (0, SP.k)(PP, wP, JP).then((() => {
        xP = null, hP()
      }), (() => {
        xP = null, nP(JP)
      }))
    }

    function aP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      PP.postMessage(JP, RP)
    }

    function YP(PP, JP, RP, AP) {
      let fP = JP.get(RP);
      return void 0 === fP && (fP = AP().then((async JP => {
        let {
          image: RP,
          request: AP
        } = JP;
        try {
          const JP = await createImageBitmap(RP);
          aP(PP, AP(JP), [JP])
        } catch (fP) {
          nP(`could not take an image (${String(fP)})`)
        }
      })), fP.catch((() => {
        JP.get(RP) === fP && JP.delete(RP)
      })), JP.set(RP, fP)), fP
    }
    async function iP(PP, JP) {
      TP();
      const RP = jP;
      if (null === RP) return null;
      if (await PP(RP), jP !== RP) return null;
      const AP = ++zP;
      return new Promise((PP => {
        pP.set(AP, PP), aP(RP, JP(AP)), hP()
      }))
    }

    function WP(PP, JP, RP) {
      return iP((JP => Promise.all([PP.top, PP.left, PP.right].map((PP => function(PP, JP) {
        return YP(PP, LP, JP, (async () => ({
          image: await ZP(JP),
          request: PP => ({
            type: "texture",
            url: JP,
            bitmap: PP
          })
        })))
      }(JP, PP))))), (AP => ({
        type: "draw",
        id: AP,
        ...PP,
        size: JP,
        outlineWidth: RP
      })))
    }

    function mP(PP, JP, RP, AP) {
      return iP((RP => function(PP, JP, RP) {
        return YP(PP, HP, JP, (async () => {
          const {
            texture: PP,
            ...AP
          } = await RP();
          return {
            image: await ZP(PP),
            request: PP => ({
              type: "model",
              name: JP,
              bitmap: PP,
              geometry: AP
            })
          }
        }))
      }(RP, PP, JP)), (JP => ({
        type: "drawModel",
        id: JP,
        name: PP,
        size: RP,
        outlineWidth: AP
      })))
    }
  },
  43884: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP
    });
    var AP = RP(2356);

    function fP(PP, JP, RP) {
      return (0, AP.p)(PP, JP) < RP
    }
  },
  42323: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP,
      e: () => fP
    });
    const AP = 100;
    class fP {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = PP
      }
      read(PP, JP, RP) {
        const AP = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          fP = Math.max(0, this.shown - Math.max(0, PP - AP) / 1500);
        if (JP) {
          PP - this.lastBreakingAt > 200 && (this.breakingSince = PP), this.lastBreakingAt = PP;
          const JP = Math.min(1, Math.max(0, RP));
          this.shown = PP - this.breakingSince < this.settleMs ? Math.min(fP, JP) : JP
        } else this.shown = fP;
        return this.lastReadAt = PP, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  11056: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fP
    });
    var AP = RP(1494);

    function fP(PP, JP) {
      var RP, fP;
      try {
        const RP = (0, AP.d)();
        if ("function" === typeof RP) {
          const AP = new RP(PP, JP);
          if (AP.type === PP) return AP
        }
      } catch {}
      const sP = document.createEvent("Event");
      return sP.initEvent(PP, null !== (RP = null === JP || void 0 === JP ? void 0 : JP.bubbles) && void 0 !== RP && RP, null !== (fP = null === JP || void 0 === JP ? void 0 : JP.cancelable) && void 0 !== fP && fP), sP
    }
  },
  40175: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => jP,
      i: () => IP,
      m: () => vP,
      o: () => gP
    });
    var AP = RP(457),
      fP = RP(1066),
      sP = RP(1075),
      SP = RP(36);
    const GP = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      lP = "playSessionGameNameWithVariation",
      wP = "wasMatchmakePlayer";

    function IP() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP.j;
      (0, sP.h)(PP, GP)
    }

    function gP() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP.j).setItem(wP, !0)
    }

    function jP() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP.j;
      return (0, sP.e)(PP, GP)
    }

    function vP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SP.j;
      const RP = (0, sP.e)(JP, GP),
        IP = function(PP) {
          const JP = PP.getItem(lP);
          return "string" !== typeof JP ? null : JP
        }(JP),
        gP = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP.j).getItem(wP)
        }(JP);
      let jP;
      return jP = null !== RP && null !== IP && (0, sP.f)(JP, GP) && function(PP, JP, RP) {
          const fP = (0, AP.ec)(PP),
            sP = (0, AP.ec)(JP),
            SP = (0, AP.ac)(PP),
            GP = (0, AP.ac)(JP);
          return !(fP !== sP || !RP) || fP === sP && SP === GP
        }(IP, PP, gP) ? RP : (0, fP.d)(), (0, sP.k)(JP, GP, jP), JP.setItem(lP, PP),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP.j).removeItem(wP)
        }(JP), jP
    }
  },
  43083: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => IP
    });
    var AP = RP(433),
      fP = RP(134),
      sP = RP(16),
      SP = RP(1630),
      GP = RP(1637),
      lP = RP(1857),
      wP = RP(40175);

    function IP(PP) {
      let {
        WJ: JP,
        mJ: RP
      } = PP;
      const IP = null !== JP && void 0 !== JP ? JP : (0, GP.c)().gameNameWithVariation;
      (0, AP.L)(IP) && ((0, wP.o)(), (0, SP.S)((() => {
        console.log("Received matchmaking order from game server to game", JP), (0, sP.m)("inGameReplay"), (0, lP.navigatePreserveSearch)((0, fP.d)(IP, null !== RP && void 0 !== RP ? RP : void 0))
      }), "video_start"))
    }
  },
  43263: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP
    });
    var AP = RP(23),
      fP = RP(2378);

    function sP(PP) {
      var JP, RP;
      const sP = (0, fP.m)(null !== (JP = null === (RP = fP.s.toggleFreeCam) || void 0 === RP ? void 0 : RP[0]) && void 0 !== JP ? JP : null);
      AP.m.lg("showBottomMessage", {
        message: `Free Camera ${PP?"Enabled":"Disabled"}${sP?` - Press ${sP} to toggle`:""}`,
        timeoutLength: 2e3,
        type: "Warning"
      })
    }
  },
  43079: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => IP,
      d: () => lP,
      h: () => wP,
      k: () => gP
    });
    var AP = RP(2404),
      fP = RP(23),
      sP = RP(1658),
      SP = RP(1500);
    const GP = new Map;

    function lP(PP, JP) {
      fP.m.lg("newUiRequest", {
        id: PP,
        clientParameters: JP
      }, !0)
    }

    function wP(PP) {
      fP.m.lg("removeUiRequest", PP, !0);
      const JP = GP.get(PP);
      JP && (JP.tearDownNotification(), GP.delete(PP))
    }

    function IP() {
      fP.m.lg("clearUiRequests");
      for (const PP of GP.values()) PP.tearDownNotification();
      GP.clear()
    }

    function gP(PP, JP, RP, fP) {
      const lP = "string" === typeof JP ? {
          translationKey: JP
        } : JP,
        wP = sP.NotificationProvider.showPromptPopup({
          title: lP.translationKey,
          textOpts: {
            title: (0, SP.i)(lP.params, AP.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: RP,
          unlockPointerKey: "uiRequestPopup"
        });
      GP.set(PP, wP), wP.getResult().then((JP => {
        GP.delete(PP), "notificationTornDown" !== JP && fP(JP)
      }))
    }
  },
  43912: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => gP,
      e: () => jP
    });
    var AP = RP(898),
      fP = RP(43917);
    const sP = 20;

    function SP(PP) {
      return PP.map(Math.floor).join(" ")
    }

    function GP(PP) {
      return null === PP.amount || 1 === PP.amount ? PP.name : `${PP.amount} ${PP.name}`
    }
    var lP = RP(43926),
      wP = RP(2437),
      IP = RP(1637);

    function gP(PP, JP) {
      if (!PP) return lP.d;
      const RP = PP.playerFeet();
      if (!RP) return "The player isn't in the world yet, so no blocks can be seen.";
      const sP = AP.d.hg,
        SP = (0, fP.e)(null !== JP && void 0 !== JP ? JP : RP, sP),
        GP = PP.chunkBlocks(SP);
      return GP ? (0, fP.c)(SP, sP, ((JP, RP, AP) => {
        const fP = GP(JP, RP, AP);
        return 0 === fP ? null : PP.blockName(fP).split("|")[0]
      }), RP) : `The chunk from ${SP.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${RP.map(Math.floor).join(" ")}.`
    }

    function jP(PP) {
      var JP, RP, AP;
      if (!PP) return lP.e;
      const fP = PP.playerFeet();
      if (!fP) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: gP,
        heldSlot: jP
      } = PP.inventory();
      return function(PP) {
        const JP = [];
        null !== PP.game && JP.push(`Game: ${PP.game}.`);
        const RP = null === PP.health ? "" : `, health ${Math.round(PP.health)}${null===PP.maxHealth?"":` of ${Math.round(PP.maxHealth)}`}`;
        JP.push(`The player (the creator) stands at ${SP(PP.position)}${RP}, ${PP.creative?"in":"not in"} creative mode.`);
        const AP = PP.slots[PP.heldSlot];
        JP.push(AP ? `Holding (slot ${PP.heldSlot}): ${GP(AP)}.` : `Holding nothing (slot ${PP.heldSlot} is empty).`);
        const fP = PP.slots.flatMap(((PP, JP) => PP ? [`slot ${JP}: ${GP(PP)}`] : []));
        JP.push(fP.length > 0 ? `Inventory: ${fP.join(", ")}.` : "Inventory: empty.");
        const lP = JP => Math.hypot(JP.position[0] - PP.position[0], JP.position[1] - PP.position[1], JP.position[2] - PP.position[2]),
          wP = [...PP.nearby].sort(((PP, JP) => lP(PP) - lP(JP)));
        if (0 === wP.length) JP.push("No other players or mobs are near enough to see.");
        else {
          JP.push("Near them, nearest first:");
          for (const PP of wP.slice(0, sP)) {
            const RP = "player" === PP.kind ? `player "${PP.name||"?"}"` : PP.name && PP.name !== PP.kind ? `${PP.kind} "${PP.name}"` : PP.kind,
              AP = Math.round(lP(PP));
            JP.push(`- ${RP} at ${SP(PP.position)}, ${AP} block${1===AP?"":"s"} away`)
          }
          wP.length > sP && JP.push(`- and ${wP.length-sP} more further away`)
        }
        return PP.droppedItems > 0 && JP.push(`${PP.droppedItems} dropped item${1===PP.droppedItems?" is":"s are"} on the ground nearby.`), JP.join("\n")
      }({
        game: null !== (JP = (0, IP.c)().gameNameWithVariation) && void 0 !== JP ? JP : null,
        position: fP,
        health: null !== (RP = wP.b.get("_health")) && void 0 !== RP ? RP : null,
        maxHealth: null !== (AP = wP.b.get("_totalMaxHealth")) && void 0 !== AP ? AP : null,
        creative: !0 === wP.b.get("creative"),
        heldSlot: jP,
        slots: gP,
        nearby: PP.nearby(),
        droppedItems: PP.droppedItems()
      })
    }
  },
  45383: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      attachPlayGameSources: () => tA,
      playGameSources: () => UA
    });
    var AP = RP(2404),
      fP = RP(44041),
      sP = RP(6833),
      SP = RP(39781),
      GP = RP(45356),
      lP = RP(43889),
      wP = RP(23),
      IP = RP(6854),
      gP = RP(6846),
      jP = RP(45159),
      vP = RP(45177),
      yP = RP(45387),
      zP = RP(45168);
    (0, zP.k)(IP.pc.Chat, (PP => {
      if (PP.payloadKind !== gP.gc.Msgpack) return;
      const JP = function(PP) {
        if (null === PP || "object" !== typeof PP || !("content" in PP)) return null;
        const {
          chatMsgId: JP,
          worldCodeLineId: RP,
          content: AP,
          chatterEId: fP,
          chatterObjectsToReplay: sP
        } = PP;
        return {
          serverChatMsgId: null !== JP && void 0 !== JP ? JP : void 0,
          worldCodeLineId: null !== RP && void 0 !== RP ? RP : void 0,
          content: AP,
          chatterEId: void 0 === fP || null === fP ? void 0 : String(fP),
          chatterObjectsToReplay: sP
        }
      }((0, jP.e)(PP.payload));
      null !== JP && wP.m.lg("chat", JP, !0)
    })), (0, zP.k)(IP.pc.ChatRemoved, (PP => {
      if (PP.payloadKind === gP.gc.Msgpack) {
        const {
          chatMsgId: JP
        } = (0, jP.e)(PP.payload);
        wP.m.lg("chatRemoved", JP, !0)
      }
    }));
    const pP = {
        chatReceived: (0, lP.m)((function(PP) {
          var JP, RP, AP;
          return {
            id: PP,
            name: null !== (JP = yP.i.getName(PP)) && void 0 !== JP ? JP : null,
            local: (0, vP.g)() === PP,
            profileEffect: null !== (RP = null === (AP = (0, yP.m)(PP)) || void 0 === AP ? void 0 : AP.profileEffect) && void 0 !== RP ? RP : null
          }
        })),
        chatRemoved: lP.o
      },
      xP = {
        sendChatMessage(PP) {
          var JP, RP;
          let {
            GI: AP,
            channelName: fP
          } = PP;
          return null !== (JP = null === (RP = (0, SP.h)()) || void 0 === RP ? void 0 : RP.clientApi.sendChat(AP, fP)) && void 0 !== JP && JP
        }
      };
    var LP = RP(898),
      HP = RP(2437),
      ZP = RP(45122),
      nP = RP(43884);
    const DP = [0, 0, 0],
      TP = {
        codeBlockClickable(PP) {
          var JP;
          const RP = (0, SP.h)();
          if (null === RP || void 0 === RP || !RP.isSessionLive) return !1;
          const AP = RP.api;
          if (0 !== (ZP.t.playerFlags(AP.apiView, 0) & ZP.Gd.Crouching)) return !1;
          const fP = AP.queries.directorEntity(AP.localId) >= ZP.ob.BYTES ? AP.memoryData(AP.scratch(), ZP.ob.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === fP) return !1;
          for (let sP = 0; sP < 3; sP++) DP[sP] = ZP.ob.feet(fP, 0, sP);
          return DP[1] += ZP.ob.eyeHeight(fP, 0), (0, nP.e)(DP, PP, null !== (JP = HP.b.get("blockReach")) && void 0 !== JP ? JP : LP.d.Tx)
        }
      },
      hP = {
        clickCodeBlock(PP) {
          var JP;
          null === (JP = (0, SP.h)()) || void 0 === JP || JP.clickCodeBlock(PP)
        }
      };
    var aP = RP(45135),
      YP = RP(45392),
      iP = RP(779),
      WP = RP(43100),
      mP = RP(6825),
      OP = RP(45149),
      rP = RP(45128),
      XP = RP(45156);

    function oP(PP) {
      if (null === PP) return null;
      const JP = [];
      for (const RP of PP) {
        const PP = Object.keys(RP)[0];
        if ("AP" === PP) {
          const {
            str: PP,
            style: AP,
            clickableUrl: fP
          } = RP.AP, sP = Object.keys(PP)[0], SP = PP[sP];
          "string" !== sP && "styledEntityName" !== sP && "styledTranslatedText" !== sP || JP.push({
            str: SP,
            style: AP,
            clickableUrl: fP
          })
        } else JP.push(RP[PP])
      }
      return JP
    }
    const NP = {
      screenPos(PP) {
        var JP, RP;
        return null !== (JP = null === (RP = (0, SP.h)()) || void 0 === RP ? void 0 : RP.renderFrame.projectWorldPosToScreenPos(PP)) && void 0 !== JP ? JP : {
          x: 0,
          y: 0
        }
      }
    };
    let cP = !1;

    function FP() {
      cP || (cP = !0, (0, zP.k)(IP.pc.ProgressBarUpdate, (PP => {
        const JP = (0, XP.f)(PP);
        (0, XP.b)(JP) && wP.m.lg("progressBarUpdate", JP, !0)
      })), (0, zP.k)(OP.r, (PP => {
        const JP = (0, XP.d)(OP.r, PP);
        JP && wP.m.lg("middleScreenBarInitiate", {
          duration: JP.MP,
          UP: JP.UP,
          horizBarRemOffset: JP.tP
        }, !0)
      })), (0, zP.k)(IP.pc.RemoveMiddleScreenBar, (() => {
        wP.m.lg("middleScreenBarRemove")
      })), (0, zP.k)(OP.U, (PP => {
        const JP = (0, XP.d)(OP.U, PP);
        if (JP) {
          var RP;
          const PP = JP.cJ ? null === (RP = (0, SP.h)()) || void 0 === RP ? void 0 : RP.renderFrame.projectDirectionToScreenPos(JP.cJ) : void 0;
          wP.m.lg("sendHitmarker", {
            NJ: JP.NJ,
            screenPos: PP
          }, !0)
        }
      })), (0, zP.k)(OP.ab, (PP => {
        const JP = (0, XP.d)(OP.ab, PP);
        if (JP) {
          const {
            id: PP,
            position: RP,
            style: AP,
            bs: fP,
            Es: sP
          } = JP;
          wP.m.lg("setDirectionArrow", {
            id: PP,
            position: RP,
            style: AP,
            text: oP(fP),
            Es: sP
          }, !0)
        }
      })), (0, zP.k)(OP.f, (PP => {
        const JP = (0, XP.d)(OP.f, PP);
        JP && wP.m.lg("clearDirectionArrow", {
          id: JP.id
        }, !0)
      })), (0, zP.k)(OP.l, (PP => {
        const JP = (0, XP.d)(OP.l, PP);
        JP && wP.m.lg("flyingMiddleMessage", {
          content: oP(JP.RP),
          sP: JP.sP,
          SP: JP.SP
        }, !0)
      })), (0, zP.k)(IP.pc.WorldVariation, (PP => {
        const JP = (0, XP.f)(PP);
        if ("string" === typeof JP) {
          const PP = JP === iP.h ? null : {
            message: `Currently loaded as variation: ${JP}`,
            type: "Warning"
          };
          wP.m.lg("showPermanentBottomMessage", PP, !0)
        }
      })), (0, zP.k)(OP.E, (PP => {
        const JP = (0, XP.d)(OP.E, PP);
        JP && function(PP, JP) {
          const {
            type: RP,
            params: AP
          } = (0, WP.c)(JP), fP = {
            ...AP
          };
          for (const sP of WP.b) fP[sP] && (fP[sP] = oP(fP[sP]));
          mP.e.queueQTE(PP, RP, fP).getResult().then((JP => {
            var RP;
            "boolean" === typeof JP && (null === (RP = (0, SP.h)()) || void 0 === RP || RP.send(rP.e.QteResponse, {
              qteId: PP,
              qteResponse: JP
            }))
          }))
        }(JP.id, JP.Zf)
      })), (0, zP.k)(OP.O, (PP => {
        const JP = (0, XP.d)(OP.O, PP);
        "number" === typeof JP && mP.e.cancelQTE(JP)
      })), (0, zP.f)((() => {
        mP.e.reset()
      })), (0, zP.j)((() => {
        mP.e.reset()
      })), (0, zP.k)(IP.pc.EditItemCraftingRecipes, (PP => {
        const JP = (0, XP.f)(PP);
        (0, XP.b)(JP) && wP.m.lg("craftingRecipesEdited", {
          itemName: JP.craftingRecipeItemName,
          recipesForItem: JP.recipesForItem
        })
      })), (0, zP.k)(OP.N, (PP => {
        const JP = (0, XP.d)(OP.N, PP);
        JP && wP.m.lg("craftingRecipesEdited", {
          itemName: JP.WR,
          recipesForItem: []
        })
      })))
    }
    var kP = RP(16);
    const qP = [{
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

    function eP(PP) {
      return ZP.t.playerFlags(PP.api.apiView, 0)
    }
    const dP = {
        freeCamera: (0, vP.c)((PP => () => {
          const JP = PP.isSessionLive && 0 !== (eP(PP) & ZP.Gd.FreeCamMoves),
            RP = PP.freeCameraAllowed() && null === kP.e.get("scriptedCameraFacing");
          return qP[(RP ? 2 : 0) + (JP ? 1 : 0)]
        }), qP[0], (PP => (0, sP.r)(PP)))
      },
      KP = {
        setFreeCameraMovesFly: PP => {
          var JP;
          null === (JP = (0, SP.h)()) || void 0 === JP || JP.setFreeCameraMovesFly(PP)
        }
      },
      BP = {
        freeCameraPos: () => {
          const PP = (0, SP.h)();
          return null !== PP && void 0 !== PP && PP.isSessionLive && PP.renderFrame.hasView && 0 !== (eP(PP) & ZP.Gd.FreeCam) ? PP.renderFrame.cameraPosition : null
        }
      };
    var QP = RP(43263);
    let CP = !1,
      MP = !1;

    function UP() {
      const PP = (0, SP.h)();
      if (null === PP || void 0 === PP || !PP.isSessionLive) return void(CP = !1);
      const JP = 0 !== (ZP.t.playerFlags(PP.api.apiView, 0) & ZP.Gd.FreeCam);
      JP !== CP && (CP = JP, (0, QP.b)(JP))
    }
    var tP = RP(457),
      bP = RP(40906),
      VP = RP(2449);
    var EP = RP(42323),
      uP = RP(45398),
      PJ = RP(45171);
    const JJ = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let RJ = "off";

    function AJ(PP) {
      var JP;
      return null === PP ? null : {
        label: null !== (JP = (0, uP.c)(PP, "interactionPrompt")) && void 0 !== JP ? JP : null
      }
    }
    const fJ = new Map([
      [ZP.nc.Open, {
        label: lP.i.open
      }],
      [ZP.nc.Close, {
        label: lP.i.close
      }],
      [ZP.nc.Milk, {
        label: lP.i.milk
      }],
      [ZP.nc.Shear, {
        label: lP.i.shear
      }],
      [ZP.nc.Tame, {
        label: lP.i.tame
      }],
      [ZP.nc.Feed, {
        label: lP.i.feed
      }],
      [ZP.nc.Ride, {
        label: lP.i.ride
      }]
    ]);
    class sJ {
      constructor() {
        this.target = JJ, this.lG = ZP._c, this.optionName = null, this.pickaxe = new lP.e
      }
      read(PP) {
        var JP;
        const RP = ZP.t.targetBlockId(PP.api.apiView, 0);
        RP !== this.lG && (this.lG = RP, this.optionName = RP === ZP._c ? null : `${PP.tables.getMetaInfo(RP).rootName}CrosshairText`);
        const AP = null === this.optionName ? null : null !== (JP = PP.tables.getClientOption(this.optionName)) && void 0 !== JP ? JP : null;
        this.pickaxe.update(function(PP, JP) {
          var RP, AP, fP;
          if (0 === (ZP.t.playerFlags(PP.api.apiView, 0) & ZP.Gd.Breaking) || JP === ZP._c || 0 === JP) return null;
          const {
            tables: sP
          } = PP;
          if (!0 === sP.getClientOption("creative")) return null;
          const SP = sP.nameOfId(JP),
            GP = null === (RP = PP.items.held()) || void 0 === RP ? void 0 : RP.name,
            lP = null !== (AP = sP.getItemStat(SP, "harvestLevel")) && void 0 !== AP ? AP : 0;
          return (0, tP.ad)({
            blockHarvestType: sP.getDefaultItemStat(SP, "harvestType"),
            blockHarvestLevel: sP.getDefaultItemStat(SP, "harvestLevel"),
            harvestLevel: lP,
            heldToolType: void 0 === GP ? void 0 : sP.getDefaultItemStat(GP, "harvests"),
            heldToolLevel: void 0 === GP ? void 0 : sP.getDefaultItemStat(GP, "level")
          }) && null !== (fP = bP.s[lP]) && void 0 !== fP ? fP : null
        }(PP, RP)), PP.watchPromptPick(RJ);
        const fP = "touch" === RJ ? function(PP) {
          var JP;
          const RP = PP.interactLabel;
          return RP === ZP.nc.Entity ? AJ(PP.promptEntity) : RP === ZP.nc.TameWith ? {
            label: (0, lP.z)(PP.tables.nameOfId(PP.interactIcon))
          } : null !== (JP = fJ.get(RP)) && void 0 !== JP ? JP : null
        }(PP) : AJ(PP.promptEntity);
        return this.target = (0, VP.l)(this.target, {
          interactPrompt: fP,
          blockText: AP,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let SJ = null;
    const GJ = {
        current: () => {
          var PP, JP;
          return null !== (PP = null === (JP = SJ) || void 0 === JP ? void 0 : JP.target) && void 0 !== PP ? PP : JJ
        },
        watch: PP => {
          const JP = new sJ;
          SJ = JP;
          const RP = (0, vP.i)((RP => {
            let AP = JP.read(RP);
            PP(AP);
            const fP = (0, sP.u)((() => {
              const fP = JP.read(RP);
              fP !== AP && (AP = fP, PP(fP))
            }));
            return () => {
              fP(), RP.watchPromptPick("off")
            }
          }));
          return () => {
            RP(), SJ === JP && (SJ = null)
          }
        }
      },
      lJ = new EP.e(EP.d);
    const wJ = {
        health: lP.t,
        aura: lP.l,
        hotbar: PJ.c.states.hotbar,
        heldItemAim: PJ.c.states.heldItemAim,
        crouching: (0, vP.c)((PP => function(PP) {
          const JP = () => 0 !== (ZP.t.playerFlags(PP.apiView, 0) & ZP.Gd.Crouching);
          return {
            current: JP,
            watch(PP) {
              let RP = JP();
              return (0, sP.r)((() => {
                const AP = JP();
                AP !== RP && (RP = AP, PP(AP))
              }))
            }
          }
        }(PP.api).current), !1, (PP => (0, sP.r)(PP))),
        flight: (0, vP.c)((PP => () => function(PP) {
          const JP = ZP.t.playerFlags(PP.apiView, 0);
          return (0, lP.s)(0 !== (JP & ZP.Gd.CanFly), 0 !== (JP & ZP.Gd.Flying))
        }(PP.api)), (0, lP.s)(!1, !1), (PP => (0, sP.r)(PP))),
        gliderBoostFuel: (0, vP.c)((PP => () => ZP.t.gliderBoostFuel(PP.api.apiView, 0)), 0, (PP => (0, sP.r)(PP))),
        crosshairTarget: GJ
      },
      IJ = {
        hotbarSlotRequested: PJ.c.events.hotbarSlotRequested,
        hotbarScrolled: PJ.c.events.hotbarScrolled,
        numberKeyPressed: PJ.c.events.numberKeyPressed,
        shotDamageToShow: (0, lP.w)((PP => !0 === (0, uP.c)(PP, "showDamageAmounts")))
      },
      gJ = {
        selectHotbarSlot: PJ.c.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: PP => {
          RJ = PP
        }
      },
      jJ = {
        momentumFrac: function() {
          var PP, JP, RP;
          const AP = (0, SP.h)(),
            fP = null === AP || void 0 === AP || null === (PP = AP.items.held()) || void 0 === PP || null === (JP = PP.attributes) || void 0 === JP || null === (RP = JP.customAttributes) || void 0 === RP ? void 0 : RP.enchantments;
          if (null === AP || null === fP || void 0 === fP || !fP.Momentum) return lJ.reset(), 0;
          const sP = AP.api.apiView,
            GP = 0 !== (ZP.t.playerFlags(sP, 0) & ZP.Gd.Breaking);
          return lJ.read(performance.now(), GP, ZP.t.momentumFrac(sP, 0))
        }
      };
    var vJ = RP(45126);
    const yJ = {
      lobbyManage(PP) {
        var JP;
        null === (JP = (0, SP.h)()) || void 0 === JP || JP.send(rP.e.LobbyManage, PP)
      }
    };
    var zJ = RP(795),
      pJ = RP(40203),
      xJ = RP(11146),
      LJ = RP(1993),
      HJ = RP(3827),
      ZJ = RP(6859);
    let nJ = !1;

    function DJ(PP) {
      nJ = PP
    }

    function TJ() {
      "inGame" !== kP.e.get("gameState") || (0, LJ.p)() || wP.m.lg("ctrlCrouchWithoutFullscreen")
    }
    let hJ = !1;
    const aJ = {
        OpenEmoteWheel: () => {
          DJ(!0), hJ = !0, queueMicrotask((() => {
            hJ && (hJ = !1, wP.m.lg("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          wP.m.lg("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, pJ.d)() || wP.m.lg("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, pJ.d)() || wP.m.lg("XKeyPressed")
        },
        CtrlCrouch: TJ,
        "primary-fire": () => {
          wP.m.lg("mouseState", {
            wI: zJ.c.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          wP.m.lg("mouseState", {
            wI: zJ.c.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          wP.m.lg("mouseState", {
            wI: zJ.c.TouchDownLong,
            isDown: !0
          })
        }
      },
      YJ = {
        OpenEmoteWheel: () => {
          DJ(!1), hJ ? (hJ = !1, (0, xJ.c)() || wP.m.lg("requestEmoteWheelHoldOpen")) : wP.m.lg("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: TJ,
        "primary-fire": () => {
          wP.m.lg("mouseState", {
            wI: zJ.c.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          wP.m.lg("mouseState", {
            wI: zJ.c.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          wP.m.lg("mouseState", {
            wI: zJ.c.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let iJ = !1;

    function WJ() {
      iJ || (iJ = !0, (0, ZJ.g)((PP => {
        if ((0, fP.e)()) return;
        const JP = (0, ZJ.f)(PP) ? "primary-fire" : PP.action;
        var RP;
        if (PP.down) {
          if (0 === (PP.flags & HJ.b.Synthetic)) {
            var AP;
            null === (AP = aJ[JP]) || void 0 === AP || AP.call(aJ)
          }
        } else null === (RP = YJ[JP]) || void 0 === RP || RP.call(YJ)
      })))
    }
    var mJ = RP(445),
      OJ = RP(115),
      rJ = RP(3910),
      XJ = RP(36),
      oJ = RP(45248),
      NJ = RP(1637),
      cJ = RP(3851);
    let FJ = !1;
    const kJ = {
      sendCodeCollab(PP) {
        var JP;
        null === (JP = (0, SP.h)()) || void 0 === JP || JP.send(rP.e.CodeCollab, (0, rP.s)(PP), (0, cJ.d)(PP))
      }
    };
    var qJ = RP(43161),
      eJ = RP(11056);
    let dJ = null,
      KJ = !1,
      BJ = null;

    function QJ() {
      return "inGame" === kP.e.get("gameState") && !(0, pJ.d)()
    }
    const CJ = {
        OpenInventory: PP => {
          (0, LJ.G)(PP, "inventory", (0, vJ.j)())
        },
        OpenShop: PP => {
          dJ && QJ() && (0, LJ.E)(PP, mJ.r.SHOP, !dJ.shopIsEmpty(HP.b.get("shopInfo")))
        },
        OpenLobbyLeaderboard: PP => {
          var JP, RP;
          QJ() && (0, LJ.K)(PP, (0, qJ.d)({
            lobbyLeaderboardInfo: HP.b.get("lobbyLeaderboardInfo"),
            lobbyManage: HP.b.get("lobbyManage")
          }), null !== (JP = null === (RP = dJ) || void 0 === RP ? void 0 : RP.getClientGameLeaderboardKey()) && void 0 !== JP ? JP : null)
        },
        OpenTasksAndLeaderboard: PP => {
          var JP;
          const RP = null === (JP = dJ) || void 0 === JP ? void 0 : JP.getClientGameMapKey();
          RP ? (0, LJ.M)(PP, !0, RP) : (0, LJ.G)(PP, "retentionFeatures", !(!HP.b.get("_tasks") && !HP.b.get("_availableLeaderboards")))
        },
        OpenInviteLink: rJ.d,
        OpenCodeEditor: PP => {
          QJ() && function(PP) {
            const JP = (0, SP.h)(),
              RP = null !== JP && void 0 !== JP && JP.isSessionLive ? JP.api : null,
              AP = RP ? RP.YH(RP.localId) : null;
            (0, LJ.M)(PP, null !== AP && (0, cJ.b)((0, NJ.c)()), (() => {
              (0, cJ.f)(AP, "key")
            }))
          }(PP)
        },
        HideUi: () => {
          wP.m.lg("showUi", !1)
        }
      },
      MJ = {
        HideUi: () => {
          wP.m.lg("showUi", !0)
        }
      };

    function UJ() {
      KJ || (KJ = !0, RP.e(189).then((() => RP(68205))).then((PP => {
        dJ = PP
      }), (PP => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", PP)
      })), (0, oJ.w)((PP => {
        PP || !(0, oJ.h)() || (0, OJ.isMobile)() || !XJ.h.getItem("disableFullscreen") || (0, LJ.n)() || kP.e.set({
          openEverythingMenuName: mJ.r.SETTINGS
        })
      })), (0, ZJ.g)((PP => {
        let {
          action: JP,
          down: RP,
          press: AP
        } = PP;
        var sP, SP;
        (0, fP.e)() || (RP ? null === (sP = CJ[JP]) || void 0 === sP || sP.call(CJ, function(PP) {
          var JP;
          if (0 === PP || (null === (JP = BJ) || void 0 === JP ? void 0 : JP.press) !== PP) {
            const JP = {
              press: PP,
              event: (0, eJ.c)("inputAction")
            };
            BJ = JP, queueMicrotask((() => {
              BJ === JP && (BJ = null)
            }))
          }
          return BJ.event
        }(AP)) : null === (SP = MJ[JP]) || void 0 === SP || SP.call(MJ))
      })))
    }
    var tJ = RP(43096),
      bJ = RP(43083),
      VJ = RP(43079);
    const EJ = {
      completeTask(PP) {
        var JP;
        null === (JP = (0, SP.h)()) || void 0 === JP || JP.send(rP.e.CompleteTask, (0, rP.u)(PP))
      },
      setServerCookie(PP) {
        var JP;
        let {
          key: RP,
          value: AP
        } = PP;
        null === (JP = (0, SP.h)()) || void 0 === JP || JP.send(rP.e.GeneralCookieSet, (0, rP.E)({
          AI: RP,
          fI: AP
        }))
      },
      achievementRequest(PP) {
        var JP;
        null === (JP = (0, SP.h)()) || void 0 === JP || JP.send(rP.e.AchievementRequest, (0, rP.h)(JSON.stringify(PP)))
      },
      answerUiRequest(PP) {
        var JP;
        let {
          id: RP,
          VG: AP
        } = PP;
        null === (JP = (0, SP.h)()) || void 0 === JP || JP.send(rP.e.UiRequestResp, (0, rP._)({
          hI: RP,
          aI: AP,
          YI: 5
        }))
      },
      chooseRewardedAd(PP) {
        var JP;
        let {
          id: RP,
          VG: AP
        } = PP;
        null === (JP = (0, SP.h)()) || void 0 === JP || JP.send(rP.e.UiRequestResponded, (0, rP.Y)({
          id: RP,
          VG: AP
        }))
      },
      requestLeaderboard(PP) {
        var JP;
        let {
          category: RP,
          timeframe: AP,
          seeTop: fP
        } = PP;
        null === (JP = (0, SP.h)()) || void 0 === JP || JP.send(rP.e.LeaderboardRequest, {
          category: RP,
          timeframe: AP,
          seeTop: fP
        })
      }
    };
    let uJ = !1;
    const PR = LP.d.Zx / 2,
      JR = [PR, -PR, -PR, -PR, PR, PR, -PR, PR],
      RR = [0, 0, 0];

    function AR(PP, JP, RP) {
      for (let AP = 0; AP < PP.length; AP += 2)
        if (PP[AP] === JP && PP[AP + 1] === RP) return !0;
      return !1
    }
    const fR = {
      blocksStandingOn: function() {
        const PP = (0, SP.h)();
        if (null === PP) return [];
        const {
          api: JP,
          chunks: RP,
          tables: AP
        } = PP;
        if (!JP.readPosition(JP.localId, RR)) return [];
        const [fP, sP, GP] = RR, lP = Math.ceil(sP) - 1, wP = [], IP = [];
        for (let SP = 0; SP < JR.length; SP += 2) {
          const PP = fP + JR[SP],
            JP = GP + JR[SP + 1];
          if (Number.isInteger(PP) || Number.isInteger(JP)) continue;
          const sP = Math.floor(PP),
            gP = Math.floor(JP);
          if (AR(IP, sP, gP)) continue;
          const jP = RP.lG(sP, lP, gP);
          AP.isSolidBlockId(jP) && (IP.push(sP, gP), wP.push(AP.nameOfId(jP)))
        }
        return wP
      },
      dropAhead: function() {
        const PP = (0, SP.h)();
        return null !== PP && 0 !== (ZP.t.playerFlags(PP.api.apiView, 0) & ZP.Gd.DropAhead)
      }
    };
    var sR = RP(40817),
      SR = RP(43148),
      GR = RP(37289),
      lR = RP(1658),
      wR = RP(45185);
    const IR = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      gR = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function jR() {
      const PP = new Set;
      return {
        add: JP => (PP.add(JP), () => {
          PP.delete(JP)
        }),
        fire() {
          for (const JP of PP) JP()
        }
      }
    }
    const vR = Object.freeze([]);

    function yR(PP, JP) {
      let RP, {
        rereads: AP,
        followLocalId: fP
      } = JP;
      const SP = () => (RP = (0, VP.l)(RP, PP()), RP);
      return {
        current: SP,
        watch(PP) {
          const JP = (0, yP.e)((JP => {
            AP(JP) && PP(SP())
          }));
          if (!fP) return JP;
          let RP = (0, vP.g)();
          const GP = (0, sP.u)((() => {
            const JP = (0, vP.g)();
            JP !== RP && (RP = JP, PP(SP()))
          }));
          return () => {
            JP(), GP()
          }
        }
      }
    }
    const zR = {
        players: yR((function() {
          const PP = yP.i.ids(),
            JP = {};
          for (const sP of PP) {
            var RP, AP, fP;
            JP[sP] = {
              name: null !== (RP = yP.i.getName(sP)) && void 0 !== RP ? RP : null,
              ranks: null !== (AP = yP.i.getSetting(sP, "ranks")) && void 0 !== AP ? AP : vR,
              cosmetics: null !== (fP = (0, yP.m)(sP)) && void 0 !== fP ? fP : null
            }
          }
          return {
            ids: PP,
            byId: JP,
            localId: (0, vP.g)()
          }
        }), {
          rereads: PP => "roster" !== PP.kind || PP.members || PP.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: yR((function() {
          const PP = {};
          for (const fP of yP.i.ids()) {
            var JP, RP, AP;
            PP[fP] = {
              colour: null !== (JP = yP.i.getSetting(fP, "colorInLobbyLeaderboard")) && void 0 !== JP ? JP : null,
              values: null !== (RP = yP.i.getSetting(fP, "lobbyLeaderboardValues")) && void 0 !== RP ? RP : null,
              tags: null !== (AP = yP.i.getSetting(fP, "lobbyLeaderboardTags")) && void 0 !== AP ? AP : null
            }
          }
          return PP
        }), {
          rereads: function(PP) {
            if ("roster" !== PP.kind) return "reset" === PP.kind;
            const {
              members: JP,
              settings: RP
            } = PP;
            return JP || RP.has("colorInLobbyLeaderboard") || RP.has("lobbyLeaderboardValues") || RP.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      pR = {
        cosmeticsUpdated: {
          watch: PP => (0, yP.e)((JP => {
            if ("cosmetics" !== JP.kind) return;
            const RP = (0, vP.g)();
            PP(JP.updates.map((PP => {
              let {
                aA: JP,
                YA: AP,
                iA: fP
              } = PP;
              return {
                local: JP === RP,
                YA: AP,
                iA: fP
              }
            })))
          }))
        }
      };
    var xR = RP(5129),
      LR = RP(2160),
      HR = RP(1070),
      ZR = RP(45294);
    let nR = !1,
      DR = null;
    var TR = RP(37145);
    const hR = {
      setShopOpen(PP) {
        var JP;
        null === (JP = (0, SP.h)()) || void 0 === JP || JP.send(rP.e.ShopMenuChanged, (0, rP.R)(PP))
      },
      buyShopItem(PP) {
        var JP;
        let {
          categoryKey: RP,
          itemKey: AP,
          userInput: fP
        } = PP;
        null === (JP = (0, SP.h)()) || void 0 === JP || JP.send(rP.e.ItemBought, {
          categoryKey: RP,
          itemKey: AP,
          shopVersion: HP.b.get("_shopVersion"),
          userInput: fP
        })
      },
      saveBedwarsQuickBuy(PP) {
        var JP;
        let {
          pins: RP
        } = PP;
        null === (JP = (0, SP.h)()) || void 0 === JP || JP.clientApi.sendMessageToServer(TR.d, {
          bedwarsQuickBuyPins: RP
        })
      }
    };
    let aR = !1;
    var YR = RP(6872);
    const iR = HJ.q.LookFrozen | HJ.q.ClicksSuppressed;

    function WR(PP, JP) {
      var RP;
      null !== (RP = (0, SP.h)()) && void 0 !== RP && RP.send(PP, JP) || console.warn(`[bloxd-wasm-client] message ${PP} not sent: no live game or the core's command ring is full`)
    }(0, zP.k)(OP.db, (PP => {
      const JP = (0, XP.d)(OP.db, PP);
      void 0 !== JP && wP.m.lg("setDiscordReportKey", JP)
    }));
    const mR = {
      ignorePlayer(PP) {
        WR(rP.e.IgnoreUser, (0, rP.F)({
          nI: PP
        }))
      },
      reportPlayer(PP) {
        let {
          playerId: JP,
          chatMsgId: RP,
          contextChatMsgIds: AP,
          policy: fP,
          details: sP
        } = PP;
        WR(rP.e.UserReport, (0, rP.hb)({
          vI: JP,
          yI: RP,
          policy: fP,
          RI: sP,
          zI: AP
        }))
      },
      reportWorldCodeChat(PP) {
        let {
          chatMsgId: JP,
          policy: RP,
          details: AP
        } = PP;
        WR(rP.e.UserReport, (0, rP.hb)({
          vI: "",
          yI: JP,
          policy: RP,
          RI: AP,
          zI: []
        }))
      },
      requestDiscordReportKey(PP) {
        WR(rP.e.ReqDiscordReportKey, (0, rP.P)(PP))
      },
      reportLobbyOrGame(PP) {
        let {
          target: JP,
          policy: RP,
          details: AP
        } = PP;
        "customGame" === JP ? WR(rP.e.CustomGameReport, (0, rP.w)({
          policy: RP,
          RI: AP
        })) : WR(rP.e.LobbyReport, (0, rP.H)({
          policy: RP,
          RI: AP
        }))
      },
      updateMyCosmetic(PP) {
        WR(rP.e.UpdateMyCosmetic, (0, rP.gb)(PP))
      },
      holdEmoteWheel(PP) {
        !PP || nJ ? (0, YR.f)(iR, PP ? iR : 0) : wP.m.lg("requestEmoteWheelHoldRelease")
      }
    };
    var OR = RP(45405),
      rR = RP(11649),
      XR = RP(43907);
    const oR = [0, 0, 0],
      NR = [0, 0, 0],
      cR = [0, 0, 0],
      FR = {
        blockAtViewPoint(PP) {
          let {
            x: JP,
            y: RP
          } = PP;
          const AP = (0, SP.h)();
          if (null === AP || void 0 === AP || !AP.renderFrame.hasView) return null;
          const {
            renderFrame: fP,
            clientApi: sP,
            api: GP
          } = AP;
          let lP = 0;
          return (0, XR.e)(((PP, JP, RP) => (lP = sP.getBlockId(PP, JP, RP), 0 !== lP)), fP.cameraPosition, (0, XR.f)((PP => ZP.t.viewProj(GP.apiView, 0, PP)), JP, RP, oR), XR.d, NR, cR) ? {
            pos: [NR[0], NR[1], NR[2]],
            normal: [cR[0], cR[1], cR[2]],
            name: (0, rR.d)(lP)
          } : null
        }
      },
      kR = {
        setBlockHighlight(PP) {
          var JP;
          null === (JP = (0, SP.h)()) || void 0 === JP || JP.setBlockHighlight(PP)
        }
      };
    var qR = RP(2419),
      eR = RP(40099),
      dR = RP(45279),
      KR = RP(45411),
      BR = RP(2547),
      QR = RP(924);
    const CR = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      MR = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * CR.fallbackRem,
        asked: new Set
      },
      UR = 2e3,
      tR = 4;
    let bR = [],
      VR = !1,
      ER = !1,
      uR = !1;
    const PA = new Set,
      JA = [];
    let RA = 0,
      AA = null;

    function fA() {
      return VR && (0, eR.m)()
    }

    function sA() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AP.gameBridge.latest("inventory");
      if (uR && !ER) {
        for (const RP of PP.player) {
          var JP;
          if (null !== RP) SA(null !== (JP = RP.icon) && void 0 !== JP ? JP : RP.name, CR)
        }
        for (const PP of [...ZP.H, ...bR]) SA(PP, MR);
        lA()
      }
    }

    function SA(PP, JP) {
      JP.asked.has(PP) || PA.has(PP) || ("model" === AP.gameBridge.lookup("itemIcon", PP).kind ? (JP.asked.add(PP), JA.push({
        name: PP,
        slot: JP
      })) : PA.add(PP))
    }

    function GA(PP) {
      bR = PP, sA()
    }

    function lA() {
      !uR || ER || null !== AA || 0 === JA.length || RA >= tR || (AA = (0, QR.d)((() => {
        AA = null;
        const PP = JA.shift();
        void 0 !== PP && uR && (RA++, async function(PP, JP) {
          var RP, fP;
          if (await (0, eR.t)(), !uR) return void JP.asked.delete(PP);
          if (!(0, eR.m)()) return void(ER = !0);
          const sP = window.devicePixelRatio,
            SP = null !== (RP = null === (fP = document.querySelector(JP.icon)) || void 0 === fP ? void 0 : fP.getBoundingClientRect().width) && void 0 !== RP ? RP : 0,
            GP = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            lP = Math.round((SP > 0 ? SP : JP.fallbackRem * GP) * sP);
          try {
            await AP.gameBridge.query("blockIcon", {
              name: PP,
              size: lP,
              lineWidth: (0, BR.d)(sP)
            }) || JP.asked.delete(PP)
          } catch {
            JP.asked.delete(PP)
          }
        }(PP.name, PP.slot).finally((() => {
          RA--, lA()
        })), lA())
      }), {
        timeoutMs: UR
      }))
    }
    var wA = RP(6131),
      IA = RP(6101),
      gA = RP(45418),
      jA = RP(5441),
      vA = RP(5448);
    let yA = null,
      zA = null;

    function pA(PP) {
      const JP = PP.startsWith(vA.i),
        [RP, AP = RP, fP = RP] = (JP ? PP.slice(vA.i.length) : PP).split(vA.h);
      return {
        top: RP,
        left: AP,
        right: fP,
        half: JP
      }
    }

    function xA(PP) {
      const JP = null === yA ? void 0 : (0, jA.b)(PP),
        RP = void 0 === JP ? 0 : yA.codes[JP];
      return 0 === RP ? void 0 : yA.pool[RP - 1]
    }
    var LA = RP(5436),
      HA = RP(6088),
      ZA = RP(6127),
      nA = RP(39617),
      DA = RP(39640);
    const TA = "item:";
    let hA = null,
      aA = null,
      YA = null,
      iA = null,
      WA = !1,
      mA = !1;

    function OA() {
      return mA || (mA = !0, (0, ZA.m)().then((PP => {
        PP && (0, qR.d)()
      }))), YA ??= Promise.all([(0, LA.f)(), (zA ??= RP.e(1).then((() => RP(68220))).then((PP => {
        let {
          BLOCK_FACE_RUNS: JP,
          BLOCK_FACES: RP,
          MAX_FACE_ITEM_ID: AP
        } = PP;
        yA = {
          codes: (0, vA.A)(JP, AP + 1),
          pool: RP.split(vA.t).map(pA)
        }
      }), (PP => {
        throw zA = null, PP
      })), zA), (0, DA.h)(), RP.e(246).then((() => RP(37124)))]).then((PP => {
        let [, , JP, RP] = PP;
        JP.followBundledTextures(), hA = JP, aA = RP, (0, qR.d)()
      }), (PP => {
        YA = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", PP)
      })), YA
    }

    function rA(PP) {
      var JP, RP;
      return null !== (JP = null === (RP = (0, nA.k)()) || void 0 === RP ? void 0 : RP.textureUrl(PP)) && void 0 !== JP ? JP : hA.itemSpriteUrl(PP)
    }

    function XA(PP) {
      var JP, RP;
      return null !== (JP = null === (RP = (0, nA.k)()) || void 0 === RP ? void 0 : RP.textureUrl(PP)) && void 0 !== JP ? JP : hA.blockTextureUrl(PP)
    }

    function oA(PP) {
      var JP;
      return null !== (JP = (0, LA.b)(PP)) && void 0 !== JP ? JP : PP
    }

    function NA(PP, JP) {
      var RP, AP, fP;
      return null !== (RP = null !== (AP = null !== (fP = XA(PP)) && void 0 !== fP ? fP : null === JP || void 0 === JP ? void 0 : JP.rotated[PP]) && void 0 !== AP ? AP : null === JP || void 0 === JP ? void 0 : JP.animated[PP]) && void 0 !== RP ? RP : hA.notFoundUrl()
    }

    function cA(PP) {
      return void 0 !== (0, jA.b)(PP) ? PP : /^[1-9][0-9]*$/.test(PP) ? (0, jA.f)(Number(PP)) : void 0
    }

    function FA(PP) {
      var JP;
      if (PP.startsWith(TA)) {
        var RP;
        const JP = (0, LA.b)(PP.slice(5));
        return null !== (RP = void 0 === JP ? null : rA(JP)) && void 0 !== RP ? RP : hA.notFoundUrl()
      }
      return null !== (JP = hA.particleUrl(PP)) && void 0 !== JP ? JP : hA.notFoundUrl()
    }

    function kA(PP, JP) {
      return "StairsBlock" === PP ? PP : JP ? "SlabBlock" : "CubeBlock"
    }
    const qA = {
        async blockIcon(PP) {
          var JP;
          let {
            name: AP,
            size: fP,
            lineWidth: sP
          } = PP;
          await OA();
          const SP = null !== (JP = cA(AP)) && void 0 !== JP ? JP : AP,
            GP = (0, ZA.e)(SP, fP, sP);
          if (null !== GP) return GP;
          const lP = xA(SP),
            wP = (0, jA.b)(SP),
            IP = void 0 === wP || null === aA ? void 0 : aA.itemTypeNameOf(wP);
          if (null === hA || void 0 === lP) return "";
          const gP = [lP.top, lP.left, lP.right].some((PP => null === XA(PP))),
            jP = gP ? await (iA ??= RP.e(263).then((() => RP(37343))).then((PP => (WA && (WA = !1, (0, qR.d)()), {
              rotated: PP.rotatedBlockTextures,
              animated: PP.animatedBlockTextures
            })), (PP => (iA = null, WA = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", PP), null))), iA) : null;
          if (gP && null === jP) return "";
          const vP = {
              top: NA(lP.top, jP),
              left: NA(lP.left, jP),
              right: NA(lP.right, jP),
              itemType: kA(IP, lP.half)
            },
            yP = (0, nA.i)(),
            zP = 0 === yP ? SP : `${SP}#${yP}`;
          return (await (0, HA.c)()).drawBlockIconUrl(zP, fP, sP, (() => vP))
        }
      },
      eA = {
        itemIcon: function(PP) {
          var JP, RP, fP, sP;
          if (null === hA) return OA(), AP.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(PP);
          if ((0, IA.j)(PP)) return {
            kind: "icon",
            url: null !== (RP = null !== (fP = null === (sP = (0, nA.k)()) || void 0 === sP ? void 0 : sP.textureUrl(PP)) && void 0 !== fP ? fP : hA.ingameIconUrl(PP)) && void 0 !== RP ? RP : hA.notFoundUrl()
          };
          if (PP.startsWith(IA.d)) return {
            kind: "icon",
            url: FA(PP.slice(IA.d.length))
          };
          if (0 === (0, jA.g)()) return (0, gA.b)(), AP.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(PP);
          const SP = null !== (JP = cA(PP)) && void 0 !== JP ? JP : PP,
            GP = (0, jA.b)(SP),
            lP = void 0 === GP ? void 0 : aA.itemTypeNameOf(GP);
          if (void 0 !== xA(SP)) return {
            kind: "drawnBlock"
          };
          const wP = function(PP) {
            var JP;
            return null !== (JP = rA(oA(PP))) && void 0 !== JP ? JP : hA.notFoundUrl()
          }(SP);
          if ((0, ZA.j)(SP) && ! function(PP) {
              const JP = (0, nA.k)();
              return null !== JP && (null !== JP.textureUrl(oA(PP)) || (0, ZA.d)(PP).some((PP => null !== JP.modelUrl(PP))))
            }(SP)) return {
            kind: "model",
            url: wP,
            drawn: (0, ZA.f)(SP)
          };
          if ("Gun" === lP) return {
            kind: "gun",
            url: wP
          };
          if (void 0 !== GP && "GrayscaleArmour" === aA.itemTypeOf(GP) || Object.hasOwn(wA.b, SP)) {
            var IP;
            const JP = null !== (IP = (0, wA.f)(PP)) && void 0 !== IP ? IP : (0, wA.f)(SP);
            if (JP) return {
              kind: "item",
              url: wP,
              tint: JP
            }
          }
          return {
            kind: "item",
            url: wP
          }
        },
        hasIcon: function(PP) {
          return void 0 !== cA(PP) || (0, IA.j)(PP) || PP.startsWith(IA.d)
        },
        isItemName: function(PP) {
          return void 0 !== cA(PP)
        }
      };

    function dA() {
      (0, AP.installPageSources)({
        commands: {
          ...AP.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: dR.m,
          prewarmCreativeIcons: GA
        },
        queries: qA,
        lookups: {
          ...AP.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...eA,
          wZ: dR.g,
          drawCallStats: KR.l,
          iconsDrawAhead: fA
        }
      }), (0, qR.d)(), OA(), (0, OJ.isWebKit)() || (0, eR.t)(), VR || (VR = !0, wP.m.subscribe("gameJoined", (() => {
        var PP;
        uR = !1, null === (PP = AA) || void 0 === PP || PP(), AA = null;
        for (const {
            name: JP,
            slot: RP
          }
          of JA.splice(0)) RP.asked.delete(JP)
      })), wP.m.subscribe("gamePlayable", (() => {
        uR = !0, sA()
      })), AP.gameBridge.subscribe("inventory", sA), AP.gameBridge.subscribe("itemIconsVersion", (() => {
        PA.clear(), sA()
      })))
    }
    var KA = RP(759),
      BA = RP(43912);

    function QA(PP) {
      if (null === PP || void 0 === PP || !PP.isCoreRunning) return null;
      const {
        api: JP,
        chunks: RP,
        items: AP,
        tables: fP
      } = PP;
      return {
        playerFeet() {
          const PP = JP.YH(JP.localId);
          return null !== PP && void 0 !== PP && PP.every(Number.isFinite) ? PP : null
        },
        chunkBlocks: PP => RP.isLoaded(PP[0], PP[1], PP[2]) ? (PP, JP, AP) => RP.lG(PP, JP, AP) : null,
        blockName: PP => fP.nameOfId(PP),
        inventory: () => ({
          slots: AP.playerItems().map((PP => PP ? {
            name: PP.name,
            amount: PP.amount
          } : null)),
          heldSlot: AP.selectedSlot
        }),
        nearby() {
          const RP = [];
          for (let fP = 0; fP < JP.idStr.length; fP++) {
            var AP;
            const sP = JP.idStr[fP],
              SP = JP.serverIds[fP],
              GP = JP.kinds[fP];
            if (null === sP || JP.isLocal(SP) || GP >>> ZP.e !== ZP.r.Lifeform) continue;
            const lP = JP.YH(SP),
              wP = KA.f[GP & ZP.h];
            lP && void 0 !== wP && RP.push({
              kind: "Player" === wP ? "player" : wP,
              name: null !== (AP = PP.clientApi.getEntityName(sP)) && void 0 !== AP ? AP : null,
              position: lP
            })
          }
          return RP
        },
        droppedItems() {
          let PP = 0;
          for (let RP = 0; RP < JP.idStr.length; RP++) null !== JP.idStr[RP] && JP.kinds[RP] >>> ZP.e === ZP.r.Item && PP++;
          return PP
        }
      }
    }
    const CA = {
        worldCodeAiChunk: PP => Promise.resolve((0, BA.b)(QA((0, SP.h)()), PP)),
        worldCodeAiGameState: () => Promise.resolve((0, BA.e)(QA((0, SP.h)())))
      },
      MA = function(PP) {
        const JP = jR(),
          AP = jR(),
          fP = new Set,
          sP = new Set,
          SP = () => {
            var JP, RP;
            return null !== (JP = null === (RP = PP.runtime()) || void 0 === RP ? void 0 : RP.currentViewer) && void 0 !== JP ? JP : null
          };
        let GP = null,
          lP = null;
        const IP = (PP, JP) => ({
            current: PP,
            watch(RP) {
              let AP = PP();
              return JP.add((() => {
                const JP = PP();
                JP !== AP && (AP = JP, RP(JP))
              }))
            }
          }),
          jP = PP => ({
            watch: JP => (PP.add(JP), () => {
              PP.delete(JP)
            })
          }),
          vP = PP => {
            const JP = SP(),
              RP = null === JP || void 0 === JP ? void 0 : JP.view;
            JP && RP && JP.seek(Math.max(0, Math.min(RP.totalTicks - 1, RP.cg + PP * gP.wd)))
          },
          yP = {
            replay: IP((() => {
              var PP;
              const JP = SP(),
                RP = null !== (PP = null === JP || void 0 === JP ? void 0 : JP.view) && void 0 !== PP ? PP : null;
              return null === JP || null === RP || RP.state === gP.id.None ? (GP = null, null) : (GP = (0, VP.l)(GP, {
                id: JP.id,
                cg: RP.cg,
                totalTicks: RP.totalTicks,
                Ep: gP.wd,
                playing: RP.state === gP.id.Playing,
                speed: RP.speed,
                cameraMode: RP.cameraMode,
                freecam: "freecam" === RP.cameraMode
              }), GP)
            }), JP),
            replayEdits: IP((() => {
              var PP;
              const JP = SP(),
                RP = null !== (PP = null === JP || void 0 === JP ? void 0 : JP.view) && void 0 !== PP ? PP : null;
              return null === JP || null === RP || RP.state === gP.id.None ? (lP = null, null) : (lP = (0, VP.l)(lP, {
                cameraKeyframes: [...JP.keyframes],
                playbackMark: RP.mark,
                fileName: JP.fileName,
                unsavedChanges: JP.unsavedChanges,
                suggestSaveAs: JP.suggestSaveAs
              }), lP)
            }), JP),
            replayRecorder: IP((() => {
              var JP, RP;
              return null !== (JP = null === (RP = PP.runtime()) || void 0 === RP ? void 0 : RP.recorder.current) && void 0 !== JP ? JP : wR.c.states.replayRecorder.current()
            }), AP),
            replayVideoExporting: {
              current: SR.b,
              watch: PP => (0, wP.o)("replayViewer|videoExportChanged", (() => {
                PP((0, SR.b)())
              }))
            }
          },
          zP = {
            replayUiActionRequested: jP(sP),
            replayViewerRequested: jP(fP)
          },
          pP = PP => {
            for (const JP of fP) JP(PP)
          },
          xP = () => {
            var AP;
            !0 === (null === (AP = SP()) || void 0 === AP ? void 0 : AP.isOpen) && Promise.all([RP.e(127), RP.e(88)]).then((() => RP(68211))).then((RP => {
              let {
                startWasmReplayVideoExport: AP
              } = RP;
              return AP({
                viewer: SP,
                canvas: () => {
                  var JP, RP;
                  return null !== (JP = null === (RP = PP.canvas) || void 0 === RP ? void 0 : RP.call(PP)) && void 0 !== JP ? JP : null
                },
                watchViewer: JP.add,
                requestViewer: pP
              })
            }), (PP => {
              console.error("Couldn't load the video export", PP), lR.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((PP => {
              console.error("The video export failed", PP)
            }))
          },
          LP = {
            replayAction(PP) {
              if ((0, SR.b)()) return;
              const JP = SP();
              switch (PP) {
                case "replaySkipBack":
                  vP(-1);
                  break;
                case "replaySkipForward":
                  vP(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== JP && void 0 !== JP && JP.view && JP.setSpeed((0, sR.g)(JP.view.speed, "replaySpeedUp" === PP ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === JP || void 0 === JP || JP.addKeyframe()
              }
            },
            setReplayPlaying(PP) {
              var JP, RP;
              (0, SR.b)() || (PP ? null === (JP = SP()) || void 0 === JP || JP.play() : null === (RP = SP()) || void 0 === RP || RP.pause())
            },
            seekReplay(PP) {
              var JP;
              let {
                cg: RP,
                ignorePlaybackMark: AP
              } = PP;
              null === (JP = SP()) || void 0 === JP || JP.seek(RP, null !== AP && void 0 !== AP && AP)
            },
            setReplayCameraMode(PP) {
              var JP;
              null === (JP = SP()) || void 0 === JP || JP.setCameraMode(PP)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(PP) {
              var JP;
              null === (JP = SP()) || void 0 === JP || JP.setKeyframe(PP)
            },
            moveReplayCameraKeyframe(PP) {
              var JP;
              let {
                from: RP,
                to: AP
              } = PP;
              null === (JP = SP()) || void 0 === JP || JP.moveKeyframe(RP, AP)
            },
            deleteReplayCameraKeyframes(PP) {
              var JP;
              let {
                start: RP,
                end: AP
              } = PP;
              null === (JP = SP()) || void 0 === JP || JP.deleteKeyframes(RP, AP)
            },
            setReplayPlaybackMark(PP) {
              var JP;
              null === (JP = SP()) || void 0 === JP || JP.setMark(PP)
            },
            cropReplay(PP) {
              var JP, RP;
              let {
                start: AP,
                end: fP
              } = PP;
              return !(0, SR.b)() && (null !== (JP = null === (RP = SP()) || void 0 === RP ? void 0 : RP.crop(AP, fP)) && void 0 !== JP && JP)
            },
            holdReplayForShaderPackFailure(PP) {
              const JP = SP();
              JP && (JP.holdForShaderPackFailure(), function(PP) {
                Promise.resolve().then((() => RP(4989))).then((JP => {
                  let {
                    shaderPackPage: RP
                  } = JP;
                  RP.block(PP)
                })).catch((PP => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", PP)
                }))
              }(PP))
            },
            exportReplayVideo() {
              xP()
            },
            toggleRecording() {
              var JP;
              null === (JP = PP.runtime()) || void 0 === JP || JP.recorder.toggleRecording()
            },
            saveClip() {
              var JP;
              null === (JP = PP.runtime()) || void 0 === JP || JP.recorder.saveClip()
            },
            setRecorderPrefs(JP) {
              var RP;
              let {
                clipping: AP,
                clipSeconds: fP
              } = JP;
              null === (RP = PP.runtime()) || void 0 === RP || RP.recorder.setPrefs(AP, fP)
            },
            setReplayViewerOpen(JP) {
              var RP;
              (0, pJ.h)(JP) && (null === (RP = PP.runtime()) || void 0 === RP || RP.recorder.viewerShown(JP))
            },
            recordFlyingMiddleText(JP) {
              var RP;
              let {
                content: AP,
                sP: fP,
                angle: sP,
                SP: SP
              } = JP;
              null === (RP = PP.runtime()) || void 0 === RP || RP.recorder.recordFlyingText(JSON.stringify(AP), fP, sP, SP)
            },
            dragReplayCamera(JP) {
              var RP;
              let {
                dx: AP,
                dy: fP
              } = JP;
              null === (RP = PP.freecam()) || void 0 === RP || RP.drag(AP, fP)
            },
            moveReplayFreecam(JP) {
              var RP;
              null === (RP = PP.freecam()) || void 0 === RP || RP.move(JP)
            },
            holdReplayFreecamVertical(JP) {
              var RP;
              let {
                action: AP,
                held: fP
              } = JP;
              null === (RP = PP.freecam()) || void 0 === RP || RP.holdVertical(AP, fP)
            }
          },
          HP = PP => {
            var JP;
            const RP = SP(),
              AP = null !== (JP = null === RP || void 0 === RP ? void 0 : RP.view) && void 0 !== JP ? JP : null;
            IR.has(PP) ? (PP => {
              for (const JP of sP) JP(PP)
            })(PP) : gR.has(PP) ? LP.replayAction(PP) : "replayPlayPause" === PP ? RP && AP && AP.state !== gP.id.None && LP.setReplayPlaying(AP.state !== gP.id.Playing) : "replayChangeCameraMode" === PP ? null === RP || void 0 === RP || RP.cycleCameraMode() : "replayExit" === PP ? !0 === (null === RP || void 0 === RP ? void 0 : RP.inPlayback) && (0, NJ.m)((0, GR.f)()) : "replayExportVideo" === PP && xP()
          };
        let ZP = !1;
        return {
          states: yP,
          events: zP,
          commands: LP,
          lookups: {
            replayCamera() {
              var JP, RP, AP;
              return !0 !== (null === (JP = SP()) || void 0 === JP ? void 0 : JP.isOpen) ? null : null !== (RP = null === (AP = PP.cameraView) || void 0 === AP ? void 0 : AP.call(PP)) && void 0 !== RP ? RP : null
            },
            leaveGameReloadsPage() {
              var PP;
              return !0 === (null === (PP = SP()) || void 0 === PP ? void 0 : PP.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var PP;
              const RP = !0 === (null === (PP = SP()) || void 0 === PP ? void 0 : PP.inPlayback);
              RP !== ZP && (ZP = RP, wP.m.lg("connectedGameChanged")), JP.fire()
            },
            recorderChanged: AP.fire,
            keyDown: PP => {
              var JP;
              switch (PP) {
                case "recordGame":
                  return void LP.toggleRecording();
                case "recordClip":
                  return void((0, pJ.d)() || LP.saveClip())
              }(0, SR.b)() || ("replayViewerOpen" !== PP ? PP.startsWith("replay") && ((0, pJ.d)() || !0 === (null === (JP = SP()) || void 0 === JP ? void 0 : JP.inPlayback)) && HP(PP) : pP("toggle"))
            }
          }
        }
      }({
        runtime: fP.k,
        cameraView: () => {
          var PP;
          const JP = null === (PP = (0, SP.h)()) || void 0 === PP ? void 0 : PP.renderFrame;
          if (!JP) return null;
          const [RP, AP, fP] = JP.cameraPosition, [sP, GP, lP] = JP.cameraDirection;
          return {
            position: [RP, AP, fP],
            direction: [sP, GP, lP]
          }
        },
        canvas: () => {
          var PP, JP, RP;
          return null !== (PP = null === (JP = (RP = (0, sP.L)()).canvas) || void 0 === JP ? void 0 : JP.call(RP)) && void 0 !== PP ? PP : null
        },
        freecam: fP.i
      }),
      UA = {
        states: {
          ...wJ,
          ...vJ.h,
          ...MA.states,
          ...zR,
          ...dP
        },
        events: {
          ...IJ,
          ...pP,
          ...vJ.f,
          ...YP.c,
          ...OR.h,
          ...MA.events,
          ...pR,
          ...aP.k
        },
        commands: {
          ...hP,
          ...gJ,
          ...xP,
          ...vJ.d,
          ...EJ,
          ...mR,
          ...aP.g,
          ...kJ,
          ...MA.commands,
          ...hR,
          ...KP,
          ...kR,
          ...yJ
        },
        queries: {
          ...vJ.g,
          ...CA
        },
        lookups: {
          ...jJ,
          ...NP,
          ...OR.k,
          ...MA.lookups,
          ...TP,
          ...fR,
          ...FR,
          ...BP
        }
      };

    function tA() {
      (0, GP.g)(zP.n), (0, fP.o)(MA.feed), (0, YP.e)(), uJ || (uJ = !0, (0, zP.k)(OP.h, (PP => {
        const JP = (0, XP.d)(OP.h, PP);
        "string" === typeof JP && Promise.resolve().then((() => RP(4723))).then((PP => {
          let {
            onCosmeticPackGranted: RP
          } = PP;
          RP(JP)
        }))
      })), (0, zP.k)(OP.Y, (PP => {
        const JP = (0, XP.d)(OP.Y, PP);
        "number" === typeof JP && wP.m.lg("serverUpdating", Date.now() + JP, !0)
      })), (0, zP.k)(OP.A, (PP => {
        const JP = (0, XP.d)(OP.A, PP);
        if ((0, XP.b)(JP)) {
          const {
            WJ: PP,
            mJ: RP
          } = JP;
          (0, bJ.e)({
            WJ: "string" === typeof PP ? PP : null,
            mJ: "string" === typeof RP ? RP : null
          })
        }
      })), (0, zP.k)(IP.pc.NewUiRequest, (PP => {
        const JP = (0, XP.f)(PP);
        (0, XP.b)(JP) && "number" === typeof JP.id && (0, XP.b)(JP.clientParameters) && (0, VJ.d)(JP.id, JP.clientParameters)
      })), (0, zP.k)(OP.R, (PP => {
        const JP = (0, XP.d)(OP.R, PP);
        "number" === typeof JP && (0, VJ.h)(JP)
      })), (0, zP.j)(VJ.b), (0, zP.k)(IP.pc.UiRequestPopup, (PP => {
        const JP = (0, XP.f)(PP);
        if ((0, XP.b)(JP) && "number" === typeof JP.id && ("string" === typeof JP.text || (0, XP.b)(JP.text) && "string" === typeof JP.text.translationKey)) {
          const PP = JP.id;
          (0, VJ.k)(PP, JP.text, !0 === JP.destructive, (JP => {
            EJ.answerUiRequest({
              id: PP,
              VG: JP
            })
          }))
        }
      })), (0, zP.k)(IP.pc.TopRightHelper, (PP => {
        const JP = (0, XP.f)(PP);
        void 0 !== JP && wP.m.lg("TopRightHelper", JP, !0)
      })), (0, zP.k)(IP.pc.TaskProgress, (PP => {
        const JP = (0, XP.f)(PP);
        (0, XP.b)(JP) && "string" === typeof JP.taskId && "number" === typeof JP.progress && (0, tJ.c)({
          taskId: JP.taskId,
          progress: JP.progress
        })
      }))), aR || (aR = !0, (0, zP.k)(OP.m, (PP => {
        const JP = (0, XP.d)(OP.m, PP);
        (0, XP.b)(JP) && wP.m.lg("showShopFromServer", {
          toggle: JP.OJ,
          rJ: JP.rJ
        }, !0)
      })), (0, zP.k)(IP.pc.OverShopInfo, (PP => {
        const JP = (0, XP.f)(PP);
        (0, XP.b)(JP) && wP.m.lg("overShopInfo", JP.info, !0)
      })), (0, zP.k)(IP.pc.ShowShopTutorial, (() => {
        wP.m.lg("showShopTutorial", null, !0)
      }))), nR || (nR = !0, (0, zP.f)((() => {
        var PP;
        (0, xR.resetLeaveEvents)(), null === (PP = DR) || void 0 === PP || PP(), DR = (0, zP.d)() ? (0, HR.onVisitSessionGameServerConnected)(zP.d) : null, (0, zP.d)() || wP.m.cL()
      })), (0, zP.k)(IP.pc.SetCookie, (PP => {
        const JP = (0, XP.f)(PP),
          RP = (0, NJ.c)().gameNameWithVariation;
        (0, XP.b)(JP) && "string" === typeof JP.key && null !== RP && (0, LR.setCookie)(RP, JP.key, JP.value)
      })), (0, zP.k)(IP.pc.LeaveValues, (PP => {
        const JP = (0, XP.f)(PP);
        if ((0, XP.b)(JP) && "string" === typeof JP.leaveEventType) {
          const {
            leaveEventType: PP,
            category: RP,
            subCategory: AP,
            value: fP
          } = JP;
          (0, xR.updateLeaveValue)({
            leaveEventType: PP,
            category: RP,
            subCategory: AP,
            value: fP
          })
        }
      })), (0, zP.k)(IP.pc.CustomAnalyticsEvent, (PP => {
        const JP = (0, XP.f)(PP);
        if ((0, XP.b)(JP) && "string" === typeof JP.cat1) {
          const {
            cat1: PP,
            cat2: RP,
            cat3: AP,
            value: fP
          } = JP;
          (0, xR.logCustomAnalyticsEvent)({
            cat1: PP,
            cat2: RP,
            cat3: AP,
            value: fP
          })
        }
      })), (0, zP.k)(IP.pc.ProgressionEvent, (PP => {
        const JP = (0, XP.f)(PP);
        if ((0, XP.b)(JP)) {
          const {
            type: PP,
            location1: RP,
            location2: AP,
            location3: fP,
            score: sP
          } = JP;
          (0, xR.logProgressionEvent)({
            type: PP,
            location1: RP,
            location2: AP,
            location3: fP,
            score: sP
          })
        }
      })), (0, zP.k)(IP.pc.ResourceEvent, (PP => {
        const JP = (0, XP.f)(PP);
        if ((0, XP.b)(JP)) {
          const {
            type: PP,
            resourceType: RP,
            amount: AP,
            category: fP,
            itemName: sP
          } = JP;
          (0, xR.logResourceEvent)({
            type: PP,
            resourceType: RP,
            amount: AP,
            category: fP,
            itemName: sP
          })
        }
      })), (0, zP.k)(IP.pc.LeaderboardResponse, (PP => {
        const JP = (0, XP.f)(PP);
        if ((0, XP.b)(JP)) {
          const {
            category: PP,
            timeframe: RP,
            seeTop: AP,
            data: fP
          } = JP;
          wP.m.lg("leaderboardResponse", {
            category: PP,
            timeframe: RP,
            seeTop: AP,
            data: fP
          })
        }
      })), (0, zP.k)(OP.s, (PP => {
        const JP = (0, XP.d)(OP.s, PP);
        "string" === typeof JP && (0, ZR.e)(PP.conn, JP)
      })), (0, zP.k)(OP.v, (PP => {
        const JP = (0, XP.d)(OP.v, PP);
        "string" === typeof JP && console.error(`[logErrorToConsole]: ${JP}`)
      }))), FP(), (0, OR.e)(), FJ || (FJ = !0, (0, zP.k)(OP.g, (PP => {
        const JP = (0, XP.d)(OP.g, PP);
        void 0 !== JP && (0, cJ.i)(JP)
      }))), UJ(), WJ(), MP || (MP = !0, (0, sP.r)(UP)), AP.gameBridge.attach(UA), dA()
    }
  },
  39640: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => SP,
      h: () => GP
    });
    var AP = RP(39649);
    let fP = null,
      sP = null;

    function SP() {
      return fP ??= RP.e(83).then((() => RP(45717))).catch((PP => {
        throw fP = null, PP
      })), fP
    }

    function GP() {
      return sP ??= Promise.all([SP(), (0, AP.g)()]).then((PP => {
        let [JP] = PP;
        return JP
      }), (PP => {
        throw sP = null, PP
      })), sP
    }
  },
  39496: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP
    });
    const AP = {
      wait: function(PP) {
        return new Promise((JP => {
          setTimeout(JP, PP)
        }))
      },
      stallMs: 2e4
    };
    class fP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AP;
        this.url = PP, this.options = JP, this.timing = RP, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = PP
      }
      ready() {
        if (null === this.fetched) {
          const PP = new AbortController;
          this.fetchAbort = PP, this.fetched = this.fetchWithRetries(PP.signal).then((JP => (this.fetchAbort === PP && (this.fetchAbort = null), JP)))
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
      async fetchWithRetries(PP) {
        for (let JP = 0;; JP++) {
          const RP = new URL(this.url);
          if (JP > 0 && RP.searchParams.set("cache-bust", `${Date.now()}-${JP}`), await this.fetchWhole(RP, PP)) return this.scriptUrl = RP, !0;
          if (JP >= 3 || PP.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** JP), PP.aborted) return !1
        }
      }
      async fetchWhole(PP, JP) {
        const RP = new AbortController;
        let AP;
        const fP = () => {
            clearTimeout(AP), AP = setTimeout((() => {
              RP.abort()
            }), this.timing.stallMs)
          },
          sP = () => {
            RP.abort()
          };
        JP.addEventListener("abort", sP, {
          once: !0
        }), fP();
        try {
          var SP;
          const JP = await fetch(PP, {
            signal: RP.signal
          });
          if (!JP.ok) return !1;
          const AP = null === (SP = JP.body) || void 0 === SP ? void 0 : SP.getReader();
          if (!AP) return !1;
          for (;;) {
            const {
              done: PP
            } = await AP.read();
            if (PP) return !0;
            fP()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(AP), JP.removeEventListener("abort", sP)
        }
      }
    }
  },
  40934: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP
    });
    const AP = {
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
  37145: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP,
      f: () => fP
    });
    const AP = "bedwarsQuickBuy",
      fP = ["damage", "protection", "generator"]
  },
  43100: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP,
      c: () => fP
    });
    const AP = ["description", "label"];

    function fP(PP) {
      const JP = PP.type;
      return {
        type: JP,
        params: PP[JP]
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);