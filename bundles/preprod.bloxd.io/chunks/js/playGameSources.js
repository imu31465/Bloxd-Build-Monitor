export const id = 58;
export const ids = [58];
export const modules = {
  42757: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => gV,
      h: () => fV,
      j: () => pV
    });
    const tV = 6e3;

    function pV(VV, XV) {
      return [Math.floor(VV[0] / XV) * XV, Math.floor(VV[1] / XV) * XV, Math.floor(VV[2] / XV) * XV]
    }

    function fV(VV) {
      const XV = (null !== VV && void 0 !== VV ? VV : "").match(/-?\d+(?:\.\d+)?/g);
      return XV && XV.length >= 3 ? [Number(XV[0]), Number(XV[1]), Number(XV[2])] : null
    }

    function IV(VV, XV) {
      return VV === XV ? String(VV) : `${VV}-${XV}`
    }

    function SV(VV, XV, PV, tV) {
      const pV = [];
      let fV = new Map;
      for (let IV = VV[2]; IV < VV[2] + XV; IV++) {
        const SV = new Map;
        let gV = VV[0];
        for (; gV < VV[0] + XV;) {
          const pV = tV(gV, PV, IV);
          let jV = gV;
          for (; jV + 1 < VV[0] + XV && tV(jV + 1, PV, IV) === pV;) jV++;
          if (null !== pV) {
            const VV = `${gV} ${jV} ${pV}`,
              XV = fV.get(VV);
            XV ? (XV.z1 = IV, fV.delete(VV), SV.set(VV, XV)) : SV.set(VV, {
              x0: gV,
              x1: jV,
              z0: IV,
              z1: IV,
              name: pV
            })
          }
          gV = jV + 1
        }
        pV.push(...fV.values()), fV = SV
      }
      return pV.push(...fV.values()), pV.sort(((VV, XV) => VV.z0 - XV.z0 || VV.x0 - XV.x0)).map((VV => `x${IV(VV.x0,VV.x1)} z${IV(VV.z0,VV.z1)} ${VV.name}`))
    }

    function gV(VV, XV, PV, pV) {
      let fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tV;
      const gV = [VV[0] + XV - 1, VV[1] + XV - 1, VV[2] + XV - 1],
        jV = null !== pV && pV.every(((XV, PV) => Math.floor(XV) >= VV[PV] && Math.floor(XV) <= gV[PV])),
        ZV = [`The chunk from ${VV.join(" ")} to ${gV.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== pV && ZV.push(`The player's feet are at ${pV.map(Math.floor).join(" ")}, ${jV?"in this chunk":"outside this chunk"}.`);
      const cV = [];
      for (let tV = VV[1]; tV <= gV[1]; tV++) {
        const pV = SV(VV, XV, tV, PV).join("; "),
          fV = cV[cV.length - 1];
        (null === fV || void 0 === fV ? void 0 : fV.boxes) === pV ? fV.to = tV : cV.push({
          from: tV,
          to: tV,
          boxes: pV
        })
      }
      const bV = cV.filter((VV => "" !== VV.boxes));
      0 === bV.length && ZV.push("It is all air.");
      let kV = ZV.join("\n").length;
      for (const tV of bV) {
        const VV = `y${IV(tV.from,tV.to)}: ${tV.boxes}`;
        if (kV += VV.length + 1, kV > fV) {
          ZV.push(`Cut short: the layers from y${tV.from} up aren't shown, as there are too many blocks.`);
          break
        }
        ZV.push(VV)
      }
      return ZV.join("\n")
    }
  },
  10543: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV
    });
    var tV = PV(24);

    function pV() {
      return !tV.b.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  39838: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV,
      f: () => fV,
      i: () => pV
    });
    const tV = [.25, .5, 1, 2, 4, 8, 16];

    function pV(VV, XV) {
      const PV = tV;
      let pV = PV.indexOf(VV);
      return -1 === pV && (pV = PV.findIndex((XV => XV >= VV)), -1 === pV && (pV = PV.length - 1)), "up" === XV ? PV[Math.min(pV + 1, PV.length - 1)] : PV[Math.max(pV - 1, 0)]
    }

    function fV(VV) {
      return VV <= tV[0]
    }

    function IV(VV) {
      return VV >= tV[tV.length - 1]
    }
  },
  42032: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      f: () => IV
    });
    var tV = PV(32);
    let pV = !1;

    function fV() {
      return pV
    }

    function IV(VV) {
      pV !== VV && (pV = VV, tV.j.mZ("replayViewer|videoExportChanged"))
    }
  },
  39382: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV,
      g: () => fV
    });
    let tV = !1;

    function pV() {
      return tV
    }

    function fV(VV) {
      return tV !== VV && (tV = VV, !0)
    }
  },
  41981: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV
    });
    var tV = PV(32),
      pV = PV(2323);

    function fV(VV) {
      let {
        taskId: XV,
        progress: PV
      } = VV;
      const tV = pV.c.get("_tasks");
      null !== tV && void 0 !== tV && tV[XV] && pV.c.apply({
        _tasks: {
          ...tV,
          [XV]: {
            ...tV[XV],
            progress: PV
          }
        }
      })
    }
    tV.j.subscribe("clientTaskProgress", (VV => {
      fV(VV)
    }))
  },
  42734: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => kV,
      g: () => TV,
      j: () => jV,
      k: () => cV,
      l: () => bV,
      n: () => gV,
      o: () => IV,
      p: () => ZV,
      t: () => wV
    });
    var tV = PV(2323),
      pV = PV(32),
      fV = PV(2334);
    const IV = (0, fV.l)((function() {
        var VV, XV, PV, pV;
        return {
          health: null !== (VV = tV.c.get("_health")) && void 0 !== VV ? VV : null,
          maxHealth: null !== (XV = tV.c.get("_totalMaxHealth")) && void 0 !== XV ? XV : null,
          shield: null !== (PV = tV.c.get("_shield")) && void 0 !== PV ? PV : null,
          maxShield: null !== (pV = tV.c.get("maxShield")) && void 0 !== pV ? pV : null
        }
      }), [], (0, fV.j)("_health", "_totalMaxHealth", "_shield", "maxShield")),
      SV = [{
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

    function gV(VV, XV) {
      return SV[(VV ? 2 : 0) + (XV ? 1 : 0)]
    }
    const jV = (0, fV.l)((function() {
      var VV;
      return null !== (VV = tV.c.get("_aura")) && void 0 !== VV ? VV : null
    }), [], (0, fV.j)("_aura"));

    function ZV(VV) {
      return {
        watch: XV => (0, pV.n)("shotPlayer", (PV => {
          let {
            playerId: tV,
            damage: pV,
            wasCrit: fV,
            distance: IV
          } = PV;
          VV(tV) && XV({
            damage: pV,
            wasCrit: fV,
            distance: IV
          })
        }))
      }
    }

    function cV(VV) {
      return (0, fV.c)("chat", (XV => {
        let {
          serverChatMsgId: PV,
          worldCodeLineId: tV,
          content: pV,
          chatterEId: fV,
          chatterObjectsToReplay: IV
        } = XV;
        return {
          serverChatMsgId: null !== PV && void 0 !== PV ? PV : null,
          worldCodeLineId: null !== tV && void 0 !== tV ? tV : null,
          content: pV,
          author: fV ? VV(fV) : null,
          hiddenFromReplay: !0 === IV
        }
      }))
    }
    const bV = (0, fV.c)("chatRemoved");
    class kV {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const PV = this.shown;
        return VV !== this.needed && (this.needed = VV, this.neededSince = XV, null === VV && (this.shown = null)), this.shown !== this.needed && XV - this.neededSince > 200 && (this.shown = this.needed), this.shown !== PV
      }
    }

    function LV(VV) {
      return [{
        translationKey: `touchKeys:${VV}`
      }]
    }
    const TV = {
      open: LV("open"),
      close: LV("close"),
      milk: LV("milk"),
      shear: LV("shear"),
      tame: LV("tame"),
      feed: LV("feed"),
      ride: LV("ride")
    };

    function wV(VV) {
      return [{
        translationKey: "touchKeys:tameWith"
      }, " ", {
        icon: VV
      }]
    }
  },
  38915: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => SV,
      e: () => IV
    });
    var tV = PV(5104);
    let pV = null,
      fV = null;

    function IV() {
      return fV ??= PV.e(257).then((() => PV(38760))).then((VV => {
        let {
          ITEM_SPRITES: XV,
          ITEM_SPRITES_WITHOUT_FILE: PV,
          ITEM_FILES_WITHOUT_SPRITE: fV
        } = VV;
        pV = function(VV, XV, PV) {
          const pV = new Set,
            fV = (0, tV.x)(XV);
          let IV = 0;
          for (const [tV, SV] of VV.entries()) tV === fV[IV] ? IV++ : pV.add(SV);
          if ("" !== PV)
            for (const SV of PV.split(tV.r)) pV.add(SV);
          return pV
        }(XV.split(tV.r), PV, fV)
      }), (VV => {
        throw fV = null, VV
      })), fV
    }

    function SV(VV) {
      var XV, PV;
      return null !== (XV = null === (PV = pV) || void 0 === PV ? void 0 : PV.has(VV)) && void 0 !== XV && XV
    }
  },
  42745: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV,
      d: () => fV,
      e: () => pV
    });
    const tV = 128;

    function pV(VV, XV, PV, tV) {
      const pV = 2 * XV - 1,
        fV = 1 - 2 * PV,
        IV = VV(0) - pV * VV(3),
        SV = VV(4) - pV * VV(7),
        gV = VV(8) - pV * VV(11),
        jV = VV(1) - fV * VV(3),
        ZV = VV(5) - fV * VV(7),
        cV = VV(9) - fV * VV(11);
      tV[0] = SV * cV - gV * ZV, tV[1] = gV * jV - IV * cV, tV[2] = IV * ZV - SV * jV;
      const bV = tV[0] * VV(3) + tV[1] * VV(7) + tV[2] * VV(11) < 0 ? -1 : 1,
        kV = Math.hypot(tV[0], tV[1], tV[2]) * bV;
      return tV[0] /= kV, tV[1] /= kV, tV[2] /= kV, tV
    }

    function fV(VV, XV, PV, tV, pV, fV) {
      const IV = [Math.floor(XV[0]), Math.floor(XV[1]), Math.floor(XV[2])],
        SV = [0, 0, 0],
        gV = [1 / 0, 1 / 0, 1 / 0],
        jV = [1 / 0, 1 / 0, 1 / 0];
      for (let bV = 0; bV < 3; bV++) SV[bV] = Math.sign(PV[bV]), 0 !== SV[bV] && (jV[bV] = Math.abs(1 / PV[bV]), gV[bV] = (IV[bV] + (SV[bV] > 0 ? 1 : 0) - XV[bV]) / PV[bV]);
      let ZV = 0,
        cV = Math.abs(PV[0]) > Math.abs(PV[1]) ? 0 : 1;
      for (Math.abs(PV[2]) > Math.abs(PV[cV]) && (cV = 2); ZV <= tV;) {
        if (VV(IV[0], IV[1], IV[2])) return pV[0] = IV[0], pV[1] = IV[1], pV[2] = IV[2], fV[0] = 0, fV[1] = 0, fV[2] = 0, fV[cV] = -SV[cV], !0;
        cV = gV[0] < gV[1] ? 0 : 1, gV[2] < gV[cV] && (cV = 2), ZV = gV[cV], IV[cV] += SV[cV], gV[cV] += jV[cV]
      }
      return !1
    }
  },
  36275: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => LV,
      f: () => kV,
      g: () => ZV,
      j: () => cV,
      k: () => gV,
      n: () => jV,
      p: () => SV
    });
    var tV = PV(4265),
      pV = PV(32);
    const fV = {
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

    function IV() {
      return (0, tV.o)("frame")
    }

    function SV(VV, XV) {
      if (!IV()) return XV();
      const PV = performance.now();
      try {
        return XV()
      } finally {
        const XV = performance.now() - PV;
        fV[VV] += XV, fV.maxMs = Math.max(fV.maxMs, XV)
      }
    }

    function gV(VV) {
      IV() && (VV ? fV.modelPageDraws++ : fV.pageDraws++)
    }

    function jV() {
      IV() && fV.workerDraws++
    }

    function ZV() {
      IV() && fV.workerAskedMs < 0 && (fV.workerAskedMs = performance.now())
    }

    function cV() {
      IV() && fV.workerStartedMs < 0 && (fV.workerStartedMs = performance.now())
    }
    let bV = null;

    function kV() {
      return bV
    }

    function LV() {
      return {
        ...fV
      }
    }
    pV.j.subscribe("gameJoined", (() => {
      IV() && (fV.maxMs = 0, bV = {
        atJoin: LV(),
        joinedMs: performance.now()
      })
    }))
  },
  39297: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => rV,
      i: () => WV,
      l: () => CV,
      m: () => YV,
      o: () => lV
    });
    var tV = PV(306),
      pV = PV(112);
    const fV = new(PV(38920).b)(new URL(PV.p + PV.u(3), PV.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var IV = PV(873),
      SV = PV(2627),
      gV = PV(36275);
    const jV = 1e4,
      ZV = 3e4;
    let cV = null,
      bV = null,
      kV = null,
      LV = !1,
      TV = 0;
    const wV = new Map;
    let nV = null;
    const eV = new Map,
      sV = new Map;

    function YV(VV) {
      const XV = new Promise(((XV, PV) => {
        const tV = new Image;
        tV.crossOrigin = "anonymous", tV.fetchPriority = "high", tV.onload = () => {
          XV(tV)
        }, tV.onerror = () => {
          PV(new Error(`A block icon's texture did not load: ${VV.slice(0,100)}`))
        }, tV.src = VV
      }));
      return (0, SV.e)(XV)
    }

    function UV(VV) {
      var XV, PV;
      LV || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${VV}`), LV = !0, null === (XV = cV) || void 0 === XV || XV.terminate(), cV = null, bV = null, eV.clear(), sV.clear();
      for (const tV of wV.values()) tV(null);
      wV.clear(), null === (PV = nV) || void 0 === PV || PV()
    }

    function CV() {
      return null !== bV
    }

    function lV() {
      return (0, gV.g)(), kV ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === tV.d.ios_icon_worker_v1 && (0, pV.isWebKit)()) return;
        try {
          cV = await async function() {
            return await fV.ready(), fV.start()
          }()
        } catch (SV) {
          return void UV(`did not start (${String(SV)})`)
        }
        let VV = () => {};
        const XV = new Promise((XV => {
          VV = XV
        }));
        cV.onmessage = XV => {
          let {
            data: PV
          } = XV;
          if ("started" === PV.type) bV = cV, (0, gV.j)(), VV();
          else if ("failed" === PV.type) UV(`failed a draw (${PV.message})`);
          else {
            var tV;
            const VV = wV.get(PV.id);
            VV && ((0, gV.n)(), VV(PV.url), wV.delete(PV.id)), null === (tV = nV) || void 0 === tV || tV()
          }
        }, cV.onerror = XV => {
          XV.preventDefault(), UV(`stopped (${XV.message||"its script did not load or run"})`), VV()
        };
        const PV = `did not start in ${ZV/1e3} s`;
        await (0, IV.i)(XV, ZV, PV).catch((() => {
          UV(PV)
        }))
      }(), kV
    }

    function EV() {
      if (null !== nV || 0 === wV.size) return;
      const VV = new Promise((VV => {
          nV = VV
        })),
        XV = `did not answer in ${jV/1e3} s`;
      (0, IV.i)(VV, jV, XV).then((() => {
        nV = null, EV()
      }), (() => {
        nV = null, UV(XV)
      }))
    }

    function OV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      VV.postMessage(XV, PV)
    }

    function FV(VV, XV, PV, tV) {
      let pV = XV.get(PV);
      return void 0 === pV && (pV = tV().then((async XV => {
        let {
          image: PV,
          request: tV
        } = XV;
        try {
          const XV = await createImageBitmap(PV);
          OV(VV, tV(XV), [XV])
        } catch (pV) {
          UV(`could not take an image (${String(pV)})`)
        }
      })), pV.catch((() => {
        XV.get(PV) === pV && XV.delete(PV)
      })), XV.set(PV, pV)), pV
    }
    async function KV(VV, XV) {
      lV();
      const PV = bV;
      if (null === PV) return null;
      if (await VV(PV), bV !== PV) return null;
      const tV = ++TV;
      return new Promise((VV => {
        wV.set(tV, VV), OV(PV, XV(tV)), EV()
      }))
    }

    function rV(VV, XV, PV) {
      return KV((XV => Promise.all([VV.top, VV.left, VV.right].map((VV => function(VV, XV) {
        return FV(VV, eV, XV, (async () => ({
          image: await YV(XV),
          request: VV => ({
            type: "texture",
            url: XV,
            bitmap: VV
          })
        })))
      }(XV, VV))))), (tV => ({
        type: "draw",
        id: tV,
        ...VV,
        size: XV,
        outlineWidth: PV
      })))
    }

    function WV(VV, XV, PV, tV) {
      return KV((PV => function(VV, XV, PV) {
        return FV(VV, sV, XV, (async () => {
          const {
            texture: VV,
            ...tV
          } = await PV();
          return {
            image: await YV(VV),
            request: VV => ({
              type: "model",
              name: XV,
              bitmap: VV,
              geometry: tV
            })
          }
        }))
      }(PV, VV, XV)), (XV => ({
        type: "drawModel",
        id: XV,
        name: VV,
        size: PV,
        outlineWidth: tV
      })))
    }
  },
  42725: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV
    });
    var tV = PV(2263);

    function pV(VV, XV, PV) {
      return (0, tV.n)(VV, XV) < PV
    }
  },
  41305: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV,
      g: () => pV
    });
    const tV = 100;
    class pV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = VV
      }
      read(VV, XV, PV) {
        const tV = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          pV = Math.max(0, this.shown - Math.max(0, VV - tV) / 1500);
        if (XV) {
          VV - this.lastBreakingAt > 200 && (this.breakingSince = VV), this.lastBreakingAt = VV;
          const XV = Math.min(1, Math.max(0, PV));
          this.shown = VV - this.breakingSince < this.settleMs ? Math.min(pV, XV) : XV
        } else this.shown = pV;
        return this.lastReadAt = VV, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  10451: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV
    });
    var tV = PV(1415);

    function pV(VV, XV) {
      var PV, pV;
      try {
        const PV = (0, tV.b)();
        if ("function" === typeof PV) {
          const tV = new PV(VV, XV);
          if (tV.type === VV) return tV
        }
      } catch {}
      const fV = document.createEvent("Event");
      return fV.initEvent(VV, null !== (PV = null === XV || void 0 === XV ? void 0 : XV.bubbles) && void 0 !== PV && PV, null !== (pV = null === XV || void 0 === XV ? void 0 : XV.cancelable) && void 0 !== pV && pV), fV
    }
  },
  39358: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => bV,
      h: () => ZV,
      k: () => kV,
      l: () => cV
    });
    var tV = PV(411),
      pV = PV(715),
      fV = PV(725),
      IV = PV(42);
    const SV = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      gV = "playSessionGameNameWithVariation",
      jV = "wasMatchmakePlayer";

    function ZV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IV.p;
      (0, fV.h)(VV, SV)
    }

    function cV() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IV.p).setItem(jV, !0)
    }

    function bV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IV.p;
      return (0, fV.c)(VV, SV)
    }

    function kV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IV.p;
      const PV = (0, fV.c)(XV, SV),
        ZV = function(VV) {
          const XV = VV.getItem(gV);
          return "string" !== typeof XV ? null : XV
        }(XV),
        cV = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IV.p).getItem(jV)
        }(XV);
      let bV;
      return bV = null !== PV && null !== ZV && (0, fV.d)(XV, SV) && function(VV, XV, PV) {
          const pV = (0, tV.bc)(VV),
            fV = (0, tV.bc)(XV),
            IV = (0, tV.Vb)(VV),
            SV = (0, tV.Vb)(XV);
          return !(pV !== fV || !PV) || pV === fV && IV === SV
        }(ZV, VV, cV) ? PV : (0, pV.f)(), (0, fV.l)(XV, SV, bV), XV.setItem(gV, VV),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IV.p).removeItem(jV)
        }(XV), bV
    }
  },
  41969: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => ZV
    });
    var tV = PV(1379),
      pV = PV(1579),
      fV = PV(24),
      IV = PV(1551),
      SV = PV(1559),
      gV = PV(1799),
      jV = PV(39358);

    function ZV(VV) {
      let {
        xX: XV,
        HX: PV
      } = VV;
      const ZV = null !== XV && void 0 !== XV ? XV : (0, SV.d)().gameNameWithVariation;
      (0, tV.D)(ZV) && ((0, jV.l)(), (0, IV.cb)((() => {
        console.log("Received matchmaking order from game server to game", XV), (0, fV.j)("inGameReplay"), (0, gV.navigatePreserveSearch)((0, pV.b)(ZV, null !== PV && void 0 !== PV ? PV : void 0))
      }), "video_start"))
    }
  },
  42147: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV
    });
    var tV = PV(32),
      pV = PV(2363);

    function fV(VV) {
      var XV, PV;
      const fV = (0, pV.o)(null !== (XV = null === (PV = pV.t.toggleFreeCam) || void 0 === PV ? void 0 : PV[0]) && void 0 !== XV ? XV : null);
      tV.j.mZ("showBottomMessage", {
        message: `Free Camera ${VV?"Enabled":"Disabled"}${fV?` - Press ${fV} to toggle`:""}`,
        timeoutLength: 2e3,
        type: "Warning"
      })
    }
  },
  41965: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => ZV,
      g: () => gV,
      j: () => jV,
      n: () => cV
    });
    var tV = PV(2298),
      pV = PV(32),
      fV = PV(1634),
      IV = PV(1422);
    const SV = new Map;

    function gV(VV, XV) {
      pV.j.mZ("newUiRequest", {
        id: VV,
        clientParameters: XV
      }, !0)
    }

    function jV(VV) {
      pV.j.mZ("removeUiRequest", VV, !0);
      const XV = SV.get(VV);
      XV && (XV.tearDownNotification(), SV.delete(VV))
    }

    function ZV() {
      pV.j.mZ("clearUiRequests");
      for (const VV of SV.values()) VV.tearDownNotification();
      SV.clear()
    }

    function cV(VV, XV, PV, pV) {
      const gV = "string" === typeof XV ? {
          translationKey: XV
        } : XV,
        jV = fV.NotificationProvider.showPromptPopup({
          title: gV.translationKey,
          textOpts: {
            title: (0, IV.k)(gV.params, tV.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: PV,
          unlockPointerKey: "uiRequestPopup"
        });
      SV.set(VV, jV), jV.getResult().then((XV => {
        SV.delete(VV), "notificationTornDown" !== XV && pV(XV)
      }))
    }
  },
  42748: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => cV,
      f: () => bV
    });
    var tV = PV(219),
      pV = PV(42757);
    const fV = 20;

    function IV(VV) {
      return VV.map(Math.floor).join(" ")
    }

    function SV(VV) {
      return null === VV.amount || 1 === VV.amount ? VV.name : `${VV.amount} ${VV.name}`
    }
    var gV = PV(42764),
      jV = PV(2323),
      ZV = PV(1559);

    function cV(VV, XV) {
      if (!VV) return gV.c;
      const PV = VV.playerFeet();
      if (!PV) return "The player isn't in the world yet, so no blocks can be seen.";
      const fV = tV.e.wc,
        IV = (0, pV.j)(null !== XV && void 0 !== XV ? XV : PV, fV),
        SV = VV.chunkBlocks(IV);
      return SV ? (0, pV.d)(IV, fV, ((XV, PV, tV) => {
        const pV = SV(XV, PV, tV);
        return 0 === pV ? null : VV.blockName(pV).split("|")[0]
      }), PV) : `The chunk from ${IV.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${PV.map(Math.floor).join(" ")}.`
    }

    function bV(VV) {
      var XV, PV, tV;
      if (!VV) return gV.f;
      const pV = VV.playerFeet();
      if (!pV) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: cV,
        heldSlot: bV
      } = VV.inventory();
      return function(VV) {
        const XV = [];
        null !== VV.game && XV.push(`Game: ${VV.game}.`);
        const PV = null === VV.health ? "" : `, health ${Math.round(VV.health)}${null===VV.maxHealth?"":` of ${Math.round(VV.maxHealth)}`}`;
        XV.push(`The player (the creator) stands at ${IV(VV.position)}${PV}, ${VV.creative?"in":"not in"} creative mode.`);
        const tV = VV.slots[VV.heldSlot];
        XV.push(tV ? `Holding (slot ${VV.heldSlot}): ${SV(tV)}.` : `Holding nothing (slot ${VV.heldSlot} is empty).`);
        const pV = VV.slots.flatMap(((VV, XV) => VV ? [`slot ${XV}: ${SV(VV)}`] : []));
        XV.push(pV.length > 0 ? `Inventory: ${pV.join(", ")}.` : "Inventory: empty.");
        const gV = XV => Math.hypot(XV.position[0] - VV.position[0], XV.position[1] - VV.position[1], XV.position[2] - VV.position[2]),
          jV = [...VV.nearby].sort(((VV, XV) => gV(VV) - gV(XV)));
        if (0 === jV.length) XV.push("No other players or mobs are near enough to see.");
        else {
          XV.push("Near them, nearest first:");
          for (const VV of jV.slice(0, fV)) {
            const PV = "player" === VV.kind ? `player "${VV.name||"?"}"` : VV.name && VV.name !== VV.kind ? `${VV.kind} "${VV.name}"` : VV.kind,
              tV = Math.round(gV(VV));
            XV.push(`- ${PV} at ${IV(VV.position)}, ${tV} block${1===tV?"":"s"} away`)
          }
          jV.length > fV && XV.push(`- and ${jV.length-fV} more further away`)
        }
        return VV.droppedItems > 0 && XV.push(`${VV.droppedItems} dropped item${1===VV.droppedItems?" is":"s are"} on the ground nearby.`), XV.join("\n")
      }({
        game: null !== (XV = (0, ZV.d)().gameNameWithVariation) && void 0 !== XV ? XV : null,
        position: pV,
        health: null !== (PV = jV.c.get("_health")) && void 0 !== PV ? PV : null,
        maxHealth: null !== (tV = jV.c.get("_totalMaxHealth")) && void 0 !== tV ? tV : null,
        creative: !0 === jV.c.get("creative"),
        heldSlot: bV,
        slots: cV,
        nearby: VV.nearby(),
        droppedItems: VV.droppedItems()
      })
    }
  },
  44113: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      attachPlayGameSources: () => Mt,
      playGameSources: () => Rt
    });
    var tV = PV(2298),
      pV = PV(43995),
      fV = PV(6217),
      IV = PV(39051),
      SV = PV(44099),
      gV = PV(42734),
      jV = PV(32),
      ZV = PV(6234),
      cV = PV(6229),
      bV = PV(43931),
      kV = PV(43953),
      LV = PV(44118),
      TV = PV(43942);
    (0, TV.k)(ZV.wc.Chat, (VV => {
      if (VV.payloadKind !== cV.yc.Msgpack) return;
      const XV = function(VV) {
        if (null === VV || "object" !== typeof VV || !("content" in VV)) return null;
        const {
          chatMsgId: XV,
          worldCodeLineId: PV,
          content: tV,
          chatterEId: pV,
          chatterObjectsToReplay: fV
        } = VV;
        return {
          serverChatMsgId: null !== XV && void 0 !== XV ? XV : void 0,
          worldCodeLineId: null !== PV && void 0 !== PV ? PV : void 0,
          content: tV,
          chatterEId: void 0 === pV || null === pV ? void 0 : String(pV),
          chatterObjectsToReplay: fV
        }
      }((0, bV.e)(VV.payload));
      null !== XV && jV.j.mZ("chat", XV, !0)
    })), (0, TV.k)(ZV.wc.ChatRemoved, (VV => {
      if (VV.payloadKind === cV.yc.Msgpack) {
        const {
          chatMsgId: XV
        } = (0, bV.e)(VV.payload);
        jV.j.mZ("chatRemoved", XV, !0)
      }
    }));
    const wV = {
        chatReceived: (0, gV.k)((function(VV) {
          var XV, PV, tV;
          return {
            id: VV,
            name: null !== (XV = LV.e.getName(VV)) && void 0 !== XV ? XV : null,
            local: (0, kV.f)() === VV,
            profileEffect: null !== (PV = null === (tV = (0, LV.i)(VV)) || void 0 === tV ? void 0 : tV.profileEffect) && void 0 !== PV ? PV : null
          }
        })),
        chatRemoved: gV.l
      },
      nV = {
        sendChatMessage(VV) {
          var XV, PV;
          let {
            WI: tV,
            channelName: pV
          } = VV;
          return null !== (XV = null === (PV = (0, IV.g)()) || void 0 === PV ? void 0 : PV.clientApi.sendChat(tV, pV)) && void 0 !== XV && XV
        }
      };
    var eV = PV(219),
      sV = PV(2323),
      YV = PV(43896),
      UV = PV(42725);
    const CV = [0, 0, 0],
      lV = {
        codeBlockClickable(VV) {
          var XV;
          const PV = (0, IV.g)();
          if (null === PV || void 0 === PV || !PV.isSessionLive) return !1;
          const tV = PV.api;
          if (0 !== (YV.x.playerFlags(tV.apiView, 0) & YV.Hd.Crouching)) return !1;
          const pV = tV.queries.directorEntity(tV.localId) >= YV.tb.BYTES ? tV.memoryData(tV.scratch(), YV.tb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === pV) return !1;
          for (let fV = 0; fV < 3; fV++) CV[fV] = YV.tb.feet(pV, 0, fV);
          return CV[1] += YV.tb.eyeHeight(pV, 0), (0, UV.d)(CV, VV, null !== (XV = sV.c.get("blockReach")) && void 0 !== XV ? XV : eV.e.nn)
        }
      },
      EV = {
        clickCodeBlock(VV) {
          var XV;
          null === (XV = (0, IV.g)()) || void 0 === XV || XV.clickCodeBlock(VV)
        }
      };
    var OV = PV(43915),
      FV = PV(44125),
      KV = PV(1232),
      rV = PV(41985),
      WV = PV(6210),
      dV = PV(43923),
      aV = PV(43906),
      iV = PV(43928);

    function zV(VV) {
      if (null === VV) return null;
      const XV = [];
      for (const PV of VV) {
        const VV = Object.keys(PV)[0];
        if ("GV" === VV) {
          const {
            str: VV,
            style: tV,
            clickableUrl: pV
          } = PV.GV, fV = Object.keys(VV)[0], IV = VV[fV];
          "string" !== fV && "styledEntityName" !== fV && "styledTranslatedText" !== fV || XV.push({
            str: IV,
            style: tV,
            clickableUrl: pV
          })
        } else XV.push(PV[VV])
      }
      return XV
    }
    const uV = {
      screenPos(VV) {
        var XV, PV;
        return null !== (XV = null === (PV = (0, IV.g)()) || void 0 === PV ? void 0 : PV.renderFrame.projectWorldPosToScreenPos(VV)) && void 0 !== XV ? XV : {
          x: 0,
          y: 0
        }
      }
    };
    let vV = !1;

    function DV() {
      vV || (vV = !0, (0, TV.k)(ZV.wc.ProgressBarUpdate, (VV => {
        const XV = (0, iV.j)(VV);
        (0, iV.c)(XV) && jV.j.mZ("progressBarUpdate", XV, !0)
      })), (0, TV.k)(dV.m, (VV => {
        const XV = (0, iV.f)(dV.m, VV);
        XV && jV.j.mZ("middleScreenBarInitiate", {
          duration: XV.WP,
          dP: XV.dP,
          horizBarRemOffset: XV.aP
        }, !0)
      })), (0, TV.k)(ZV.wc.RemoveMiddleScreenBar, (() => {
        jV.j.mZ("middleScreenBarRemove")
      })), (0, TV.k)(dV.Y, (VV => {
        const XV = (0, iV.f)(dV.Y, VV);
        if (XV) {
          var PV;
          const VV = XV.mV ? null === (PV = (0, IV.g)()) || void 0 === PV ? void 0 : PV.renderFrame.projectDirectionToScreenPos(XV.mV) : void 0;
          jV.j.mZ("sendHitmarker", {
            HV: XV.HV,
            screenPos: VV
          }, !0)
        }
      })), (0, TV.k)(dV.db, (VV => {
        const XV = (0, iV.f)(dV.db, VV);
        if (XV) {
          const {
            id: VV,
            position: PV,
            style: tV,
            Hp: pV,
            Vf: fV
          } = XV;
          jV.j.mZ("setDirectionArrow", {
            id: VV,
            position: PV,
            style: tV,
            text: zV(pV),
            Vf: fV
          }, !0)
        }
      })), (0, TV.k)(dV.d, (VV => {
        const XV = (0, iV.f)(dV.d, VV);
        XV && jV.j.mZ("clearDirectionArrow", {
          id: XV.id
        }, !0)
      })), (0, TV.k)(dV.i, (VV => {
        const XV = (0, iV.f)(dV.i, VV);
        XV && jV.j.mZ("flyingMiddleMessage", {
          content: zV(XV.qV),
          NV: XV.NV,
          RV: XV.RV
        }, !0)
      })), (0, TV.k)(ZV.wc.WorldVariation, (VV => {
        const XV = (0, iV.j)(VV);
        if ("string" === typeof XV) {
          const VV = XV === KV.f ? null : {
            message: `Currently loaded as variation: ${XV}`,
            type: "Warning"
          };
          jV.j.mZ("showPermanentBottomMessage", VV, !0)
        }
      })), (0, TV.k)(dV.x, (VV => {
        const XV = (0, iV.f)(dV.x, VV);
        XV && function(VV, XV) {
          const {
            type: PV,
            params: tV
          } = (0, rV.g)(XV), pV = {
            ...tV
          };
          for (const fV of rV.e) pV[fV] && (pV[fV] = zV(pV[fV]));
          WV.d.queueQTE(VV, PV, pV).getResult().then((XV => {
            var PV;
            "boolean" === typeof XV && (null === (PV = (0, IV.g)()) || void 0 === PV || PV.send(aV.e.QteResponse, {
              qteId: VV,
              qteResponse: XV
            }))
          }))
        }(XV.id, XV.bt)
      })), (0, TV.k)(dV.N, (VV => {
        const XV = (0, iV.f)(dV.N, VV);
        "number" === typeof XV && WV.d.cancelQTE(XV)
      })), (0, TV.g)((() => {
        WV.d.reset()
      })), (0, TV.h)((() => {
        WV.d.reset()
      })), (0, TV.k)(ZV.wc.EditItemCraftingRecipes, (VV => {
        const XV = (0, iV.j)(VV);
        (0, iV.c)(XV) && jV.j.mZ("craftingRecipesEdited", {
          itemName: XV.craftingRecipeItemName,
          recipesForItem: XV.recipesForItem
        })
      })), (0, TV.k)(dV.J, (VV => {
        const XV = (0, iV.f)(dV.J, VV);
        XV && jV.j.mZ("craftingRecipesEdited", {
          itemName: XV.nf,
          recipesForItem: []
        })
      })))
    }
    var BV = PV(24);
    const QV = [{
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

    function oV(VV) {
      return YV.x.playerFlags(VV.api.apiView, 0)
    }
    const hV = {
        freeCamera: (0, kV.c)((VV => () => {
          const XV = VV.isSessionLive && 0 !== (oV(VV) & YV.Hd.FreeCamMoves),
            PV = VV.freeCameraAllowed() && null === BV.b.get("scriptedCameraFacing");
          return QV[(PV ? 2 : 0) + (XV ? 1 : 0)]
        }), QV[0], (VV => (0, fV.w)(VV)))
      },
      qV = {
        setFreeCameraMovesFly: VV => {
          var XV;
          null === (XV = (0, IV.g)()) || void 0 === XV || XV.setFreeCameraMovesFly(VV)
        }
      },
      GV = {
        freeCameraPos: () => {
          const VV = (0, IV.g)();
          return null !== VV && void 0 !== VV && VV.isSessionLive && VV.renderFrame.hasView && 0 !== (oV(VV) & YV.Hd.FreeCam) ? VV.renderFrame.cameraPosition : null
        }
      };
    var JV = PV(42147);
    let NV = !1,
      RV = !1;

    function MV() {
      const VV = (0, IV.g)();
      if (null === VV || void 0 === VV || !VV.isSessionLive) return void(NV = !1);
      const XV = 0 !== (YV.x.playerFlags(VV.api.apiView, 0) & YV.Hd.FreeCam);
      XV !== NV && (NV = XV, (0, JV.c)(XV))
    }
    var AV = PV(411),
      yV = PV(39921),
      xV = PV(2334);
    var HV = PV(41305),
      mV = PV(44133),
      VX = PV(43944);
    const XX = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let PX = "off";

    function tX(VV) {
      var XV;
      return null === VV ? null : {
        label: null !== (XV = (0, mV.e)(VV, "interactionPrompt")) && void 0 !== XV ? XV : null
      }
    }
    const pX = new Map([
      [YV.tc.Open, {
        label: gV.g.open
      }],
      [YV.tc.Close, {
        label: gV.g.close
      }],
      [YV.tc.Milk, {
        label: gV.g.milk
      }],
      [YV.tc.Shear, {
        label: gV.g.shear
      }],
      [YV.tc.Tame, {
        label: gV.g.tame
      }],
      [YV.tc.Feed, {
        label: gV.g.feed
      }],
      [YV.tc.Ride, {
        label: gV.g.ride
      }]
    ]);
    class fX {
      constructor() {
        this.target = XX, this.rS = YV.$c, this.optionName = null, this.pickaxe = new gV.e
      }
      read(VV) {
        var XV;
        const PV = YV.x.targetBlockId(VV.api.apiView, 0);
        PV !== this.rS && (this.rS = PV, this.optionName = PV === YV.$c ? null : `${VV.tables.getMetaInfo(PV).rootName}CrosshairText`);
        const tV = null === this.optionName ? null : null !== (XV = VV.tables.getClientOption(this.optionName)) && void 0 !== XV ? XV : null;
        this.pickaxe.update(function(VV, XV) {
          var PV, tV, pV;
          if (0 === (YV.x.playerFlags(VV.api.apiView, 0) & YV.Hd.Breaking) || XV === YV.$c || 0 === XV) return null;
          const {
            tables: fV
          } = VV;
          if (!0 === fV.getClientOption("creative")) return null;
          const IV = fV.nameOfId(XV),
            SV = null === (PV = VV.items.Zg()) || void 0 === PV ? void 0 : PV.name,
            gV = null !== (tV = fV.getItemStat(IV, "harvestLevel")) && void 0 !== tV ? tV : 0;
          return (0, AV.Sc)({
            blockHarvestType: fV.getDefaultItemStat(IV, "harvestType"),
            blockHarvestLevel: fV.getDefaultItemStat(IV, "harvestLevel"),
            harvestLevel: gV,
            heldToolType: void 0 === SV ? void 0 : fV.getDefaultItemStat(SV, "harvests"),
            heldToolLevel: void 0 === SV ? void 0 : fV.getDefaultItemStat(SV, "level")
          }) && null !== (pV = yV.r[gV]) && void 0 !== pV ? pV : null
        }(VV, PV)), VV.watchPromptPick(PX);
        const pV = "touch" === PX ? function(VV) {
          var XV;
          const PV = VV.interactLabel;
          return PV === YV.tc.Entity ? tX(VV.promptEntity) : PV === YV.tc.TameWith ? {
            label: (0, gV.t)(VV.tables.nameOfId(VV.interactIcon))
          } : null !== (XV = pX.get(PV)) && void 0 !== XV ? XV : null
        }(VV) : tX(VV.promptEntity);
        return this.target = (0, xV.n)(this.target, {
          interactPrompt: pV,
          blockText: tV,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let IX = null;
    const SX = {
        current: () => {
          var VV, XV;
          return null !== (VV = null === (XV = IX) || void 0 === XV ? void 0 : XV.target) && void 0 !== VV ? VV : XX
        },
        watch: VV => {
          const XV = new fX;
          IX = XV;
          const PV = (0, kV.g)((PV => {
            let tV = XV.read(PV);
            VV(tV);
            const pV = (0, fV.x)((() => {
              const pV = XV.read(PV);
              pV !== tV && (tV = pV, VV(pV))
            }));
            return () => {
              pV(), PV.watchPromptPick("off")
            }
          }));
          return () => {
            PV(), IX === XV && (IX = null)
          }
        }
      },
      gX = new HV.g(HV.c);
    const jX = {
        health: gV.o,
        aura: gV.j,
        hotbar: VX.b.states.hotbar,
        heldItemAim: VX.b.states.heldItemAim,
        crouching: (0, kV.c)((VV => function(VV) {
          const XV = () => 0 !== (YV.x.playerFlags(VV.apiView, 0) & YV.Hd.Crouching);
          return {
            current: XV,
            watch(VV) {
              let PV = XV();
              return (0, fV.w)((() => {
                const tV = XV();
                tV !== PV && (PV = tV, VV(tV))
              }))
            }
          }
        }(VV.api).current), !1, (VV => (0, fV.w)(VV))),
        flight: (0, kV.c)((VV => () => function(VV) {
          const XV = YV.x.playerFlags(VV.apiView, 0);
          return (0, gV.n)(0 !== (XV & YV.Hd.CanFly), 0 !== (XV & YV.Hd.Flying))
        }(VV.api)), (0, gV.n)(!1, !1), (VV => (0, fV.w)(VV))),
        gliderBoostFuel: (0, kV.c)((VV => () => YV.x.gliderBoostFuel(VV.api.apiView, 0)), 0, (VV => (0, fV.w)(VV))),
        crosshairTarget: SX
      },
      ZX = {
        hotbarSlotRequested: VX.b.events.hotbarSlotRequested,
        hotbarScrolled: VX.b.events.hotbarScrolled,
        numberKeyPressed: VX.b.events.numberKeyPressed,
        shotDamageToShow: (0, gV.p)((VV => !0 === (0, mV.e)(VV, "showDamageAmounts")))
      },
      cX = {
        selectHotbarSlot: VX.b.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: VV => {
          PX = VV
        }
      },
      bX = {
        momentumFrac: function() {
          var VV, XV, PV;
          const tV = (0, IV.g)(),
            pV = null === tV || void 0 === tV || null === (VV = tV.items.Zg()) || void 0 === VV || null === (XV = VV.attributes) || void 0 === XV || null === (PV = XV.customAttributes) || void 0 === PV ? void 0 : PV.enchantments;
          if (null === tV || null === pV || void 0 === pV || !pV.Momentum) return gX.reset(), 0;
          const fV = tV.api.apiView,
            SV = 0 !== (YV.x.playerFlags(fV, 0) & YV.Hd.Breaking);
          return gX.read(performance.now(), SV, YV.x.momentumFrac(fV, 0))
        }
      };
    var kX = PV(43899);
    const LX = {
      lobbyManage(VV) {
        var XV;
        null === (XV = (0, IV.g)()) || void 0 === XV || XV.send(aV.e.LobbyManage, VV)
      }
    };
    var TX = PV(1400),
      wX = PV(39382),
      nX = PV(10543),
      eX = PV(1949),
      sX = PV(3698),
      YX = PV(6242);
    let UX = !1;

    function CX(VV) {
      UX = VV
    }

    function lX() {
      "inGame" !== BV.b.get("gameState") || (0, eX.n)() || jV.j.mZ("ctrlCrouchWithoutFullscreen")
    }
    let EX = !1;
    const OX = {
        OpenEmoteWheel: () => {
          CX(!0), EX = !0, queueMicrotask((() => {
            EX && (EX = !1, jV.j.mZ("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          jV.j.mZ("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, wX.c)() || jV.j.mZ("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, wX.c)() || jV.j.mZ("XKeyPressed")
        },
        CtrlCrouch: lX,
        "primary-fire": () => {
          jV.j.mZ("mouseState", {
            LS: TX.e.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          jV.j.mZ("mouseState", {
            LS: TX.e.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          jV.j.mZ("mouseState", {
            LS: TX.e.TouchDownLong,
            isDown: !0
          })
        }
      },
      FX = {
        OpenEmoteWheel: () => {
          CX(!1), EX ? (EX = !1, (0, nX.d)() || jV.j.mZ("requestEmoteWheelHoldOpen")) : jV.j.mZ("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: lX,
        "primary-fire": () => {
          jV.j.mZ("mouseState", {
            LS: TX.e.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          jV.j.mZ("mouseState", {
            LS: TX.e.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          jV.j.mZ("mouseState", {
            LS: TX.e.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let KX = !1;

    function rX() {
      KX || (KX = !0, (0, YX.j)((VV => {
        if ((0, pV.e)()) return;
        const XV = (0, YX.h)(VV) ? "primary-fire" : VV.action;
        var PV;
        if (VV.down) {
          if (0 === (VV.flags & sX.c.Synthetic)) {
            var tV;
            null === (tV = OX[XV]) || void 0 === tV || tV.call(OX)
          }
        } else null === (PV = FX[XV]) || void 0 === PV || PV.call(FX)
      })))
    }
    var WX = PV(396),
      dX = PV(112),
      aX = PV(42),
      iX = PV(44018),
      zX = PV(1559),
      uX = PV(3720);
    let vX = !1;
    const DX = {
      sendCodeCollab(VV) {
        var XV;
        null === (XV = (0, IV.g)()) || void 0 === XV || XV.send(aV.e.CodeCollab, (0, aV.s)(VV), (0, uX.d)(VV))
      }
    };
    var BX = PV(42053),
      QX = PV(10451);
    let oX = null,
      hX = !1,
      qX = null;

    function GX() {
      return "inGame" === BV.b.get("gameState") && !(0, wX.c)()
    }
    const JX = {
        OpenInventory: VV => {
          (0, eX.E)(VV, "inventory", (0, kX.n)())
        },
        OpenShop: VV => {
          oX && GX() && (0, eX.D)(VV, WX.m.SHOP, !oX.shopIsEmpty(sV.c.get("shopInfo")))
        },
        OpenLobbyLeaderboard: VV => {
          var XV, PV;
          GX() && (0, eX.H)(VV, (0, BX.d)({
            lobbyLeaderboardInfo: sV.c.get("lobbyLeaderboardInfo"),
            lobbyManage: sV.c.get("lobbyManage")
          }), null !== (XV = null === (PV = oX) || void 0 === PV ? void 0 : PV.getClientGameLeaderboardKey()) && void 0 !== XV ? XV : null)
        },
        OpenTasksAndLeaderboard: VV => {
          var XV;
          const PV = null === (XV = oX) || void 0 === XV ? void 0 : XV.getClientGameMapKey();
          PV ? (0, eX.J)(VV, !0, PV) : (0, eX.E)(VV, "retentionFeatures", !(!sV.c.get("_tasks") && !sV.c.get("_availableLeaderboards")))
        },
        OpenInviteLink: VV => {
          (0, eX.E)(VV, "inviteLink", dX.featureFlags.canUseInviteLinks)
        },
        OpenCodeEditor: VV => {
          GX() && function(VV) {
            const XV = (0, IV.g)(),
              PV = null !== XV && void 0 !== XV && XV.isSessionLive ? XV.api : null,
              tV = PV ? PV.jU(PV.localId) : null;
            (0, eX.J)(VV, null !== tV && (0, uX.c)((0, zX.d)()), (() => {
              (0, uX.h)(tV)
            }))
          }(VV)
        },
        HideUi: () => {
          jV.j.mZ("showUi", !1)
        }
      },
      NX = {
        HideUi: () => {
          jV.j.mZ("showUi", !0)
        }
      };

    function RX() {
      hX || (hX = !0, PV.e(180).then((() => PV(65825))).then((VV => {
        oX = VV
      }), (VV => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", VV)
      })), (0, iX.s)((VV => {
        VV || !(0, iX.h)() || (0, dX.isMobile)() || !aX.l.getItem("disableFullscreen") || (0, eX.l)() || BV.b.set({
          openEverythingMenuName: WX.m.SETTINGS
        })
      })), (0, YX.j)((VV => {
        let {
          action: XV,
          down: PV,
          press: tV
        } = VV;
        var fV, IV;
        (0, pV.e)() || (PV ? null === (fV = JX[XV]) || void 0 === fV || fV.call(JX, function(VV) {
          var XV;
          if (0 === VV || (null === (XV = qX) || void 0 === XV ? void 0 : XV.press) !== VV) {
            const XV = {
              press: VV,
              event: (0, QX.b)("inputAction")
            };
            qX = XV, queueMicrotask((() => {
              qX === XV && (qX = null)
            }))
          }
          return qX.event
        }(tV)) : null === (IV = NX[XV]) || void 0 === IV || IV.call(NX))
      })))
    }
    var MX = PV(41981),
      AX = PV(41969),
      yX = PV(41965);
    const xX = {
      completeTask(VV) {
        var XV;
        null === (XV = (0, IV.g)()) || void 0 === XV || XV.send(aV.e.CompleteTask, (0, aV.v)(VV))
      },
      setServerCookie(VV) {
        var XV;
        let {
          key: PV,
          value: tV
        } = VV;
        null === (XV = (0, IV.g)()) || void 0 === XV || XV.send(aV.e.GeneralCookieSet, (0, aV.D)({
          QZ: PV,
          oZ: tV
        }))
      },
      achievementRequest(VV) {
        var XV;
        null === (XV = (0, IV.g)()) || void 0 === XV || XV.send(aV.e.AchievementRequest, (0, aV.f)(JSON.stringify(VV)))
      },
      answerUiRequest(VV) {
        var XV;
        let {
          id: PV,
          BZ: tV
        } = VV;
        null === (XV = (0, IV.g)()) || void 0 === XV || XV.send(aV.e.UiRequestResp, (0, aV.eb)({
          nI: PV,
          eI: tV,
          sI: 5
        }))
      },
      chooseRewardedAd(VV) {
        var XV;
        let {
          id: PV,
          BZ: tV
        } = VV;
        null === (XV = (0, IV.g)()) || void 0 === XV || XV.send(aV.e.UiRequestResponded, (0, aV.ab)({
          id: PV,
          BZ: tV
        }))
      },
      requestLeaderboard(VV) {
        var XV;
        let {
          category: PV,
          timeframe: tV,
          seeTop: pV
        } = VV;
        null === (XV = (0, IV.g)()) || void 0 === XV || XV.send(aV.e.LeaderboardRequest, {
          category: PV,
          timeframe: tV,
          seeTop: pV
        })
      }
    };
    let HX = !1;
    const mX = eV.e.kn / 2,
      VP = [mX, -mX, -mX, -mX, mX, mX, -mX, mX],
      XP = [0, 0, 0];

    function PP(VV, XV, PV) {
      for (let tV = 0; tV < VV.length; tV += 2)
        if (VV[tV] === XV && VV[tV + 1] === PV) return !0;
      return !1
    }
    const tP = {
      blocksStandingOn: function() {
        const VV = (0, IV.g)();
        if (null === VV) return [];
        const {
          api: XV,
          chunks: PV,
          tables: tV
        } = VV;
        if (!XV.readPosition(XV.localId, XP)) return [];
        const [pV, fV, SV] = XP, gV = Math.ceil(fV) - 1, jV = [], ZV = [];
        for (let IV = 0; IV < VP.length; IV += 2) {
          const VV = pV + VP[IV],
            XV = SV + VP[IV + 1];
          if (Number.isInteger(VV) || Number.isInteger(XV)) continue;
          const fV = Math.floor(VV),
            cV = Math.floor(XV);
          if (PP(ZV, fV, cV)) continue;
          const bV = PV.rS(fV, gV, cV);
          tV.isSolidBlockId(bV) && (ZV.push(fV, cV), jV.push(tV.nameOfId(bV)))
        }
        return jV
      },
      dropAhead: function() {
        const VV = (0, IV.g)();
        return null !== VV && 0 !== (YV.x.playerFlags(VV.api.apiView, 0) & YV.Hd.DropAhead)
      }
    };
    var pP = PV(39838),
      fP = PV(42032),
      IP = PV(36604),
      SP = PV(1634),
      gP = PV(43955);
    const jP = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      ZP = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function cP() {
      const VV = new Set;
      return {
        add: XV => (VV.add(XV), () => {
          VV.delete(XV)
        }),
        fire() {
          for (const XV of VV) XV()
        }
      }
    }
    const bP = Object.freeze([]);

    function kP(VV, XV) {
      let PV, {
        rereads: tV,
        followLocalId: pV
      } = XV;
      const IV = () => (PV = (0, xV.n)(PV, VV()), PV);
      return {
        current: IV,
        watch(VV) {
          const XV = (0, LV.c)((XV => {
            tV(XV) && VV(IV())
          }));
          if (!pV) return XV;
          let PV = (0, kV.f)();
          const SV = (0, fV.x)((() => {
            const XV = (0, kV.f)();
            XV !== PV && (PV = XV, VV(IV()))
          }));
          return () => {
            XV(), SV()
          }
        }
      }
    }
    const LP = {
        players: kP((function() {
          const VV = LV.e.ids(),
            XV = {};
          for (const fV of VV) {
            var PV, tV, pV;
            XV[fV] = {
              name: null !== (PV = LV.e.getName(fV)) && void 0 !== PV ? PV : null,
              ranks: null !== (tV = LV.e.getSetting(fV, "ranks")) && void 0 !== tV ? tV : bP,
              cosmetics: null !== (pV = (0, LV.i)(fV)) && void 0 !== pV ? pV : null
            }
          }
          return {
            ids: VV,
            byId: XV,
            localId: (0, kV.f)()
          }
        }), {
          rereads: VV => "roster" !== VV.kind || VV.members || VV.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: kP((function() {
          const VV = {};
          for (const pV of LV.e.ids()) {
            var XV, PV, tV;
            VV[pV] = {
              colour: null !== (XV = LV.e.getSetting(pV, "colorInLobbyLeaderboard")) && void 0 !== XV ? XV : null,
              values: null !== (PV = LV.e.getSetting(pV, "lobbyLeaderboardValues")) && void 0 !== PV ? PV : null,
              tags: null !== (tV = LV.e.getSetting(pV, "lobbyLeaderboardTags")) && void 0 !== tV ? tV : null
            }
          }
          return VV
        }), {
          rereads: function(VV) {
            if ("roster" !== VV.kind) return "reset" === VV.kind;
            const {
              members: XV,
              settings: PV
            } = VV;
            return XV || PV.has("colorInLobbyLeaderboard") || PV.has("lobbyLeaderboardValues") || PV.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      TP = {
        cosmeticsUpdated: {
          watch: VV => (0, LV.c)((XV => {
            if ("cosmetics" !== XV.kind) return;
            const PV = (0, kV.f)();
            VV(XV.updates.map((VV => {
              let {
                df: XV,
                af: tV,
                zf: pV
              } = VV;
              return {
                local: XV === PV,
                af: tV,
                zf: pV
              }
            })))
          }))
        }
      };
    var wP = PV(4548),
      nP = PV(2068),
      eP = PV(717),
      sP = PV(44056);
    let YP = !1,
      UP = null;
    const CP = {
      setShopOpen(VV) {
        var XV;
        null === (XV = (0, IV.g)()) || void 0 === XV || XV.send(aV.e.ShopMenuChanged, (0, aV.V)(VV))
      },
      buyShopItem(VV) {
        var XV;
        let {
          categoryKey: PV,
          itemKey: tV,
          userInput: pV
        } = VV;
        null === (XV = (0, IV.g)()) || void 0 === XV || XV.send(aV.e.ItemBought, {
          categoryKey: PV,
          itemKey: tV,
          shopVersion: sV.c.get("_shopVersion"),
          userInput: pV
        })
      }
    };
    let lP = !1;
    var EP = PV(6255);
    const OP = sX.u.LookFrozen | sX.u.ClicksSuppressed;

    function FP(VV, XV) {
      var PV;
      null !== (PV = (0, IV.g)()) && void 0 !== PV && PV.send(VV, XV) || console.warn(`[bloxd-wasm-client] message ${VV} not sent: no live game or the core's command ring is full`)
    }(0, TV.k)(dV.fb, (VV => {
      const XV = (0, iV.f)(dV.fb, VV);
      void 0 !== XV && jV.j.mZ("setDiscordReportKey", XV)
    }));
    const KP = {
      ignorePlayer(VV) {
        FP(aV.e.IgnoreUser, (0, aV.H)({
          hZ: VV
        }))
      },
      reportPlayer(VV) {
        let {
          playerId: XV,
          chatMsgId: PV,
          contextChatMsgIds: tV,
          policy: pV,
          details: fV
        } = VV;
        FP(aV.e.UserReport, (0, aV.pb)({
          uZ: XV,
          vZ: PV,
          policy: pV,
          gg: fV,
          DZ: tV
        }))
      },
      reportWorldCodeChat(VV) {
        let {
          chatMsgId: XV,
          policy: PV,
          details: tV
        } = VV;
        FP(aV.e.UserReport, (0, aV.pb)({
          uZ: "",
          vZ: XV,
          policy: PV,
          gg: tV,
          DZ: []
        }))
      },
      requestDiscordReportKey(VV) {
        FP(aV.e.ReqDiscordReportKey, (0, aV.S)(VV))
      },
      reportLobbyOrGame(VV) {
        let {
          target: XV,
          policy: PV,
          details: tV
        } = VV;
        "customGame" === XV ? FP(aV.e.CustomGameReport, (0, aV.z)({
          policy: PV,
          gg: tV
        })) : FP(aV.e.LobbyReport, (0, aV.L)({
          policy: PV,
          gg: tV
        }))
      },
      updateMyCosmetic(VV) {
        FP(aV.e.UpdateMyCosmetic, (0, aV.ob)(VV))
      },
      holdEmoteWheel(VV) {
        !VV || UX ? (0, EP.i)(OP, VV ? OP : 0) : jV.j.mZ("requestEmoteWheelHoldRelease")
      }
    };
    var rP = PV(44140),
      WP = PV(11060),
      dP = PV(42745);
    const aP = [0, 0, 0],
      iP = [0, 0, 0],
      zP = [0, 0, 0],
      uP = {
        blockAtViewPoint(VV) {
          let {
            x: XV,
            y: PV
          } = VV;
          const tV = (0, IV.g)();
          if (null === tV || void 0 === tV || !tV.renderFrame.hasView) return null;
          const {
            renderFrame: pV,
            clientApi: fV,
            api: SV
          } = tV;
          let gV = 0;
          return (0, dP.d)(((VV, XV, PV) => (gV = fV.getBlockId(VV, XV, PV), 0 !== gV)), pV.cameraPosition, (0, dP.e)((VV => YV.x.viewProj(SV.apiView, 0, VV)), XV, PV, aP), dP.b, iP, zP) ? {
            pos: [iP[0], iP[1], iP[2]],
            normal: [zP[0], zP[1], zP[2]],
            name: (0, WP.f)(gV)
          } : null
        }
      },
      vP = {
        setBlockHighlight(VV) {
          var XV;
          null === (XV = (0, IV.g)()) || void 0 === XV || XV.setBlockHighlight(VV)
        }
      };
    var DP = PV(2312),
      BP = PV(39297),
      QP = PV(44042),
      oP = PV(44142),
      hP = PV(2340),
      qP = PV(278);
    const GP = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      JP = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * GP.fallbackRem,
        asked: new Set
      },
      NP = 2e3,
      RP = 4;
    let MP = [],
      AP = !1,
      yP = !1,
      xP = !1;
    const HP = new Set,
      mP = [];
    let Vt = 0,
      Xt = null;

    function Pt() {
      return AP && (0, BP.l)()
    }

    function tt() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tV.gameBridge.latest("inventory");
      if (xP && !yP) {
        for (const PV of VV.player) {
          var XV;
          if (null !== PV) pt(null !== (XV = PV.icon) && void 0 !== XV ? XV : PV.name, GP)
        }
        for (const VV of [...YV.I, ...MP]) pt(VV, JP);
        It()
      }
    }

    function pt(VV, XV) {
      XV.asked.has(VV) || HP.has(VV) || ("model" === tV.gameBridge.lookup("itemIcon", VV).kind ? (XV.asked.add(VV), mP.push({
        name: VV,
        slot: XV
      })) : HP.add(VV))
    }

    function ft(VV) {
      MP = VV, tt()
    }

    function It() {
      !xP || yP || null !== Xt || 0 === mP.length || Vt >= RP || (Xt = (0, qP.c)((() => {
        Xt = null;
        const VV = mP.shift();
        void 0 !== VV && xP && (Vt++, async function(VV, XV) {
          var PV, pV;
          if (await (0, BP.o)(), !xP) return void XV.asked.delete(VV);
          if (!(0, BP.l)()) return void(yP = !0);
          const fV = window.devicePixelRatio,
            IV = null !== (PV = null === (pV = document.querySelector(XV.icon)) || void 0 === pV ? void 0 : pV.getBoundingClientRect().width) && void 0 !== PV ? PV : 0,
            SV = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            gV = Math.round((IV > 0 ? IV : XV.fallbackRem * SV) * fV);
          try {
            await tV.gameBridge.query("blockIcon", {
              name: VV,
              size: gV,
              lineWidth: (0, hP.b)(fV)
            }) || XV.asked.delete(VV)
          } catch {
            XV.asked.delete(VV)
          }
        }(VV.name, VV.slot).finally((() => {
          Vt--, It()
        })), It())
      }), {
        timeoutMs: NP
      }))
    }
    var St = PV(5803),
      gt = PV(5775),
      jt = PV(44146),
      Zt = PV(5095),
      ct = PV(5104);
    let bt = null,
      kt = null;

    function Lt(VV) {
      const XV = VV.startsWith(ct.l),
        [PV, tV = PV, pV = PV] = (XV ? VV.slice(ct.l.length) : VV).split(ct.h);
      return {
        top: PV,
        left: tV,
        right: pV,
        half: XV
      }
    }

    function Tt(VV) {
      const XV = null === bt ? void 0 : (0, Zt.d)(VV),
        PV = void 0 === XV ? 0 : bt.codes[XV];
      return 0 === PV ? void 0 : bt.pool[PV - 1]
    }
    var wt = PV(5088),
      nt = PV(5764),
      et = PV(5794),
      st = PV(38892),
      Yt = PV(38913);
    const Ut = "item:";
    let Ct = null,
      lt = null,
      Et = null,
      Ot = null,
      Ft = !1,
      Kt = !1;

    function rt() {
      return Kt || (Kt = !0, (0, et.m)().then((VV => {
        VV && (0, DP.d)()
      }))), Et ??= Promise.all([(0, wt.g)(), (kt ??= PV.e(1).then((() => PV(65844))).then((VV => {
        let {
          BLOCK_FACE_RUNS: XV,
          BLOCK_FACES: PV,
          MAX_FACE_ITEM_ID: tV
        } = VV;
        bt = {
          codes: (0, ct.y)(XV, tV + 1),
          pool: PV.split(ct.r).map(Lt)
        }
      }), (VV => {
        throw kt = null, VV
      })), kt), (0, Yt.d)(), PV.e(236).then((() => PV(36454)))]).then((VV => {
        let [, , XV, PV] = VV;
        XV.followBundledTextures(), Ct = XV, lt = PV, (0, DP.d)()
      }), (VV => {
        Et = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", VV)
      })), Et
    }

    function Wt(VV) {
      var XV, PV;
      return null !== (XV = null === (PV = (0, st.i)()) || void 0 === PV ? void 0 : PV.textureUrl(VV)) && void 0 !== XV ? XV : Ct.itemSpriteUrl(VV)
    }

    function dt(VV) {
      var XV, PV;
      return null !== (XV = null === (PV = (0, st.i)()) || void 0 === PV ? void 0 : PV.textureUrl(VV)) && void 0 !== XV ? XV : Ct.blockTextureUrl(VV)
    }

    function it(VV) {
      var XV;
      return null !== (XV = (0, wt.d)(VV)) && void 0 !== XV ? XV : VV
    }

    function zt(VV, XV) {
      var PV, tV, pV;
      return null !== (PV = null !== (tV = null !== (pV = dt(VV)) && void 0 !== pV ? pV : null === XV || void 0 === XV ? void 0 : XV.rotated[VV]) && void 0 !== tV ? tV : null === XV || void 0 === XV ? void 0 : XV.animated[VV]) && void 0 !== PV ? PV : Ct.notFoundUrl()
    }

    function ut(VV) {
      return void 0 !== (0, Zt.d)(VV) ? VV : /^[1-9][0-9]*$/.test(VV) ? (0, Zt.e)(Number(VV)) : void 0
    }

    function vt(VV) {
      var XV;
      if (VV.startsWith(Ut)) {
        var PV;
        const XV = (0, wt.d)(VV.slice(5));
        return null !== (PV = void 0 === XV ? null : Wt(XV)) && void 0 !== PV ? PV : Ct.notFoundUrl()
      }
      return null !== (XV = Ct.particleUrl(VV)) && void 0 !== XV ? XV : Ct.notFoundUrl()
    }

    function Dt(VV, XV) {
      return "StairsBlock" === VV ? VV : XV ? "SlabBlock" : "CubeBlock"
    }
    const Bt = {
        async blockIcon(VV) {
          var XV;
          let {
            name: tV,
            size: pV,
            lineWidth: fV
          } = VV;
          await rt();
          const IV = null !== (XV = ut(tV)) && void 0 !== XV ? XV : tV,
            SV = (0, et.g)(IV, pV, fV);
          if (null !== SV) return SV;
          const gV = Tt(IV),
            jV = (0, Zt.d)(IV),
            ZV = void 0 === jV || null === lt ? void 0 : lt.itemTypeNameOf(jV);
          if (null === Ct || void 0 === gV) return "";
          const cV = [gV.top, gV.left, gV.right].some((VV => null === dt(VV))),
            bV = cV ? await (Ot ??= PV.e(249).then((() => PV(36663))).then((VV => (Ft && (Ft = !1, (0, DP.d)()), {
              rotated: VV.rotatedBlockTextures,
              animated: VV.animatedBlockTextures
            })), (VV => (Ot = null, Ft = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", VV), null))), Ot) : null;
          if (cV && null === bV) return "";
          const kV = {
              top: zt(gV.top, bV),
              left: zt(gV.left, bV),
              right: zt(gV.right, bV),
              itemType: Dt(ZV, gV.half)
            },
            LV = (0, st.g)(),
            TV = 0 === LV ? IV : `${IV}#${LV}`;
          return (await (0, nt.e)()).drawBlockIconUrl(TV, pV, fV, (() => kV))
        }
      },
      Qt = {
        itemIcon: function(VV) {
          var XV, PV, pV, fV;
          if (null === Ct) return rt(), tV.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(VV);
          if ((0, gt.i)(VV)) return {
            kind: "icon",
            url: null !== (PV = null !== (pV = null === (fV = (0, st.i)()) || void 0 === fV ? void 0 : fV.textureUrl(VV)) && void 0 !== pV ? pV : Ct.ingameIconUrl(VV)) && void 0 !== PV ? PV : Ct.notFoundUrl()
          };
          if (VV.startsWith(gt.e)) return {
            kind: "icon",
            url: vt(VV.slice(gt.e.length))
          };
          if (0 === (0, Zt.i)()) return (0, jt.b)(), tV.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(VV);
          const IV = null !== (XV = ut(VV)) && void 0 !== XV ? XV : VV,
            SV = (0, Zt.d)(IV),
            gV = void 0 === SV ? void 0 : lt.itemTypeNameOf(SV);
          if (void 0 !== Tt(IV)) return {
            kind: "drawnBlock"
          };
          const jV = function(VV) {
            var XV;
            return null !== (XV = Wt(it(VV))) && void 0 !== XV ? XV : Ct.notFoundUrl()
          }(IV);
          if ((0, et.i)(IV) && ! function(VV) {
              const XV = (0, st.i)();
              return null !== XV && (null !== XV.textureUrl(it(VV)) || (0, et.c)(VV).some((VV => null !== XV.modelUrl(VV))))
            }(IV)) return {
            kind: "model",
            url: jV,
            drawn: (0, et.h)(IV)
          };
          if ("Gun" === gV) return {
            kind: "gun",
            url: jV
          };
          if (void 0 !== SV && "GrayscaleArmour" === lt.itemTypeOf(SV) || Object.hasOwn(St.d, IV)) {
            var ZV;
            const XV = null !== (ZV = (0, St.f)(VV)) && void 0 !== ZV ? ZV : (0, St.f)(IV);
            if (XV) return {
              kind: "item",
              url: jV,
              tint: XV
            }
          }
          return {
            kind: "item",
            url: jV
          }
        },
        hasIcon: function(VV) {
          return void 0 !== ut(VV) || (0, gt.i)(VV) || VV.startsWith(gt.e)
        },
        isItemName: function(VV) {
          return void 0 !== ut(VV)
        }
      };

    function ot() {
      (0, tV.installPageSources)({
        commands: {
          ...tV.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: QP.s,
          prewarmCreativeIcons: ft
        },
        queries: Bt,
        lookups: {
          ...tV.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...Qt,
          vU: QP.i,
          drawCallStats: oP.g,
          iconsDrawAhead: Pt
        }
      }), (0, DP.d)(), rt(), (0, dX.isWebKit)() || (0, BP.o)(), AP || (AP = !0, jV.j.subscribe("gameJoined", (() => {
        var VV;
        xP = !1, null === (VV = Xt) || void 0 === VV || VV(), Xt = null;
        for (const {
            name: XV,
            slot: PV
          }
          of mP.splice(0)) PV.asked.delete(XV)
      })), jV.j.subscribe("gamePlayable", (() => {
        xP = !0, tt()
      })), tV.gameBridge.subscribe("inventory", tt), tV.gameBridge.subscribe("itemIconsVersion", (() => {
        HP.clear(), tt()
      })))
    }
    var ht = PV(670),
      qt = PV(42748);

    function Gt(VV) {
      if (null === VV || void 0 === VV || !VV.isCoreRunning) return null;
      const {
        api: XV,
        chunks: PV,
        items: tV,
        tables: pV
      } = VV;
      return {
        playerFeet() {
          const VV = XV.jU(XV.localId);
          return null !== VV && void 0 !== VV && VV.every(Number.isFinite) ? VV : null
        },
        chunkBlocks: VV => PV.isLoaded(VV[0], VV[1], VV[2]) ? (VV, XV, tV) => PV.rS(VV, XV, tV) : null,
        blockName: VV => pV.nameOfId(VV),
        inventory: () => ({
          slots: tV.playerItems().map((VV => VV ? {
            name: VV.name,
            amount: VV.amount
          } : null)),
          heldSlot: tV.selectedSlot
        }),
        nearby() {
          const PV = [];
          for (let pV = 0; pV < XV.idStr.length; pV++) {
            var tV;
            const fV = XV.idStr[pV],
              IV = XV.serverIds[pV],
              SV = XV.kinds[pV];
            if (null === fV || XV.isLocal(IV) || SV >>> YV.e !== YV.w.Lifeform) continue;
            const gV = XV.jU(IV),
              jV = ht.o[SV & YV.g];
            gV && void 0 !== jV && PV.push({
              kind: "Player" === jV ? "player" : jV,
              name: null !== (tV = VV.clientApi.getEntityName(fV)) && void 0 !== tV ? tV : null,
              position: gV
            })
          }
          return PV
        },
        droppedItems() {
          let VV = 0;
          for (let PV = 0; PV < XV.idStr.length; PV++) null !== XV.idStr[PV] && XV.kinds[PV] >>> YV.e === YV.w.Item && VV++;
          return VV
        }
      }
    }
    const Jt = {
        worldCodeAiChunk: VV => Promise.resolve((0, qt.e)(Gt((0, IV.g)()), VV)),
        worldCodeAiGameState: () => Promise.resolve((0, qt.f)(Gt((0, IV.g)())))
      },
      Nt = function(VV) {
        const XV = cP(),
          tV = cP(),
          pV = new Set,
          fV = new Set,
          IV = () => {
            var XV, PV;
            return null !== (XV = null === (PV = VV.runtime()) || void 0 === PV ? void 0 : PV.currentViewer) && void 0 !== XV ? XV : null
          };
        let SV = null,
          gV = null;
        const ZV = (VV, XV) => ({
            current: VV,
            watch(PV) {
              let tV = VV();
              return XV.add((() => {
                const XV = VV();
                XV !== tV && (tV = XV, PV(XV))
              }))
            }
          }),
          bV = VV => ({
            watch: XV => (VV.add(XV), () => {
              VV.delete(XV)
            })
          }),
          kV = VV => {
            const XV = IV(),
              PV = null === XV || void 0 === XV ? void 0 : XV.view;
            XV && PV && XV.seek(Math.max(0, Math.min(PV.totalTicks - 1, PV.rc + VV * cV.Sd)))
          },
          LV = {
            replay: ZV((() => {
              var VV;
              const XV = IV(),
                PV = null !== (VV = null === XV || void 0 === XV ? void 0 : XV.view) && void 0 !== VV ? VV : null;
              return null === XV || null === PV || PV.state === cV.Bd.None ? (SV = null, null) : (SV = (0, xV.n)(SV, {
                id: XV.id,
                rc: PV.rc,
                totalTicks: PV.totalTicks,
                Mw: cV.Sd,
                playing: PV.state === cV.Bd.Playing,
                speed: PV.speed,
                cameraMode: PV.cameraMode,
                freecam: "freecam" === PV.cameraMode
              }), SV)
            }), XV),
            replayEdits: ZV((() => {
              var VV;
              const XV = IV(),
                PV = null !== (VV = null === XV || void 0 === XV ? void 0 : XV.view) && void 0 !== VV ? VV : null;
              return null === XV || null === PV || PV.state === cV.Bd.None ? (gV = null, null) : (gV = (0, xV.n)(gV, {
                cameraKeyframes: [...XV.keyframes],
                playbackMark: PV.mark,
                fileName: XV.fileName,
                unsavedChanges: XV.unsavedChanges,
                suggestSaveAs: XV.suggestSaveAs
              }), gV)
            }), XV),
            replayRecorder: ZV((() => {
              var XV, PV;
              return null !== (XV = null === (PV = VV.runtime()) || void 0 === PV ? void 0 : PV.recorder.current) && void 0 !== XV ? XV : gP.c.states.replayRecorder.current()
            }), tV),
            replayVideoExporting: {
              current: fP.d,
              watch: VV => (0, jV.n)("replayViewer|videoExportChanged", (() => {
                VV((0, fP.d)())
              }))
            }
          },
          TV = {
            replayUiActionRequested: bV(fV),
            replayViewerRequested: bV(pV)
          },
          wV = VV => {
            for (const XV of pV) XV(VV)
          },
          nV = () => {
            var tV;
            !0 === (null === (tV = IV()) || void 0 === tV ? void 0 : tV.isOpen) && Promise.all([PV.e(119), PV.e(83)]).then((() => PV(65829))).then((PV => {
              let {
                startWasmReplayVideoExport: tV
              } = PV;
              return tV({
                viewer: IV,
                canvas: () => {
                  var XV, PV;
                  return null !== (XV = null === (PV = VV.canvas) || void 0 === PV ? void 0 : PV.call(VV)) && void 0 !== XV ? XV : null
                },
                watchViewer: XV.add,
                requestViewer: wV
              })
            }), (VV => {
              console.error("Couldn't load the video export", VV), SP.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((VV => {
              console.error("The video export failed", VV)
            }))
          },
          eV = {
            replayAction(VV) {
              if ((0, fP.d)()) return;
              const XV = IV();
              switch (VV) {
                case "replaySkipBack":
                  kV(-1);
                  break;
                case "replaySkipForward":
                  kV(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== XV && void 0 !== XV && XV.view && XV.setSpeed((0, pP.i)(XV.view.speed, "replaySpeedUp" === VV ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === XV || void 0 === XV || XV.addKeyframe()
              }
            },
            setReplayPlaying(VV) {
              var XV, PV;
              (0, fP.d)() || (VV ? null === (XV = IV()) || void 0 === XV || XV.play() : null === (PV = IV()) || void 0 === PV || PV.pause())
            },
            seekReplay(VV) {
              var XV;
              let {
                rc: PV,
                ignorePlaybackMark: tV
              } = VV;
              null === (XV = IV()) || void 0 === XV || XV.seek(PV, null !== tV && void 0 !== tV && tV)
            },
            setReplayCameraMode(VV) {
              var XV;
              null === (XV = IV()) || void 0 === XV || XV.setCameraMode(VV)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(VV) {
              var XV;
              null === (XV = IV()) || void 0 === XV || XV.setKeyframe(VV)
            },
            moveReplayCameraKeyframe(VV) {
              var XV;
              let {
                from: PV,
                to: tV
              } = VV;
              null === (XV = IV()) || void 0 === XV || XV.moveKeyframe(PV, tV)
            },
            deleteReplayCameraKeyframes(VV) {
              var XV;
              let {
                start: PV,
                end: tV
              } = VV;
              null === (XV = IV()) || void 0 === XV || XV.deleteKeyframes(PV, tV)
            },
            setReplayPlaybackMark(VV) {
              var XV;
              null === (XV = IV()) || void 0 === XV || XV.setMark(VV)
            },
            cropReplay(VV) {
              var XV, PV;
              let {
                start: tV,
                end: pV
              } = VV;
              return !(0, fP.d)() && (null !== (XV = null === (PV = IV()) || void 0 === PV ? void 0 : PV.crop(tV, pV)) && void 0 !== XV && XV)
            },
            holdReplayForShaderPackFailure(VV) {
              const XV = IV();
              XV && (XV.holdForShaderPackFailure(), function(VV) {
                Promise.resolve().then((() => PV(4394))).then((XV => {
                  let {
                    shaderPackPage: PV
                  } = XV;
                  PV.block(VV)
                })).catch((VV => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", VV)
                }))
              }(VV))
            },
            exportReplayVideo() {
              nV()
            },
            toggleRecording() {
              var XV;
              null === (XV = VV.runtime()) || void 0 === XV || XV.recorder.toggleRecording()
            },
            saveClip() {
              var XV;
              null === (XV = VV.runtime()) || void 0 === XV || XV.recorder.saveClip()
            },
            setRecorderPrefs(XV) {
              var PV;
              let {
                clipping: tV,
                clipSeconds: pV
              } = XV;
              null === (PV = VV.runtime()) || void 0 === PV || PV.recorder.setPrefs(tV, pV)
            },
            setReplayViewerOpen(XV) {
              var PV;
              (0, wX.g)(XV) && (null === (PV = VV.runtime()) || void 0 === PV || PV.recorder.viewerShown(XV))
            },
            recordFlyingMiddleText(XV) {
              var PV;
              let {
                content: tV,
                NV: pV,
                angle: fV,
                RV: IV
              } = XV;
              null === (PV = VV.runtime()) || void 0 === PV || PV.recorder.recordFlyingText(JSON.stringify(tV), pV, fV, IV)
            },
            dragReplayCamera(XV) {
              var PV;
              let {
                dx: tV,
                dy: pV
              } = XV;
              null === (PV = VV.freecam()) || void 0 === PV || PV.drag(tV, pV)
            },
            moveReplayFreecam(XV) {
              var PV;
              null === (PV = VV.freecam()) || void 0 === PV || PV.move(XV)
            },
            holdReplayFreecamVertical(XV) {
              var PV;
              let {
                action: tV,
                Zg: pV
              } = XV;
              null === (PV = VV.freecam()) || void 0 === PV || PV.holdVertical(tV, pV)
            }
          },
          sV = VV => {
            var XV;
            const PV = IV(),
              tV = null !== (XV = null === PV || void 0 === PV ? void 0 : PV.view) && void 0 !== XV ? XV : null;
            jP.has(VV) ? (VV => {
              for (const XV of fV) XV(VV)
            })(VV) : ZP.has(VV) ? eV.replayAction(VV) : "replayPlayPause" === VV ? PV && tV && tV.state !== cV.Bd.None && eV.setReplayPlaying(tV.state !== cV.Bd.Playing) : "replayChangeCameraMode" === VV ? null === PV || void 0 === PV || PV.cycleCameraMode() : "replayExit" === VV ? !0 === (null === PV || void 0 === PV ? void 0 : PV.inPlayback) && (0, zX.i)((0, IP.f)()) : "replayExportVideo" === VV && nV()
          };
        let YV = !1;
        return {
          states: LV,
          events: TV,
          commands: eV,
          lookups: {
            replayCamera() {
              var XV, PV, tV;
              return !0 !== (null === (XV = IV()) || void 0 === XV ? void 0 : XV.isOpen) ? null : null !== (PV = null === (tV = VV.cameraView) || void 0 === tV ? void 0 : tV.call(VV)) && void 0 !== PV ? PV : null
            },
            leaveGameReloadsPage() {
              var VV;
              return !0 === (null === (VV = IV()) || void 0 === VV ? void 0 : VV.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var VV;
              const PV = !0 === (null === (VV = IV()) || void 0 === VV ? void 0 : VV.inPlayback);
              PV !== YV && (YV = PV, jV.j.mZ("connectedGameChanged")), XV.fire()
            },
            recorderChanged: tV.fire,
            keyDown: VV => {
              var XV;
              switch (VV) {
                case "recordGame":
                  return void eV.toggleRecording();
                case "recordClip":
                  return void((0, wX.c)() || eV.saveClip())
              }(0, fP.d)() || ("replayViewerOpen" !== VV ? VV.startsWith("replay") && ((0, wX.c)() || !0 === (null === (XV = IV()) || void 0 === XV ? void 0 : XV.inPlayback)) && sV(VV) : wV("toggle"))
            }
          }
        }
      }({
        runtime: pV.n,
        cameraView: () => {
          var VV;
          const XV = null === (VV = (0, IV.g)()) || void 0 === VV ? void 0 : VV.renderFrame;
          if (!XV) return null;
          const [PV, tV, pV] = XV.cameraPosition, [fV, SV, gV] = XV.cameraDirection;
          return {
            position: [PV, tV, pV],
            direction: [fV, SV, gV]
          }
        },
        canvas: () => {
          var VV, XV, PV;
          return null !== (VV = null === (XV = (PV = (0, fV.I)()).canvas) || void 0 === XV ? void 0 : XV.call(PV)) && void 0 !== VV ? VV : null
        },
        freecam: pV.k
      }),
      Rt = {
        states: {
          ...jX,
          ...kX.m,
          ...Nt.states,
          ...LP,
          ...hV
        },
        events: {
          ...ZX,
          ...wV,
          ...kX.g,
          ...FV.b,
          ...rP.j,
          ...Nt.events,
          ...TP,
          ...OV.g
        },
        commands: {
          ...EV,
          ...cX,
          ...nV,
          ...kX.d,
          ...xX,
          ...KP,
          ...OV.e,
          ...DX,
          ...Nt.commands,
          ...CP,
          ...qV,
          ...vP,
          ...LX
        },
        queries: {
          ...kX.i,
          ...Jt
        },
        lookups: {
          ...bX,
          ...uV,
          ...rP.k,
          ...Nt.lookups,
          ...lV,
          ...tP,
          ...uP,
          ...GV
        }
      };

    function Mt() {
      (0, SV.h)(TV.l), (0, pV.q)(Nt.feed), (0, FV.c)(), HX || (HX = !0, (0, TV.k)(dV.f, (VV => {
        const XV = (0, iV.f)(dV.f, VV);
        "string" === typeof XV && Promise.resolve().then((() => PV(5447))).then((VV => {
          let {
            onCosmeticPackGranted: PV
          } = VV;
          PV(XV)
        }))
      })), (0, TV.k)(dV.ab, (VV => {
        const XV = (0, iV.f)(dV.ab, VV);
        "number" === typeof XV && jV.j.mZ("serverUpdating", Date.now() + XV, !0)
      })), (0, TV.k)(dV.u, (VV => {
        const XV = (0, iV.f)(dV.u, VV);
        if ((0, iV.c)(XV)) {
          const {
            xX: VV,
            HX: PV
          } = XV;
          (0, AX.c)({
            xX: "string" === typeof VV ? VV : null,
            HX: "string" === typeof PV ? PV : null
          })
        }
      })), (0, TV.k)(ZV.wc.NewUiRequest, (VV => {
        const XV = (0, iV.j)(VV);
        (0, iV.c)(XV) && "number" === typeof XV.id && (0, iV.c)(XV.clientParameters) && (0, yX.g)(XV.id, XV.clientParameters)
      })), (0, TV.k)(dV.R, (VV => {
        const XV = (0, iV.f)(dV.R, VV);
        "number" === typeof XV && (0, yX.j)(XV)
      })), (0, TV.h)(yX.c), (0, TV.k)(ZV.wc.UiRequestPopup, (VV => {
        const XV = (0, iV.j)(VV);
        if ((0, iV.c)(XV) && "number" === typeof XV.id && ("string" === typeof XV.text || (0, iV.c)(XV.text) && "string" === typeof XV.text.translationKey)) {
          const VV = XV.id;
          (0, yX.n)(VV, XV.text, !0 === XV.destructive, (XV => {
            xX.answerUiRequest({
              id: VV,
              BZ: XV
            })
          }))
        }
      })), (0, TV.k)(ZV.wc.TopRightHelper, (VV => {
        const XV = (0, iV.j)(VV);
        void 0 !== XV && jV.j.mZ("TopRightHelper", XV, !0)
      })), (0, TV.k)(ZV.wc.TaskProgress, (VV => {
        const XV = (0, iV.j)(VV);
        (0, iV.c)(XV) && "string" === typeof XV.taskId && "number" === typeof XV.progress && (0, MX.c)({
          taskId: XV.taskId,
          progress: XV.progress
        })
      }))), lP || (lP = !0, (0, TV.k)(dV.j, (VV => {
        const XV = (0, iV.f)(dV.j, VV);
        (0, iV.c)(XV) && jV.j.mZ("showShopFromServer", {
          toggle: XV.zV,
          uV: XV.uV
        }, !0)
      })), (0, TV.k)(ZV.wc.OverShopInfo, (VV => {
        const XV = (0, iV.j)(VV);
        (0, iV.c)(XV) && jV.j.mZ("overShopInfo", XV.info, !0)
      })), (0, TV.k)(ZV.wc.ShowShopTutorial, (() => {
        jV.j.mZ("showShopTutorial", null, !0)
      }))), YP || (YP = !0, (0, TV.g)((() => {
        var VV;
        (0, wP.resetLeaveEvents)(), null === (VV = UP) || void 0 === VV || VV(), UP = (0, TV.c)() ? (0, eP.onVisitSessionGameServerConnected)(TV.c) : null, (0, TV.c)() || jV.j.TY()
      })), (0, TV.k)(ZV.wc.SetCookie, (VV => {
        const XV = (0, iV.j)(VV),
          PV = (0, zX.d)().gameNameWithVariation;
        (0, iV.c)(XV) && "string" === typeof XV.key && null !== PV && (0, nP.setCookie)(PV, XV.key, XV.value)
      })), (0, TV.k)(ZV.wc.LeaveValues, (VV => {
        const XV = (0, iV.j)(VV);
        if ((0, iV.c)(XV) && "string" === typeof XV.leaveEventType) {
          const {
            leaveEventType: VV,
            category: PV,
            subCategory: tV,
            value: pV
          } = XV;
          (0, wP.updateLeaveValue)({
            leaveEventType: VV,
            category: PV,
            subCategory: tV,
            value: pV
          })
        }
      })), (0, TV.k)(ZV.wc.CustomAnalyticsEvent, (VV => {
        const XV = (0, iV.j)(VV);
        if ((0, iV.c)(XV) && "string" === typeof XV.cat1) {
          const {
            cat1: VV,
            cat2: PV,
            cat3: tV,
            value: pV
          } = XV;
          (0, wP.logCustomAnalyticsEvent)({
            cat1: VV,
            cat2: PV,
            cat3: tV,
            value: pV
          })
        }
      })), (0, TV.k)(ZV.wc.ProgressionEvent, (VV => {
        const XV = (0, iV.j)(VV);
        if ((0, iV.c)(XV)) {
          const {
            type: VV,
            location1: PV,
            location2: tV,
            location3: pV,
            score: fV
          } = XV;
          (0, wP.logProgressionEvent)({
            type: VV,
            location1: PV,
            location2: tV,
            location3: pV,
            score: fV
          })
        }
      })), (0, TV.k)(ZV.wc.ResourceEvent, (VV => {
        const XV = (0, iV.j)(VV);
        if ((0, iV.c)(XV)) {
          const {
            type: VV,
            resourceType: PV,
            amount: tV,
            category: pV,
            itemName: fV
          } = XV;
          (0, wP.logResourceEvent)({
            type: VV,
            resourceType: PV,
            amount: tV,
            category: pV,
            itemName: fV
          })
        }
      })), (0, TV.k)(ZV.wc.LeaderboardResponse, (VV => {
        const XV = (0, iV.j)(VV);
        if ((0, iV.c)(XV)) {
          const {
            category: VV,
            timeframe: PV,
            data: tV
          } = XV;
          jV.j.mZ("leaderboardResponse", {
            category: VV,
            timeframe: PV,
            data: tV
          })
        }
      })), (0, TV.k)(dV.o, (VV => {
        const XV = (0, iV.f)(dV.o, VV);
        "string" === typeof XV && (0, sP.e)(VV.conn, XV)
      })), (0, TV.k)(dV.q, (VV => {
        const XV = (0, iV.f)(dV.q, VV);
        "string" === typeof XV && console.error(`[logErrorToConsole]: ${XV}`)
      }))), DV(), (0, rP.e)(), vX || (vX = !0, (0, TV.k)(dV.e, (VV => {
        const XV = (0, iV.f)(dV.e, VV);
        void 0 !== XV && (0, uX.j)(XV)
      }))), RX(), rX(), RV || (RV = !0, (0, fV.w)(MV)), tV.gameBridge.attach(Rt), ot()
    }
  },
  38913: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      d: () => SV
    });
    var tV = PV(38915);
    let pV = null,
      fV = null;

    function IV() {
      return pV ??= PV.e(78).then((() => PV(44289))).catch((VV => {
        throw pV = null, VV
      })), pV
    }

    function SV() {
      return fV ??= Promise.all([IV(), (0, tV.e)()]).then((VV => {
        let [XV] = VV;
        return XV
      }), (VV => {
        throw fV = null, VV
      })), fV
    }
  },
  38920: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV
    });
    const tV = {
      wait: function(VV) {
        return new Promise((XV => {
          setTimeout(XV, VV)
        }))
      },
      stallMs: 2e4
    };
    class pV {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tV;
        this.url = VV, this.options = XV, this.timing = PV, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = VV
      }
      ready() {
        if (null === this.fetched) {
          const VV = new AbortController;
          this.fetchAbort = VV, this.fetched = this.fetchWithRetries(VV.signal).then((XV => (this.fetchAbort === VV && (this.fetchAbort = null), XV)))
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
      async fetchWithRetries(VV) {
        for (let XV = 0;; XV++) {
          const PV = new URL(this.url);
          if (XV > 0 && PV.searchParams.set("cache-bust", `${Date.now()}-${XV}`), await this.fetchWhole(PV, VV)) return this.scriptUrl = PV, !0;
          if (XV >= 3 || VV.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** XV), VV.aborted) return !1
        }
      }
      async fetchWhole(VV, XV) {
        const PV = new AbortController;
        let tV;
        const pV = () => {
            clearTimeout(tV), tV = setTimeout((() => {
              PV.abort()
            }), this.timing.stallMs)
          },
          fV = () => {
            PV.abort()
          };
        XV.addEventListener("abort", fV, {
          once: !0
        }), pV();
        try {
          var IV;
          const XV = await fetch(VV, {
            signal: PV.signal
          });
          if (!XV.ok) return !1;
          const tV = null === (IV = XV.body) || void 0 === IV ? void 0 : IV.getReader();
          if (!tV) return !1;
          for (;;) {
            const {
              done: VV
            } = await tV.read();
            if (VV) return !0;
            pV()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(tV), XV.removeEventListener("abort", fV)
        }
      }
    }
  },
  39948: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => tV
    });
    const tV = {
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
  41985: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => tV,
      g: () => pV
    });
    const tV = ["description", "label"];

    function pV(VV) {
      const XV = VV.type;
      return {
        type: XV,
        params: VV[XV]
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);