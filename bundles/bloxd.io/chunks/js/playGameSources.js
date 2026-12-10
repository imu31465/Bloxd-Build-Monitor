export const id = 60;
export const ids = [60];
export const modules = {
  44195: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => HN,
      h: () => VN,
      l: () => ON
    });
    const tN = 6e3;

    function ON(NN, nN) {
      return [Math.floor(NN[0] / nN) * nN, Math.floor(NN[1] / nN) * nN, Math.floor(NN[2] / nN) * nN]
    }

    function VN(NN) {
      const nN = (null !== NN && void 0 !== NN ? NN : "").match(/-?\d+(?:\.\d+)?/g);
      return nN && nN.length >= 3 ? [Number(nN[0]), Number(nN[1]), Number(nN[2])] : null
    }

    function uN(NN, nN) {
      return NN === nN ? String(NN) : `${NN}-${nN}`
    }

    function KN(NN, nN, eN, tN) {
      const ON = [];
      let VN = new Map;
      for (let uN = NN[2]; uN < NN[2] + nN; uN++) {
        const KN = new Map;
        let HN = NN[0];
        for (; HN < NN[0] + nN;) {
          const ON = tN(HN, eN, uN);
          let FN = HN;
          for (; FN + 1 < NN[0] + nN && tN(FN + 1, eN, uN) === ON;) FN++;
          if (null !== ON) {
            const NN = `${HN} ${FN} ${ON}`,
              nN = VN.get(NN);
            nN ? (nN.z1 = uN, VN.delete(NN), KN.set(NN, nN)) : KN.set(NN, {
              x0: HN,
              x1: FN,
              z0: uN,
              z1: uN,
              name: ON
            })
          }
          HN = FN + 1
        }
        ON.push(...VN.values()), VN = KN
      }
      return ON.push(...VN.values()), ON.sort(((NN, nN) => NN.z0 - nN.z0 || NN.x0 - nN.x0)).map((NN => `x${uN(NN.x0,NN.x1)} z${uN(NN.z0,NN.z1)} ${NN.name}`))
    }

    function HN(NN, nN, eN, ON) {
      let VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tN;
      const HN = [NN[0] + nN - 1, NN[1] + nN - 1, NN[2] + nN - 1],
        FN = null !== ON && ON.every(((nN, eN) => Math.floor(nN) >= NN[eN] && Math.floor(nN) <= HN[eN])),
        fN = [`The chunk from ${NN.join(" ")} to ${HN.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== ON && fN.push(`The player's feet are at ${ON.map(Math.floor).join(" ")}, ${FN?"in this chunk":"outside this chunk"}.`);
      const rN = [];
      for (let tN = NN[1]; tN <= HN[1]; tN++) {
        const ON = KN(NN, nN, tN, eN).join("; "),
          VN = rN[rN.length - 1];
        (null === VN || void 0 === VN ? void 0 : VN.boxes) === ON ? VN.to = tN : rN.push({
          from: tN,
          to: tN,
          boxes: ON
        })
      }
      const dN = rN.filter((NN => "" !== NN.boxes));
      0 === dN.length && fN.push("It is all air.");
      let LN = fN.join("\n").length;
      for (const tN of dN) {
        const NN = `y${uN(tN.from,tN.to)}: ${tN.boxes}`;
        if (LN += NN.length + 1, LN > VN) {
          fN.push(`Cut short: the layers from y${tN.from} up aren't shown, as there are too many blocks.`);
          break
        }
        fN.push(NN)
      }
      return fN.join("\n")
    }
  },
  11605: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON
    });
    var tN = eN(21);

    function ON() {
      return !tN.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  41105: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => uN,
      g: () => VN,
      j: () => ON
    });
    const tN = [.25, .5, 1, 2, 4, 8, 16];

    function ON(NN, nN) {
      const eN = tN;
      let ON = eN.indexOf(NN);
      return -1 === ON && (ON = eN.findIndex((nN => nN >= NN)), -1 === ON && (ON = eN.length - 1)), "up" === nN ? eN[Math.min(ON + 1, eN.length - 1)] : eN[Math.max(ON - 1, 0)]
    }

    function VN(NN) {
      return NN <= tN[0]
    }

    function uN(NN) {
      return NN >= tN[tN.length - 1]
    }
  },
  43423: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN,
      e: () => uN
    });
    var tN = eN(27);
    let ON = !1;

    function VN() {
      return ON
    }

    function uN(NN) {
      ON !== NN && (ON = NN, tN.k.dr("replayViewer|videoExportChanged"))
    }
  },
  40561: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      g: () => uN,
      h: () => KN
    });
    let tN = !1;
    const ON = [];

    function VN() {
      return tN
    }

    function uN(NN) {
      if (tN === NN) return !1;
      tN = NN;
      for (const nN of ON) nN();
      return !0
    }

    function KN(NN) {
      ON.push(NN)
    }
  },
  43372: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN
    });
    var tN = eN(27),
      ON = eN(2468);

    function VN(NN) {
      let {
        taskId: nN,
        progress: eN
      } = NN;
      const tN = ON.e.get("_tasks");
      null !== tN && void 0 !== tN && tN[nN] && ON.e.apply({
        _tasks: {
          ...tN,
          [nN]: {
            ...tN[nN],
            progress: eN
          }
        }
      })
    }
    tN.k.subscribe("clientTaskProgress", (NN => {
      VN(NN)
    }))
  },
  11511: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => KN,
      c: () => VN,
      e: () => uN,
      h: () => HN
    });
    var tN = eN(2468);

    function ON() {
      var NN, nN;
      return null !== (NN = null === (nN = tN.e.get("_spectatorHud")) || void 0 === nN ? void 0 : nN.watchingId) && void 0 !== NN ? NN : null
    }

    function VN() {
      return null !== ON()
    }

    function uN(NN) {
      return function() {
        VN() || NN(...arguments)
      }
    }

    function KN(NN, nN) {
      if (null === NN || void 0 === NN) return !1;
      const eN = ON();
      return null === eN ? nN(NN) : `${NN}` === `${eN}`
    }

    function HN(NN) {
      let nN = ON();
      return tN.e.subscribe("_spectatorHud", (() => {
        const eN = ON();
        eN !== nN && (nN = eN, NN(eN))
      }))
    }
  },
  44163: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => jN,
      d: () => hN,
      f: () => rN,
      j: () => LN,
      l: () => BN,
      m: () => fN,
      n: () => HN,
      o: () => dN,
      p: () => RN
    });
    var tN = eN(4016),
      ON = eN(2468);

    function VN(NN) {
      return (0, tN.h)(ON.e.get("_spectatorHud"), NN, ON.e.get(NN))
    }
    var uN = eN(27),
      KN = eN(2482);
    const HN = (0, KN.j)((function() {
        var NN, nN, eN, tN;
        return {
          health: null !== (NN = VN("_health")) && void 0 !== NN ? NN : null,
          maxHealth: null !== (nN = VN("_totalMaxHealth")) && void 0 !== nN ? nN : null,
          shield: null !== (eN = VN("_shield")) && void 0 !== eN ? eN : null,
          maxShield: null !== (tN = VN("maxShield")) && void 0 !== tN ? tN : null
        }
      }), [], (0, KN.g)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
      FN = [{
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

    function fN(NN, nN) {
      return FN[(NN ? 2 : 0) + (nN ? 1 : 0)]
    }
    const rN = (0, KN.j)((function() {
      var NN;
      return null !== (NN = VN("_aura")) && void 0 !== NN ? NN : null
    }), [], (0, KN.g)("_aura", "_spectatorHud"));

    function dN(NN) {
      return {
        watch: nN => (0, uN.l)("shotPlayer", (eN => {
          let {
            playerId: tN,
            damage: ON,
            wasCrit: VN,
            fL: uN
          } = eN;
          NN(tN) && nN({
            damage: ON,
            wasCrit: VN,
            fL: uN
          })
        }))
      }
    }

    function LN(NN) {
      return (0, KN.b)("chat", (nN => {
        let {
          serverChatMsgId: eN,
          worldCodeLineId: tN,
          content: ON,
          chatterEId: VN,
          chatterObjectsToReplay: uN
        } = nN;
        return {
          serverChatMsgId: null !== eN && void 0 !== eN ? eN : null,
          worldCodeLineId: null !== tN && void 0 !== tN ? tN : null,
          content: ON,
          author: VN ? NN(VN) : null,
          hiddenFromReplay: !0 === uN
        }
      }))
    }
    const BN = (0, KN.b)("chatRemoved");
    class jN {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const eN = this.shown;
        return NN !== this.needed && (this.needed = NN, this.neededSince = nN, null === NN && (this.shown = null)), this.shown !== this.needed && nN - this.neededSince > 200 && (this.shown = this.needed), this.shown !== eN
      }
    }

    function TN(NN) {
      return [{
        translationKey: `touchKeys:${NN}`
      }]
    }
    const hN = {
      open: TN("open"),
      close: TN("close"),
      milk: TN("milk"),
      shear: TN("shear"),
      tame: TN("tame"),
      feed: TN("feed"),
      ride: TN("ride")
    };

    function RN(NN) {
      return [{
        translationKey: "touchKeys:tameWith"
      }, " ", {
        icon: NN
      }]
    }
  },
  39918: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => KN,
      e: () => uN
    });
    var tN = eN(5759);
    let ON = null,
      VN = null;

    function uN() {
      return VN ??= eN.e(276).then((() => eN(39711))).then((NN => {
        let {
          ITEM_SPRITES: nN,
          ITEM_SPRITES_WITHOUT_FILE: eN,
          ITEM_FILES_WITHOUT_SPRITE: VN
        } = NN;
        ON = function(NN, nN, eN) {
          const ON = new Set,
            VN = (0, tN.A)(nN);
          let uN = 0;
          for (const [tN, KN] of NN.entries()) tN === VN[uN] ? uN++ : ON.add(KN);
          if ("" !== eN)
            for (const KN of eN.split(tN.w)) ON.add(KN);
          return ON
        }(nN.split(tN.w), eN, VN)
      }), (NN => {
        throw VN = null, NN
      })), VN
    }

    function KN(NN) {
      var nN, eN;
      return null !== (nN = null === (eN = ON) || void 0 === eN ? void 0 : eN.has(NN)) && void 0 !== nN && nN
    }
  },
  44186: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN,
      h: () => VN,
      i: () => ON
    });
    const tN = 128;

    function ON(NN, nN, eN, tN) {
      const ON = 2 * nN - 1,
        VN = 1 - 2 * eN,
        uN = NN(0) - ON * NN(3),
        KN = NN(4) - ON * NN(7),
        HN = NN(8) - ON * NN(11),
        FN = NN(1) - VN * NN(3),
        fN = NN(5) - VN * NN(7),
        rN = NN(9) - VN * NN(11);
      tN[0] = KN * rN - HN * fN, tN[1] = HN * FN - uN * rN, tN[2] = uN * fN - KN * FN;
      const dN = tN[0] * NN(3) + tN[1] * NN(7) + tN[2] * NN(11) < 0 ? -1 : 1,
        LN = Math.hypot(tN[0], tN[1], tN[2]) * dN;
      return tN[0] /= LN, tN[1] /= LN, tN[2] /= LN, tN
    }

    function VN(NN, nN, eN, tN, ON, VN) {
      const uN = [Math.floor(nN[0]), Math.floor(nN[1]), Math.floor(nN[2])],
        KN = [0, 0, 0],
        HN = [1 / 0, 1 / 0, 1 / 0],
        FN = [1 / 0, 1 / 0, 1 / 0];
      for (let dN = 0; dN < 3; dN++) KN[dN] = Math.sign(eN[dN]), 0 !== KN[dN] && (FN[dN] = Math.abs(1 / eN[dN]), HN[dN] = (uN[dN] + (KN[dN] > 0 ? 1 : 0) - nN[dN]) / eN[dN]);
      let fN = 0,
        rN = Math.abs(eN[0]) > Math.abs(eN[1]) ? 0 : 1;
      for (Math.abs(eN[2]) > Math.abs(eN[rN]) && (rN = 2); fN <= tN;) {
        if (NN(uN[0], uN[1], uN[2])) return ON[0] = uN[0], ON[1] = uN[1], ON[2] = uN[2], VN[0] = 0, VN[1] = 0, VN[2] = 0, VN[rN] = -KN[rN], !0;
        rN = HN[0] < HN[1] ? 0 : 1, HN[2] < HN[rN] && (rN = 2), fN = HN[rN], uN[rN] += KN[rN], HN[rN] += FN[rN]
      }
      return !1
    }
  },
  37253: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => BN,
      c: () => LN,
      g: () => fN,
      k: () => rN,
      n: () => HN,
      r: () => FN,
      u: () => KN
    });
    var tN = eN(2892),
      ON = eN(27);
    const VN = {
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

    function uN() {
      return (0, tN.n)("frame")
    }

    function KN(NN, nN) {
      if (!uN()) return nN();
      const eN = performance.now();
      try {
        return nN()
      } finally {
        const nN = performance.now() - eN;
        VN[NN] += nN, VN.maxMs = Math.max(VN.maxMs, nN)
      }
    }

    function HN(NN) {
      uN() && (NN ? VN.modelPageDraws++ : VN.pageDraws++)
    }

    function FN() {
      uN() && VN.workerDraws++
    }

    function fN() {
      uN() && VN.workerAskedMs < 0 && (VN.workerAskedMs = performance.now())
    }

    function rN() {
      uN() && VN.workerStartedMs < 0 && (VN.workerStartedMs = performance.now())
    }
    let dN = null;

    function LN() {
      return dN
    }

    function BN() {
      return {
        ...VN
      }
    }
    ON.k.subscribe("gameJoined", (() => {
      uN() && (VN.maxMs = 0, dN = {
        atJoin: BN(),
        joinedMs: performance.now()
      })
    }))
  },
  40406: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => sN,
      g: () => cN,
      h: () => JN,
      i: () => YN,
      j: () => iN
    });
    var tN = eN(935),
      ON = eN(125);
    const VN = new(eN(39745).c)(new URL(eN.p + eN.u(3), eN.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var uN = eN(1211),
      KN = eN(2774),
      HN = eN(37253);
    const FN = 1e4,
      fN = 3e4;
    let rN = null,
      dN = null,
      LN = null,
      BN = !1,
      jN = 0;
    const TN = new Map;
    let hN = null;
    const RN = new Map,
      XN = new Map;

    function YN(NN) {
      const nN = new Promise(((nN, eN) => {
        const tN = new Image;
        tN.crossOrigin = "anonymous", tN.fetchPriority = "high", tN.onload = () => {
          nN(tN)
        }, tN.onerror = () => {
          eN(new Error(`A block icon's texture did not load: ${NN.slice(0,100)}`))
        }, tN.src = NN
      }));
      return (0, KN.i)(nN)
    }

    function gN(NN) {
      var nN, eN;
      BN || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${NN}`), BN = !0, null === (nN = rN) || void 0 === nN || nN.terminate(), rN = null, dN = null, RN.clear(), XN.clear();
      for (const tN of TN.values()) tN(null);
      TN.clear(), null === (eN = hN) || void 0 === eN || eN()
    }

    function JN() {
      return null !== dN
    }

    function iN() {
      return (0, HN.g)(), LN ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === tN.c.ios_icon_worker_v1 && (0, ON.isWebKit)()) return;
        try {
          rN = await async function() {
            return await VN.ready(), VN.start()
          }()
        } catch (KN) {
          return void gN(`did not start (${String(KN)})`)
        }
        let NN = () => {};
        const nN = new Promise((nN => {
          NN = nN
        }));
        rN.onmessage = nN => {
          let {
            data: eN
          } = nN;
          if ("started" === eN.type) dN = rN, (0, HN.k)(), NN();
          else if ("failed" === eN.type) gN(`failed a draw (${eN.message})`);
          else {
            var tN;
            const NN = TN.get(eN.id);
            NN && ((0, HN.r)(), NN(eN.url), TN.delete(eN.id)), null === (tN = hN) || void 0 === tN || tN()
          }
        }, rN.onerror = nN => {
          nN.preventDefault(), gN(`stopped (${nN.message||"its script did not load or run"})`), NN()
        };
        const eN = `did not start in ${fN/1e3} s`;
        await (0, uN.k)(nN, fN, eN).catch((() => {
          gN(eN)
        }))
      }(), LN
    }

    function wN() {
      if (null !== hN || 0 === TN.size) return;
      const NN = new Promise((NN => {
          hN = NN
        })),
        nN = `did not answer in ${FN/1e3} s`;
      (0, uN.k)(NN, FN, nN).then((() => {
        hN = null, wN()
      }), (() => {
        hN = null, gN(nN)
      }))
    }

    function ZN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      NN.postMessage(nN, eN)
    }

    function bN(NN, nN, eN, tN) {
      let ON = nN.get(eN);
      return void 0 === ON && (ON = tN().then((async nN => {
        let {
          image: eN,
          request: tN
        } = nN;
        try {
          const nN = await createImageBitmap(eN);
          ZN(NN, tN(nN), [nN])
        } catch (ON) {
          gN(`could not take an image (${String(ON)})`)
        }
      })), ON.catch((() => {
        nN.get(eN) === ON && nN.delete(eN)
      })), nN.set(eN, ON)), ON
    }
    async function GN(NN, nN) {
      iN();
      const eN = dN;
      if (null === eN) return null;
      if (await NN(eN), dN !== eN) return null;
      const tN = ++jN;
      return new Promise((NN => {
        TN.set(tN, NN), ZN(eN, nN(tN)), wN()
      }))
    }

    function sN(NN, nN, eN) {
      return GN((nN => Promise.all([NN.top, NN.left, NN.right].map((NN => function(NN, nN) {
        return bN(NN, RN, nN, (async () => ({
          image: await YN(nN),
          request: NN => ({
            type: "texture",
            url: nN,
            bitmap: NN
          })
        })))
      }(nN, NN))))), (tN => ({
        type: "draw",
        id: tN,
        ...NN,
        size: nN,
        outlineWidth: eN
      })))
    }

    function cN(NN, nN, eN, tN) {
      return GN((eN => function(NN, nN, eN) {
        return bN(NN, XN, nN, (async () => {
          const {
            texture: NN,
            ...tN
          } = await eN();
          return {
            image: await YN(NN),
            request: NN => ({
              type: "model",
              name: nN,
              bitmap: NN,
              geometry: tN
            })
          }
        }))
      }(eN, NN, nN)), (nN => ({
        type: "drawModel",
        id: nN,
        name: NN,
        size: eN,
        outlineWidth: tN
      })))
    }
  },
  44160: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON
    });
    var tN = eN(2378);

    function ON(NN, nN, eN) {
      return (0, tN.j)(NN, nN) < eN
    }
  },
  42589: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN,
      c: () => ON
    });
    const tN = 100;
    class ON {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.shown = 0, this.lastReadAt = 0, this.breakingSince = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY, this.settleMs = void 0, this.settleMs = NN
      }
      read(NN, nN, eN) {
        const tN = Math.max(this.lastReadAt, this.lastBreakingAt + 200),
          ON = Math.max(0, this.shown - Math.max(0, NN - tN) / 1500);
        if (nN) {
          NN - this.lastBreakingAt > 200 && (this.breakingSince = NN), this.lastBreakingAt = NN;
          const nN = Math.min(1, Math.max(0, eN));
          this.shown = NN - this.breakingSince < this.settleMs ? Math.min(ON, nN) : nN
        } else this.shown = ON;
        return this.lastReadAt = NN, this.shown
      }
      reset() {
        this.shown = 0, this.lastBreakingAt = Number.NEGATIVE_INFINITY
      }
    }
  },
  11509: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON
    });
    var tN = eN(1490);

    function ON(NN, nN) {
      var eN, ON;
      try {
        const eN = (0, tN.c)();
        if ("function" === typeof eN) {
          const tN = new eN(NN, nN);
          if (tN.type === NN) return tN
        }
      } catch {}
      const VN = document.createEvent("Event");
      return VN.initEvent(NN, null !== (eN = null === nN || void 0 === nN ? void 0 : nN.bubbles) && void 0 !== eN && eN, null !== (ON = null === nN || void 0 === nN ? void 0 : nN.cancelable) && void 0 !== ON && ON), VN
    }
  },
  40539: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => dN,
      i: () => fN,
      j: () => LN,
      l: () => rN
    });
    var tN = eN(448),
      ON = eN(1071),
      VN = eN(1085),
      uN = eN(40);
    const KN = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      HN = "playSessionGameNameWithVariation",
      FN = "wasMatchmakePlayer";

    function fN() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN.i;
      (0, VN.k)(NN, KN)
    }

    function rN() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN.i).setItem(FN, !0)
    }

    function dN() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN.i;
      return (0, VN.e)(NN, KN)
    }

    function LN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uN.i;
      const eN = (0, VN.e)(nN, KN),
        fN = function(NN) {
          const nN = NN.getItem(HN);
          return "string" !== typeof nN ? null : nN
        }(nN),
        rN = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN.i).getItem(FN)
        }(nN);
      let dN;
      return dN = null !== eN && null !== fN && (0, VN.h)(nN, KN) && function(NN, nN, eN) {
          const ON = (0, tN.sc)(NN),
            VN = (0, tN.sc)(nN),
            uN = (0, tN.mc)(NN),
            KN = (0, tN.mc)(nN);
          return !(ON !== VN || !eN) || ON === VN && uN === KN
        }(fN, NN, rN) ? eN : (0, ON.g)(), (0, VN.n)(nN, KN, dN), nN.setItem(HN, NN),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN.i).removeItem(FN)
        }(nN), dN
    }
  },
  43361: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => fN
    });
    var tN = eN(423),
      ON = eN(138),
      VN = eN(21),
      uN = eN(1635),
      KN = eN(1650),
      HN = eN(1875),
      FN = eN(40539);

    function fN(NN) {
      let {
        QN: nN,
        lN: eN
      } = NN;
      const fN = null !== nN && void 0 !== nN ? nN : (0, KN.b)().gameNameWithVariation;
      (0, tN.D)(fN) && ((0, FN.l)(), (0, uN.eb)((() => {
        console.log("Received matchmaking order from game server to game", nN), (0, VN.o)("inGameReplay"), (0, HN.navigatePreserveSearch)((0, ON.d)(fN, null !== eN && void 0 !== eN ? eN : void 0))
      }), "video_start"))
    }
  },
  43545: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN
    });
    var tN = eN(27),
      ON = eN(2400);

    function VN(NN) {
      var nN, eN;
      const VN = (0, ON.l)(null !== (nN = null === (eN = ON.s.toggleFreeCam) || void 0 === eN ? void 0 : eN[0]) && void 0 !== nN ? nN : null);
      tN.k.dr("showBottomMessage", {
        message: `Free Camera ${NN?"Enabled":"Disabled"}${VN?` - Press ${VN} to toggle`:""}`,
        timeoutLength: 2e3,
        type: "Warning"
      })
    }
  },
  43354: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => fN,
      h: () => HN,
      i: () => FN,
      l: () => rN
    });
    var tN = eN(2428),
      ON = eN(27),
      VN = eN(1666),
      uN = eN(1492);
    const KN = new Map;

    function HN(NN, nN) {
      ON.k.dr("newUiRequest", {
        id: NN,
        clientParameters: nN
      }, !0)
    }

    function FN(NN) {
      ON.k.dr("removeUiRequest", NN, !0);
      const nN = KN.get(NN);
      nN && (nN.tearDownNotification(), KN.delete(NN))
    }

    function fN() {
      ON.k.dr("clearUiRequests");
      for (const NN of KN.values()) NN.tearDownNotification();
      KN.clear()
    }

    function rN(NN, nN, eN, ON) {
      const HN = "string" === typeof nN ? {
          translationKey: nN
        } : nN,
        FN = VN.NotificationProvider.showPromptPopup({
          title: HN.translationKey,
          textOpts: {
            title: (0, uN.h)(HN.params, tN.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: eN,
          unlockPointerKey: "uiRequestPopup"
        });
      KN.set(NN, FN), FN.getResult().then((nN => {
        KN.delete(NN), "notificationTornDown" !== nN && ON(nN)
      }))
    }
  },
  44191: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => rN,
      g: () => dN
    });
    var tN = eN(888),
      ON = eN(44195);
    const VN = 20;

    function uN(NN) {
      return NN.map(Math.floor).join(" ")
    }

    function KN(NN) {
      return null === NN.amount || 1 === NN.amount ? NN.name : `${NN.amount} ${NN.name}`
    }
    var HN = eN(44199),
      FN = eN(2468),
      fN = eN(1650);

    function rN(NN, nN) {
      if (!NN) return HN.d;
      const eN = NN.playerFeet();
      if (!eN) return "The player isn't in the world yet, so no blocks can be seen.";
      const VN = tN.d.Gr,
        uN = (0, ON.l)(null !== nN && void 0 !== nN ? nN : eN, VN),
        KN = NN.chunkBlocks(uN);
      return KN ? (0, ON.e)(uN, VN, ((nN, eN, tN) => {
        const ON = KN(nN, eN, tN);
        return 0 === ON ? null : NN.blockName(ON).split("|")[0]
      }), eN) : `The chunk from ${uN.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${eN.map(Math.floor).join(" ")}.`
    }

    function dN(NN) {
      var nN, eN, tN;
      if (!NN) return HN.f;
      const ON = NN.playerFeet();
      if (!ON) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: rN,
        heldSlot: dN
      } = NN.inventory();
      return function(NN) {
        const nN = [];
        null !== NN.game && nN.push(`Game: ${NN.game}.`);
        const eN = null === NN.health ? "" : `, health ${Math.round(NN.health)}${null===NN.maxHealth?"":` of ${Math.round(NN.maxHealth)}`}`;
        nN.push(`The player (the creator) stands at ${uN(NN.position)}${eN}, ${NN.creative?"in":"not in"} creative mode.`);
        const tN = NN.slots[NN.heldSlot];
        nN.push(tN ? `Holding (slot ${NN.heldSlot}): ${KN(tN)}.` : `Holding nothing (slot ${NN.heldSlot} is empty).`);
        const ON = NN.slots.flatMap(((NN, nN) => NN ? [`slot ${nN}: ${KN(NN)}`] : []));
        nN.push(ON.length > 0 ? `Inventory: ${ON.join(", ")}.` : "Inventory: empty.");
        const HN = nN => Math.hypot(nN.position[0] - NN.position[0], nN.position[1] - NN.position[1], nN.position[2] - NN.position[2]),
          FN = [...NN.nearby].sort(((NN, nN) => HN(NN) - HN(nN)));
        if (0 === FN.length) nN.push("No other players or mobs are near enough to see.");
        else {
          nN.push("Near them, nearest first:");
          for (const NN of FN.slice(0, VN)) {
            const eN = "player" === NN.kind ? `player "${NN.name||"?"}"` : NN.name && NN.name !== NN.kind ? `${NN.kind} "${NN.name}"` : NN.kind,
              tN = Math.round(HN(NN));
            nN.push(`- ${eN} at ${uN(NN.position)}, ${tN} block${1===tN?"":"s"} away`)
          }
          FN.length > VN && nN.push(`- and ${FN.length-VN} more further away`)
        }
        return NN.droppedItems > 0 && nN.push(`${NN.droppedItems} dropped item${1===NN.droppedItems?" is":"s are"} on the ground nearby.`), nN.join("\n")
      }({
        game: null !== (nN = (0, fN.b)().gameNameWithVariation) && void 0 !== nN ? nN : null,
        position: ON,
        health: null !== (eN = FN.e.get("_health")) && void 0 !== eN ? eN : null,
        maxHealth: null !== (tN = FN.e.get("_totalMaxHealth")) && void 0 !== tN ? tN : null,
        creative: !0 === FN.e.get("creative"),
        heldSlot: dN,
        slots: rN,
        nearby: NN.nearby(),
        droppedItems: NN.droppedItems()
      })
    }
  },
  45579: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      attachPlayGameSources: () => At,
      playGameSources: () => qt
    });
    var tN = eN(2428),
      ON = eN(44303),
      VN = eN(7204),
      uN = eN(40084),
      KN = eN(45559),
      HN = eN(44163),
      FN = eN(27),
      fN = eN(7217),
      rN = eN(7215),
      dN = eN(45371),
      LN = eN(45390),
      BN = eN(45584),
      jN = eN(45381);
    (0, jN.l)(fN.uc.Chat, (NN => {
      if (NN.payloadKind !== rN.kc.Msgpack) return;
      const nN = function(NN) {
        if (null === NN || "object" !== typeof NN || !("content" in NN)) return null;
        const {
          chatMsgId: nN,
          worldCodeLineId: eN,
          content: tN,
          chatterEId: ON,
          chatterObjectsToReplay: VN
        } = NN;
        return {
          serverChatMsgId: null !== nN && void 0 !== nN ? nN : void 0,
          worldCodeLineId: null !== eN && void 0 !== eN ? eN : void 0,
          content: tN,
          chatterEId: void 0 === ON || null === ON ? void 0 : String(ON),
          chatterObjectsToReplay: VN
        }
      }((0, dN.c)(NN.payload));
      null !== nN && FN.k.dr("chat", nN, !0)
    })), (0, jN.l)(fN.uc.ChatRemoved, (NN => {
      if (NN.payloadKind === rN.kc.Msgpack) {
        const {
          chatMsgId: nN
        } = (0, dN.c)(NN.payload);
        FN.k.dr("chatRemoved", nN, !0)
      }
    }));
    const TN = {
        chatReceived: (0, HN.j)((function(NN) {
          var nN, eN, tN;
          return {
            id: NN,
            name: null !== (nN = BN.f.getName(NN)) && void 0 !== nN ? nN : null,
            local: (0, LN.f)() === NN,
            profileEffect: null !== (eN = null === (tN = (0, BN.i)(NN)) || void 0 === tN ? void 0 : tN.profileEffect) && void 0 !== eN ? eN : null
          }
        })),
        chatRemoved: HN.l
      },
      hN = {
        sendChatMessage(NN) {
          var nN, eN;
          let {
            tr: tN,
            channelName: ON
          } = NN;
          return null !== (nN = null === (eN = (0, uN.i)()) || void 0 === eN ? void 0 : eN.clientApi.sendChat(tN, ON)) && void 0 !== nN && nN
        }
      };
    var RN = eN(888),
      XN = eN(2468),
      YN = eN(45324),
      gN = eN(44160);
    const JN = [0, 0, 0],
      iN = {
        codeBlockClickable(NN) {
          var nN;
          const eN = (0, uN.i)();
          if (null === eN || void 0 === eN || !eN.isSessionLive) return !1;
          const tN = eN.api;
          if (0 !== (YN.v.playerFlags(tN.apiView, 0) & YN.Td.Crouching)) return !1;
          const ON = tN.queries.directorEntity(tN.localId) >= YN.vb.BYTES ? tN.memoryData(tN.scratch(), YN.vb.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === ON) return !1;
          for (let VN = 0; VN < 3; VN++) JN[VN] = YN.vb.feet(ON, 0, VN);
          return JN[1] += YN.vb.eyeHeight(ON, 0), (0, gN.e)(JN, NN, null !== (nN = XN.e.get("blockReach")) && void 0 !== nN ? nN : RN.d.gh)
        }
      },
      wN = {
        clickCodeBlock(NN) {
          var nN;
          null === (nN = (0, uN.i)()) || void 0 === nN || nN.clickCodeBlock(NN)
        }
      };
    var ZN = eN(45343),
      bN = eN(45590),
      GN = eN(757),
      sN = eN(43381),
      cN = eN(7200),
      oN = eN(45358),
      yN = eN(45335),
      CN = eN(45365);

    function MN(NN) {
      if (null === NN) return null;
      const nN = [];
      for (const eN of NN) {
        const NN = Object.keys(eN)[0];
        if ("aN" === NN) {
          const {
            str: NN,
            style: tN,
            clickableUrl: ON
          } = eN.aN, VN = Object.keys(NN)[0], uN = NN[VN];
          "string" !== VN && "styledEntityName" !== VN && "styledTranslatedText" !== VN || nN.push({
            str: uN,
            style: tN,
            clickableUrl: ON
          })
        } else nN.push(eN[NN])
      }
      return nN
    }
    const DN = {
      screenPos(NN) {
        var nN, eN;
        return null !== (nN = null === (eN = (0, uN.i)()) || void 0 === eN ? void 0 : eN.renderFrame.projectWorldPosToScreenPos(NN)) && void 0 !== nN ? nN : {
          x: 0,
          y: 0
        }
      }
    };
    let pN = !1;

    function vN() {
      pN || (pN = !0, (0, jN.l)(fN.uc.ProgressBarUpdate, (NN => {
        const nN = (0, CN.g)(NN);
        (0, CN.c)(nN) && FN.k.dr("progressBarUpdate", nN, !0)
      })), (0, jN.l)(oN.x, (NN => {
        const nN = (0, CN.e)(oN.x, NN);
        nN && FN.k.dr("middleScreenBarInitiate", {
          duration: nN.rt,
          dt: nN.dt,
          horizBarRemOffset: nN.Lt
        }, !0)
      })), (0, jN.l)(fN.uc.RemoveMiddleScreenBar, (() => {
        FN.k.dr("middleScreenBarRemove")
      })), (0, jN.l)(oN._, (NN => {
        const nN = (0, CN.e)(oN._, NN);
        if (nN) {
          var eN;
          const NN = nN.RN ? null === (eN = (0, uN.i)()) || void 0 === eN ? void 0 : eN.renderFrame.projectDirectionToScreenPos(nN.RN) : void 0;
          FN.k.dr("sendHitmarker", {
            hN: nN.hN,
            screenPos: NN
          }, !0)
        }
      })), (0, jN.l)(oN.eb, (NN => {
        const nN = (0, CN.e)(oN.eb, NN);
        if (nN) {
          const {
            id: NN,
            position: eN,
            style: tN,
            xN: ON,
            mN: VN
          } = nN;
          FN.k.dr("setDirectionArrow", {
            id: NN,
            position: eN,
            style: tN,
            text: MN(ON),
            mN: VN
          }, !0)
        }
      })), (0, jN.l)(oN.i, (NN => {
        const nN = (0, CN.e)(oN.i, NN);
        nN && FN.k.dr("clearDirectionArrow", {
          id: nN.id
        }, !0)
      })), (0, jN.l)(oN.r, (NN => {
        const nN = (0, CN.e)(oN.r, NN);
        nN && FN.k.dr("flyingMiddleMessage", {
          content: MN(nN.DV),
          pV: nN.pV,
          vV: nN.vV
        }, !0)
      })), (0, jN.l)(fN.uc.WorldVariation, (NN => {
        const nN = (0, CN.g)(NN);
        if ("string" === typeof nN) {
          const NN = nN === GN.d ? null : {
            message: `Currently loaded as variation: ${nN}`,
            type: "Warning"
          };
          FN.k.dr("showPermanentBottomMessage", NN, !0)
        }
      })), (0, jN.l)(oN.I, (NN => {
        const nN = (0, CN.e)(oN.I, NN);
        nN && function(NN, nN) {
          const {
            type: eN,
            params: tN
          } = (0, sN.f)(nN), ON = {
            ...tN
          };
          for (const VN of sN.d) ON[VN] && (ON[VN] = MN(ON[VN]));
          cN.b.queueQTE(NN, eN, ON).getResult().then((nN => {
            var eN;
            "boolean" === typeof nN && (null === (eN = (0, uN.i)()) || void 0 === eN || eN.send(yN.c.QteResponse, {
              qteId: NN,
              qteResponse: nN
            }))
          }))
        }(nN.id, nN.CO)
      })), (0, jN.l)(oN.U, (NN => {
        const nN = (0, CN.e)(oN.U, NN);
        "number" === typeof nN && cN.b.cancelQTE(nN)
      })), (0, jN.f)((() => {
        cN.b.reset()
      })), (0, jN.h)((() => {
        cN.b.reset()
      })), (0, jN.l)(fN.uc.EditItemCraftingRecipes, (NN => {
        const nN = (0, CN.g)(NN);
        (0, CN.c)(nN) && FN.k.dr("craftingRecipesEdited", {
          itemName: nN.craftingRecipeItemName,
          recipesForItem: nN.recipesForItem
        })
      })), (0, jN.l)(oN.T, (NN => {
        const nN = (0, CN.e)(oN.T, NN);
        nN && FN.k.dr("craftingRecipesEdited", {
          itemName: nN.mV,
          recipesForItem: []
        })
      })))
    }
    var IN = eN(21);
    const SN = [{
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

    function kN(NN) {
      return YN.v.playerFlags(NN.api.apiView, 0)
    }
    const UN = {
        freeCamera: (0, LN.d)((NN => () => {
          const nN = NN.isSessionLive && 0 !== (kN(NN) & YN.Td.FreeCamMoves),
            eN = NN.freeCameraAllowed() && null === IN.d.get("scriptedCameraFacing");
          return SN[(eN ? 2 : 0) + (nN ? 1 : 0)]
        }), SN[0], (NN => (0, VN.r)(NN)))
      },
      QN = {
        setFreeCameraMovesFly: NN => {
          var nN;
          null === (nN = (0, uN.i)()) || void 0 === nN || nN.setFreeCameraMovesFly(NN)
        }
      },
      lN = {
        freeCameraPos: () => {
          const NN = (0, uN.i)();
          return null !== NN && void 0 !== NN && NN.isSessionLive && NN.renderFrame.hasView && 0 !== (kN(NN) & YN.Td.FreeCam) ? NN.renderFrame.cameraPosition : null
        }
      };
    var xN = eN(43545);
    let aN = !1,
      PN = !1;

    function EN() {
      const NN = (0, uN.i)();
      if (null === NN || void 0 === NN || !NN.isSessionLive) return void(aN = !1);
      const nN = 0 !== (YN.v.playerFlags(NN.api.apiView, 0) & YN.Td.FreeCam);
      nN !== aN && (aN = nN, (0, xN.b)(nN))
    }
    var mN = eN(448),
      WN = eN(41197),
      zN = eN(2482);
    var qN = eN(42589),
      AN = eN(45595),
      Nn = eN(45388);
    const nn = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let en = "off";

    function tn(NN) {
      var nN;
      return null === NN ? null : {
        label: null !== (nN = (0, AN.c)(NN, "interactionPrompt")) && void 0 !== nN ? nN : null
      }
    }
    const On = new Map([
      [YN.Ac.Open, {
        label: HN.d.open
      }],
      [YN.Ac.Close, {
        label: HN.d.close
      }],
      [YN.Ac.Milk, {
        label: HN.d.milk
      }],
      [YN.Ac.Shear, {
        label: HN.d.shear
      }],
      [YN.Ac.Tame, {
        label: HN.d.tame
      }],
      [YN.Ac.Feed, {
        label: HN.d.feed
      }],
      [YN.Ac.Ride, {
        label: HN.d.ride
      }]
    ]);
    class Vn {
      constructor() {
        this.target = nn, this.zf = YN.hd, this.optionName = null, this.pickaxe = new HN.b
      }
      read(NN) {
        var nN;
        const eN = YN.v.targetBlockId(NN.api.apiView, 0);
        eN !== this.zf && (this.zf = eN, this.optionName = eN === YN.hd ? null : `${NN.tables.getMetaInfo(eN).rootName}CrosshairText`);
        const tN = null === this.optionName ? null : null !== (nN = NN.tables.getClientOption(this.optionName)) && void 0 !== nN ? nN : null;
        this.pickaxe.update(function(NN, nN) {
          var eN, tN, ON;
          if (0 === (YN.v.playerFlags(NN.api.apiView, 0) & YN.Td.Breaking) || nN === YN.hd || 0 === nN) return null;
          const {
            tables: VN
          } = NN;
          if (!0 === VN.getClientOption("creative")) return null;
          const uN = VN.nameOfId(nN),
            KN = null === (eN = NN.items.held()) || void 0 === eN ? void 0 : eN.name,
            HN = null !== (tN = VN.getItemStat(uN, "harvestLevel")) && void 0 !== tN ? tN : 0;
          return (0, mN.id)({
            blockHarvestType: VN.getDefaultItemStat(uN, "harvestType"),
            blockHarvestLevel: VN.getDefaultItemStat(uN, "harvestLevel"),
            harvestLevel: HN,
            heldToolType: void 0 === KN ? void 0 : VN.getDefaultItemStat(KN, "harvests"),
            heldToolLevel: void 0 === KN ? void 0 : VN.getDefaultItemStat(KN, "level")
          }) && null !== (ON = WN.w[HN]) && void 0 !== ON ? ON : null
        }(NN, eN)), NN.watchPromptPick(en);
        const ON = "touch" === en ? function(NN) {
          var nN;
          const eN = NN.interactLabel;
          return eN === YN.Ac.Entity ? tn(NN.promptEntity) : eN === YN.Ac.TameWith ? {
            label: (0, HN.p)(NN.tables.nameOfId(NN.interactIcon))
          } : null !== (nN = On.get(eN)) && void 0 !== nN ? nN : null
        }(NN) : tn(NN.promptEntity);
        return this.target = (0, zN.k)(this.target, {
          interactPrompt: ON,
          blockText: tN,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let un = null;
    const Kn = {
        current: () => {
          var NN, nN;
          return null !== (NN = null === (nN = un) || void 0 === nN ? void 0 : nN.target) && void 0 !== NN ? NN : nn
        },
        watch: NN => {
          const nN = new Vn;
          un = nN;
          const eN = (0, LN.i)((eN => {
            let tN = nN.read(eN);
            NN(tN);
            const ON = (0, VN.u)((() => {
              const ON = nN.read(eN);
              ON !== tN && (tN = ON, NN(ON))
            }));
            return () => {
              ON(), eN.watchPromptPick("off")
            }
          }));
          return () => {
            eN(), un === nN && (un = null)
          }
        }
      },
      Hn = new qN.c(qN.b);
    const Fn = {
        health: HN.n,
        aura: HN.f,
        hotbar: Nn.e.states.hotbar,
        heldItemAim: Nn.e.states.heldItemAim,
        crouching: (0, LN.d)((NN => function(NN) {
          const nN = () => 0 !== (YN.v.playerFlags(NN.apiView, 0) & YN.Td.Crouching);
          return {
            current: nN,
            watch(NN) {
              let eN = nN();
              return (0, VN.r)((() => {
                const tN = nN();
                tN !== eN && (eN = tN, NN(tN))
              }))
            }
          }
        }(NN.api).current), !1, (NN => (0, VN.r)(NN))),
        flight: (0, LN.d)((NN => () => function(NN) {
          const nN = YN.v.playerFlags(NN.apiView, 0);
          return (0, HN.m)(0 !== (nN & YN.Td.CanFly), 0 !== (nN & YN.Td.Flying))
        }(NN.api)), (0, HN.m)(!1, !1), (NN => (0, VN.r)(NN))),
        gliderBoostFuel: (0, LN.d)((NN => () => YN.v.gliderBoostFuel(NN.api.apiView, 0)), 0, (NN => (0, VN.r)(NN))),
        crosshairTarget: Kn
      },
      fn = {
        hotbarSlotRequested: Nn.e.events.hotbarSlotRequested,
        hotbarScrolled: Nn.e.events.hotbarScrolled,
        numberKeyPressed: Nn.e.events.numberKeyPressed,
        shotDamageToShow: (0, HN.o)((NN => !0 === (0, AN.c)(NN, "showDamageAmounts")))
      },
      rn = {
        selectHotbarSlot: Nn.e.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: NN => {
          en = NN
        }
      },
      dn = {
        momentumFrac: function() {
          var NN, nN, eN;
          const tN = (0, uN.i)(),
            ON = null === tN || void 0 === tN || null === (NN = tN.items.held()) || void 0 === NN || null === (nN = NN.attributes) || void 0 === nN || null === (eN = nN.customAttributes) || void 0 === eN ? void 0 : eN.enchantments;
          if (null === tN || null === ON || void 0 === ON || !ON.Momentum) return Hn.reset(), 0;
          const VN = tN.api.apiView,
            KN = 0 !== (YN.v.playerFlags(VN, 0) & YN.Td.Breaking);
          return Hn.read(performance.now(), KN, YN.v.momentumFrac(VN, 0))
        }
      };
    var Ln = eN(45331);
    const Bn = {
      lobbyManage(NN) {
        var nN;
        null === (nN = (0, uN.i)()) || void 0 === nN || nN.send(yN.c.LobbyManage, NN)
      }
    };
    var jn = eN(772),
      Tn = eN(40561),
      hn = eN(11605),
      Rn = eN(2004),
      Xn = eN(3970),
      Yn = eN(7222);
    let gn = !1;

    function Jn(NN) {
      gn = NN
    }

    function wn() {
      "inGame" !== IN.d.get("gameState") || (0, Rn.v)() || FN.k.dr("ctrlCrouchWithoutFullscreen")
    }
    let Zn = !1;
    const bn = {
        OpenEmoteWheel: () => {
          Jn(!0), Zn = !0, queueMicrotask((() => {
            Zn && (Zn = !1, FN.k.dr("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          FN.k.dr("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, Tn.c)() || FN.k.dr("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, Tn.c)() || FN.k.dr("XKeyPressed")
        },
        CtrlCrouch: wn,
        "primary-fire": () => {
          FN.k.dr("mouseState", {
            iu: jn.b.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          FN.k.dr("mouseState", {
            iu: jn.b.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          FN.k.dr("mouseState", {
            iu: jn.b.TouchDownLong,
            isDown: !0
          })
        }
      },
      Gn = {
        OpenEmoteWheel: () => {
          Jn(!1), Zn ? (Zn = !1, (0, hn.e)() || FN.k.dr("requestEmoteWheelHoldOpen")) : FN.k.dr("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: wn,
        "primary-fire": () => {
          FN.k.dr("mouseState", {
            iu: jn.b.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          FN.k.dr("mouseState", {
            iu: jn.b.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          FN.k.dr("mouseState", {
            iu: jn.b.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let sn = !1;

    function cn() {
      sn || (sn = !0, (0, Yn.i)((NN => {
        if ((0, ON.c)()) return;
        const nN = (0, Yn.f)(NN) ? "primary-fire" : NN.action;
        var eN;
        if (NN.down) {
          if (0 === (NN.flags & Xn.e.Synthetic)) {
            var tN;
            null === (tN = bn[nN]) || void 0 === tN || tN.call(bn)
          }
        } else null === (eN = Gn[nN]) || void 0 === eN || eN.call(Gn)
      })))
    }
    var yn = eN(435),
      Cn = eN(125),
      Mn = eN(4050),
      Dn = eN(40),
      pn = eN(45463),
      vn = eN(1650),
      In = eN(3990);
    let Sn = !1;
    const kn = {
      sendCodeCollab(NN) {
        var nN;
        null === (nN = (0, uN.i)()) || void 0 === nN || nN.send(yN.c.CodeCollab, (0, yN.p)(NN), (0, In.g)(NN))
      }
    };
    var Un = eN(43449),
      Qn = eN(11509);
    let xn = null,
      an = !1,
      Pn = null;

    function En() {
      return "inGame" === IN.d.get("gameState") && !(0, Tn.c)()
    }
    const mn = {
        OpenInventory: NN => {
          (0, Rn.U)(NN, "inventory", (0, Ln.o)())
        },
        OpenShop: NN => {
          xn && En() && (0, Rn.S)(NN, yn.o.SHOP, !xn.shopIsEmpty(XN.e.get("shopInfo")))
        },
        OpenLobbyLeaderboard: NN => {
          var nN, eN;
          En() && (0, Rn.V)(NN, (0, Un.d)({
            lobbyLeaderboardInfo: XN.e.get("lobbyLeaderboardInfo"),
            lobbyManage: XN.e.get("lobbyManage")
          }), null !== (nN = null === (eN = xn) || void 0 === eN ? void 0 : eN.getClientGameLeaderboardKey()) && void 0 !== nN ? nN : null)
        },
        OpenTasksAndLeaderboard: NN => {
          var nN;
          const eN = null === (nN = xn) || void 0 === nN ? void 0 : nN.getClientGameMapKey();
          eN ? (0, Rn.W)(NN, !0, eN) : (0, Rn.U)(NN, "retentionFeatures", !(!XN.e.get("_tasks") && !XN.e.get("_availableLeaderboards")))
        },
        OpenInviteLink: Mn.c,
        OpenCodeEditor: NN => {
          En() && function(NN) {
            const nN = (0, uN.i)(),
              eN = null !== nN && void 0 !== nN && nN.isSessionLive ? nN.api : null,
              tN = eN ? eN.EY(eN.localId) : null;
            (0, Rn.W)(NN, null !== tN && (0, In.c)((0, vn.b)()), (() => {
              (0, In.k)(tN, "key")
            }))
          }(NN)
        },
        HideUi: () => {
          FN.k.dr("showUi", !1)
        }
      },
      Wn = {
        HideUi: () => {
          FN.k.dr("showUi", !0)
        }
      };

    function zn() {
      an || (an = !0, eN.e(189).then((() => eN(68466))).then((NN => {
        xn = NN
      }), (NN => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", NN)
      })), (0, pn.y)((NN => {
        NN || !(0, pn.g)() || (0, Cn.isMobile)() || !Dn.h.getItem("disableFullscreen") || (0, Rn.s)() || IN.d.set({
          openEverythingMenuName: yn.o.SETTINGS
        })
      })), (0, Yn.i)((NN => {
        let {
          action: nN,
          down: eN,
          press: tN
        } = NN;
        var VN, uN;
        (0, ON.c)() || (eN ? null === (VN = mn[nN]) || void 0 === VN || VN.call(mn, function(NN) {
          var nN;
          if (0 === NN || (null === (nN = Pn) || void 0 === nN ? void 0 : nN.press) !== NN) {
            const nN = {
              press: NN,
              event: (0, Qn.c)("inputAction")
            };
            Pn = nN, queueMicrotask((() => {
              Pn === nN && (Pn = null)
            }))
          }
          return Pn.event
        }(tN)) : null === (uN = Wn[nN]) || void 0 === uN || uN.call(Wn))
      })))
    }
    var qn = eN(43372),
      An = eN(43361),
      Ne = eN(43354);
    const ne = {
      completeTask(NN) {
        var nN;
        null === (nN = (0, uN.i)()) || void 0 === nN || nN.send(yN.c.CompleteTask, (0, yN.t)(NN))
      },
      setServerCookie(NN) {
        var nN;
        let {
          key: eN,
          value: tN
        } = NN;
        null === (nN = (0, uN.i)()) || void 0 === nN || nN.send(yN.c.GeneralCookieSet, (0, yN.A)({
          Rf: eN,
          Xf: tN
        }))
      },
      achievementRequest(NN) {
        var nN;
        null === (nN = (0, uN.i)()) || void 0 === nN || nN.send(yN.c.AchievementRequest, (0, yN.f)(JSON.stringify(NN)))
      },
      answerUiRequest(NN) {
        var nN;
        let {
          id: eN,
          dF: tN
        } = NN;
        null === (nN = (0, uN.i)()) || void 0 === nN || nN.send(yN.c.UiRequestResp, (0, yN.ab)({
          bf: eN,
          Gf: tN,
          sf: 5
        }))
      },
      chooseRewardedAd(NN) {
        var nN;
        let {
          id: eN,
          dF: tN
        } = NN;
        null === (nN = (0, uN.i)()) || void 0 === nN || nN.send(yN.c.UiRequestResponded, (0, yN.Y)({
          id: eN,
          dF: tN
        }))
      },
      requestLeaderboard(NN) {
        var nN;
        let {
          category: eN,
          timeframe: tN,
          seeTop: ON
        } = NN;
        null === (nN = (0, uN.i)()) || void 0 === nN || nN.send(yN.c.LeaderboardRequest, {
          category: eN,
          timeframe: tN,
          seeTop: ON
        })
      }
    };
    let ee = !1;
    const te = RN.d.Rh / 2,
      Oe = [te, -te, -te, -te, te, te, -te, te],
      Ve = [0, 0, 0];

    function ue(NN, nN, eN) {
      for (let tN = 0; tN < NN.length; tN += 2)
        if (NN[tN] === nN && NN[tN + 1] === eN) return !0;
      return !1
    }
    const Ke = {
      blocksStandingOn: function() {
        const NN = (0, uN.i)();
        if (null === NN) return [];
        const {
          api: nN,
          chunks: eN,
          tables: tN
        } = NN;
        if (!nN.readPosition(nN.localId, Ve)) return [];
        const [ON, VN, KN] = Ve, HN = Math.ceil(VN) - 1, FN = [], fN = [];
        for (let uN = 0; uN < Oe.length; uN += 2) {
          const NN = ON + Oe[uN],
            nN = KN + Oe[uN + 1];
          if (Number.isInteger(NN) || Number.isInteger(nN)) continue;
          const VN = Math.floor(NN),
            rN = Math.floor(nN);
          if (ue(fN, VN, rN)) continue;
          const dN = eN.zf(VN, HN, rN);
          tN.isSolidBlockId(dN) && (fN.push(VN, rN), FN.push(tN.nameOfId(dN)))
        }
        return FN
      },
      dropAhead: function() {
        const NN = (0, uN.i)();
        return null !== NN && 0 !== (YN.v.playerFlags(NN.api.apiView, 0) & YN.Td.DropAhead)
      }
    };
    var He = eN(41105),
      Fe = eN(43423),
      fe = eN(37587),
      re = eN(1666),
      de = eN(45392);
    const Le = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      Be = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function je() {
      const NN = new Set;
      return {
        add: nN => (NN.add(nN), () => {
          NN.delete(nN)
        }),
        fire() {
          for (const nN of NN) nN()
        }
      }
    }
    const Te = Object.freeze([]);

    function he(NN, nN) {
      let eN, {
        rereads: tN,
        followLocalId: ON
      } = nN;
      const uN = () => (eN = (0, zN.k)(eN, NN()), eN);
      return {
        current: uN,
        watch(NN) {
          const nN = (0, BN.c)((nN => {
            tN(nN) && NN(uN())
          }));
          if (!ON) return nN;
          let eN = (0, LN.f)();
          const KN = (0, VN.u)((() => {
            const nN = (0, LN.f)();
            nN !== eN && (eN = nN, NN(uN()))
          }));
          return () => {
            nN(), KN()
          }
        }
      }
    }
    const Re = {
        players: he((function() {
          const NN = BN.f.ids(),
            nN = {};
          for (const VN of NN) {
            var eN, tN, ON;
            nN[VN] = {
              name: null !== (eN = BN.f.getName(VN)) && void 0 !== eN ? eN : null,
              ranks: null !== (tN = BN.f.getSetting(VN, "ranks")) && void 0 !== tN ? tN : Te,
              cosmetics: null !== (ON = (0, BN.i)(VN)) && void 0 !== ON ? ON : null
            }
          }
          return {
            ids: NN,
            byId: nN,
            localId: (0, LN.f)()
          }
        }), {
          rereads: NN => "roster" !== NN.kind || NN.members || NN.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: he((function() {
          const NN = {};
          for (const ON of BN.f.ids()) {
            var nN, eN, tN;
            NN[ON] = {
              colour: null !== (nN = BN.f.getSetting(ON, "colorInLobbyLeaderboard")) && void 0 !== nN ? nN : null,
              values: null !== (eN = BN.f.getSetting(ON, "lobbyLeaderboardValues")) && void 0 !== eN ? eN : null,
              tags: null !== (tN = BN.f.getSetting(ON, "lobbyLeaderboardTags")) && void 0 !== tN ? tN : null
            }
          }
          return NN
        }), {
          rereads: function(NN) {
            if ("roster" !== NN.kind) return "reset" === NN.kind;
            const {
              members: nN,
              settings: eN
            } = NN;
            return nN || eN.has("colorInLobbyLeaderboard") || eN.has("lobbyLeaderboardValues") || eN.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      Xe = {
        cosmeticsUpdated: {
          watch: NN => (0, BN.c)((nN => {
            if ("cosmetics" !== nN.kind) return;
            const eN = (0, LN.f)();
            NN(nN.updates.map((NN => {
              let {
                nO: nN,
                eO: tN,
                tO: ON
              } = NN;
              return {
                local: nN === eN,
                eO: tN,
                tO: ON
              }
            })))
          }))
        }
      };
    var Ye = eN(5428),
      ge = eN(2152),
      Je = eN(1079),
      ie = eN(45504);
    let we = !1,
      Ze = null;
    var be = eN(37451);
    const Ge = {
      setShopOpen(NN) {
        var nN;
        null === (nN = (0, uN.i)()) || void 0 === nN || nN.send(yN.c.ShopMenuChanged, (0, yN.Q)(NN))
      },
      buyShopItem(NN) {
        var nN;
        let {
          categoryKey: eN,
          itemKey: tN,
          userInput: ON
        } = NN;
        null === (nN = (0, uN.i)()) || void 0 === nN || nN.send(yN.c.ItemBought, {
          categoryKey: eN,
          itemKey: tN,
          shopVersion: XN.e.get("_shopVersion"),
          userInput: ON
        })
      },
      saveBedwarsQuickBuy(NN) {
        var nN;
        let {
          pins: eN
        } = NN;
        null === (nN = (0, uN.i)()) || void 0 === nN || nN.clientApi.sendMessageToServer(be.c, {
          bedwarsQuickBuyPins: eN
        })
      }
    };
    let se = !1;
    var ce = eN(7235);
    const oe = Xn.v.LookFrozen | Xn.v.ClicksSuppressed;

    function ye(NN, nN) {
      var eN;
      null !== (eN = (0, uN.i)()) && void 0 !== eN && eN.send(NN, nN) || console.warn(`[bloxd-wasm-client] message ${NN} not sent: no live game or the core's command ring is full`)
    }(0, jN.l)(oN.gb, (NN => {
      const nN = (0, CN.e)(oN.gb, NN);
      void 0 !== nN && FN.k.dr("setDiscordReportKey", nN)
    }));
    const Ce = {
      ignorePlayer(NN) {
        ye(yN.c.IgnoreUser, (0, yN.B)({
          Ff: NN
        }))
      },
      reportPlayer(NN) {
        let {
          playerId: nN,
          chatMsgId: eN,
          contextChatMsgIds: tN,
          policy: ON,
          details: VN
        } = NN;
        ye(yN.c.UserReport, (0, yN.mb)({
          Qf: nN,
          lf: eN,
          policy: ON,
          nf: VN,
          af: tN
        }))
      },
      reportWorldCodeChat(NN) {
        let {
          chatMsgId: nN,
          policy: eN,
          details: tN
        } = NN;
        ye(yN.c.UserReport, (0, yN.mb)({
          Qf: "",
          lf: nN,
          policy: eN,
          nf: tN,
          af: []
        }))
      },
      requestDiscordReportKey(NN) {
        ye(yN.c.ReqDiscordReportKey, (0, yN.L)(NN))
      },
      reportLobbyOrGame(NN) {
        let {
          target: nN,
          policy: eN,
          details: tN
        } = NN;
        "customGame" === nN ? ye(yN.c.CustomGameReport, (0, yN.w)({
          policy: eN,
          nf: tN
        })) : ye(yN.c.LobbyReport, (0, yN.D)({
          policy: eN,
          nf: tN
        }))
      },
      updateMyCosmetic(NN) {
        ye(yN.c.UpdateMyCosmetic, (0, yN.ib)(NN))
      },
      holdEmoteWheel(NN) {
        !NN || gn ? (0, ce.h)(oe, NN ? oe : 0) : FN.k.dr("requestEmoteWheelHoldRelease")
      }
    };
    var Me = eN(45599),
      De = eN(12141),
      pe = eN(44186);
    const ve = [0, 0, 0],
      Ie = [0, 0, 0],
      Se = [0, 0, 0],
      ke = {
        blockAtViewPoint(NN) {
          let {
            x: nN,
            y: eN
          } = NN;
          const tN = (0, uN.i)();
          if (null === tN || void 0 === tN || !tN.renderFrame.hasView) return null;
          const {
            renderFrame: ON,
            clientApi: VN,
            api: KN
          } = tN;
          let HN = 0;
          return (0, pe.h)(((NN, nN, eN) => (HN = VN.getBlockId(NN, nN, eN), 0 !== HN)), ON.cameraPosition, (0, pe.i)((NN => YN.v.viewProj(KN.apiView, 0, NN)), nN, eN, ve), pe.d, Ie, Se) ? {
            pos: [Ie[0], Ie[1], Ie[2]],
            normal: [Se[0], Se[1], Se[2]],
            name: (0, De.h)(HN)
          } : null
        }
      },
      Ue = {
        setBlockHighlight(NN) {
          var nN;
          null === (nN = (0, uN.i)()) || void 0 === nN || nN.setBlockHighlight(NN)
        }
      };
    var Qe = eN(2442),
      le = eN(40406),
      xe = eN(45492),
      ae = eN(45607),
      Pe = eN(2581),
      Ee = eN(906);
    const me = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      We = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * me.fallbackRem,
        asked: new Set
      },
      ze = 2e3,
      qe = 4;
    let Ae = [],
      Nt = !1,
      nt = !1,
      et = !1;
    const tt = new Set,
      Ot = [];
    let Vt = 0,
      ut = null;

    function Kt() {
      return Nt && (0, le.h)()
    }

    function Ht() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tN.gameBridge.latest("inventory");
      if (et && !nt) {
        for (const eN of NN.player) {
          var nN;
          if (null !== eN) Ft(null !== (nN = eN.icon) && void 0 !== nN ? nN : eN.name, me)
        }
        for (const NN of [...YN.I, ...Ae]) Ft(NN, We);
        rt()
      }
    }

    function Ft(NN, nN) {
      nN.asked.has(NN) || tt.has(NN) || ("model" === tN.gameBridge.lookup("itemIcon", NN).kind ? (nN.asked.add(NN), Ot.push({
        name: NN,
        slot: nN
      })) : tt.add(NN))
    }

    function ft(NN) {
      Ae = NN, Ht()
    }

    function rt() {
      !et || nt || null !== ut || 0 === Ot.length || Vt >= qe || (ut = (0, Ee.b)((() => {
        ut = null;
        const NN = Ot.shift();
        void 0 !== NN && et && (Vt++, async function(NN, nN) {
          var eN, ON;
          if (await (0, le.j)(), !et) return void nN.asked.delete(NN);
          if (!(0, le.h)()) return void(nt = !0);
          const VN = window.devicePixelRatio,
            uN = null !== (eN = null === (ON = document.querySelector(nN.icon)) || void 0 === ON ? void 0 : ON.getBoundingClientRect().width) && void 0 !== eN ? eN : 0,
            KN = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            HN = Math.round((uN > 0 ? uN : nN.fallbackRem * KN) * VN);
          try {
            await tN.gameBridge.query("blockIcon", {
              name: NN,
              size: HN,
              lineWidth: (0, Pe.c)(VN)
            }) || nN.asked.delete(NN)
          } catch {
            nN.asked.delete(NN)
          }
        }(NN.name, NN.slot).finally((() => {
          Vt--, rt()
        })), rt())
      }), {
        timeoutMs: ze
      }))
    }
    var dt = eN(6452),
      Lt = eN(6426),
      Bt = eN(45611),
      jt = eN(5750),
      Tt = eN(5759);
    let ht = null,
      Rt = null;

    function Xt(NN) {
      const nN = NN.startsWith(Tt.n),
        [eN, tN = eN, ON = eN] = (nN ? NN.slice(Tt.n.length) : NN).split(Tt.j);
      return {
        top: eN,
        left: tN,
        right: ON,
        half: nN
      }
    }

    function Yt(NN) {
      const nN = null === ht ? void 0 : (0, jt.d)(NN),
        eN = void 0 === nN ? 0 : ht.codes[nN];
      return 0 === eN ? void 0 : ht.pool[eN - 1]
    }
    var gt = eN(5746),
      Jt = eN(6415),
      it = eN(6447),
      wt = eN(39889),
      Zt = eN(39911);
    const bt = "item:";
    let Gt = null,
      st = null,
      ct = null,
      ot = null,
      yt = !1,
      Ct = !1;

    function Mt() {
      return Ct || (Ct = !0, (0, it.m)().then((NN => {
        NN && (0, Qe.e)()
      }))), ct ??= Promise.all([(0, gt.e)(), (Rt ??= eN.e(1).then((() => eN(68484))).then((NN => {
        let {
          BLOCK_FACE_RUNS: nN,
          BLOCK_FACES: eN,
          MAX_FACE_ITEM_ID: tN
        } = NN;
        ht = {
          codes: (0, Tt.E)(nN, tN + 1),
          pool: eN.split(Tt.w).map(Xt)
        }
      }), (NN => {
        throw Rt = null, NN
      })), Rt), (0, Zt.g)(), eN.e(251).then((() => eN(37438)))]).then((NN => {
        let [, , nN, eN] = NN;
        nN.followBundledTextures(), Gt = nN, st = eN, (0, Qe.e)()
      }), (NN => {
        ct = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", NN)
      })), ct
    }

    function Dt(NN) {
      var nN, eN;
      return null !== (nN = null === (eN = (0, wt.j)()) || void 0 === eN ? void 0 : eN.textureUrl(NN)) && void 0 !== nN ? nN : Gt.itemSpriteUrl(NN)
    }

    function pt(NN) {
      var nN, eN;
      return null !== (nN = null === (eN = (0, wt.j)()) || void 0 === eN ? void 0 : eN.textureUrl(NN)) && void 0 !== nN ? nN : Gt.blockTextureUrl(NN)
    }

    function vt(NN) {
      var nN;
      return null !== (nN = (0, gt.c)(NN)) && void 0 !== nN ? nN : NN
    }

    function It(NN, nN) {
      var eN, tN, ON;
      return null !== (eN = null !== (tN = null !== (ON = pt(NN)) && void 0 !== ON ? ON : null === nN || void 0 === nN ? void 0 : nN.rotated[NN]) && void 0 !== tN ? tN : null === nN || void 0 === nN ? void 0 : nN.animated[NN]) && void 0 !== eN ? eN : Gt.notFoundUrl()
    }

    function St(NN) {
      return void 0 !== (0, jt.d)(NN) ? NN : /^[1-9][0-9]*$/.test(NN) ? (0, jt.h)(Number(NN)) : void 0
    }

    function kt(NN) {
      var nN;
      if (NN.startsWith(bt)) {
        var eN;
        const nN = (0, gt.c)(NN.slice(5));
        return null !== (eN = void 0 === nN ? null : Dt(nN)) && void 0 !== eN ? eN : Gt.notFoundUrl()
      }
      return null !== (nN = Gt.particleUrl(NN)) && void 0 !== nN ? nN : Gt.notFoundUrl()
    }

    function Ut(NN, nN) {
      return "StairsBlock" === NN ? NN : nN ? "SlabBlock" : "CubeBlock"
    }
    const Qt = {
        async blockIcon(NN) {
          var nN;
          let {
            name: tN,
            size: ON,
            lineWidth: VN
          } = NN;
          await Mt();
          const uN = null !== (nN = St(tN)) && void 0 !== nN ? nN : tN,
            KN = (0, it.f)(uN, ON, VN);
          if (null !== KN) return KN;
          const HN = Yt(uN),
            FN = (0, jt.d)(uN),
            fN = void 0 === FN || null === st ? void 0 : st.itemTypeNameOf(FN);
          if (null === Gt || void 0 === HN) return "";
          const rN = [HN.top, HN.left, HN.right].some((NN => null === pt(NN))),
            dN = rN ? await (ot ??= eN.e(268).then((() => eN(37637))).then((NN => (yt && (yt = !1, (0, Qe.e)()), {
              rotated: NN.rotatedBlockTextures,
              animated: NN.animatedBlockTextures
            })), (NN => (ot = null, yt = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", NN), null))), ot) : null;
          if (rN && null === dN) return "";
          const LN = {
              top: It(HN.top, dN),
              left: It(HN.left, dN),
              right: It(HN.right, dN),
              itemType: Ut(fN, HN.half)
            },
            BN = (0, wt.h)(),
            jN = 0 === BN ? uN : `${uN}#${BN}`;
          return (await (0, Jt.b)()).drawBlockIconUrl(jN, ON, VN, (() => LN))
        }
      },
      lt = {
        itemIcon: function(NN) {
          var nN, eN, ON, VN;
          if (null === Gt) return Mt(), tN.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(NN);
          if ((0, Lt.k)(NN)) return {
            kind: "icon",
            url: null !== (eN = null !== (ON = null === (VN = (0, wt.j)()) || void 0 === VN ? void 0 : VN.textureUrl(NN)) && void 0 !== ON ? ON : Gt.ingameIconUrl(NN)) && void 0 !== eN ? eN : Gt.notFoundUrl()
          };
          if (NN.startsWith(Lt.e)) return {
            kind: "icon",
            url: kt(NN.slice(Lt.e.length))
          };
          if (0 === (0, jt.i)()) return (0, Bt.b)(), tN.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(NN);
          const uN = null !== (nN = St(NN)) && void 0 !== nN ? nN : NN,
            KN = (0, jt.d)(uN),
            HN = void 0 === KN ? void 0 : st.itemTypeNameOf(KN);
          if (void 0 !== Yt(uN)) return {
            kind: "drawnBlock"
          };
          const FN = function(NN) {
            var nN;
            return null !== (nN = Dt(vt(NN))) && void 0 !== nN ? nN : Gt.notFoundUrl()
          }(uN);
          if ((0, it.i)(uN) && ! function(NN) {
              const nN = (0, wt.j)();
              return null !== nN && (null !== nN.textureUrl(vt(NN)) || (0, it.e)(NN).some((NN => null !== nN.modelUrl(NN))))
            }(uN)) return {
            kind: "model",
            url: FN,
            drawn: (0, it.h)(uN)
          };
          if ("Gun" === HN) return {
            kind: "gun",
            url: FN
          };
          if (void 0 !== KN && "GrayscaleArmour" === st.itemTypeOf(KN) || Object.hasOwn(dt.d, uN)) {
            var fN;
            const nN = null !== (fN = (0, dt.h)(NN)) && void 0 !== fN ? fN : (0, dt.h)(uN);
            if (nN) return {
              kind: "item",
              url: FN,
              tint: nN
            }
          }
          return {
            kind: "item",
            url: FN
          }
        },
        hasIcon: function(NN) {
          return void 0 !== St(NN) || (0, Lt.k)(NN) || NN.startsWith(Lt.e)
        },
        isItemName: function(NN) {
          return void 0 !== St(NN)
        }
      };

    function xt() {
      (0, tN.installPageSources)({
        commands: {
          ...tN.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: xe.k,
          prewarmCreativeIcons: ft
        },
        queries: Qt,
        lookups: {
          ...tN.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...lt,
          LJ: xe.f,
          drawCallStats: ae.j,
          iconsDrawAhead: Kt
        }
      }), (0, Qe.e)(), Mt(), (0, Cn.isWebKit)() || (0, le.j)(), Nt || (Nt = !0, FN.k.subscribe("gameJoined", (() => {
        var NN;
        et = !1, null === (NN = ut) || void 0 === NN || NN(), ut = null;
        for (const {
            name: nN,
            slot: eN
          }
          of Ot.splice(0)) eN.asked.delete(nN)
      })), FN.k.subscribe("gamePlayable", (() => {
        et = !0, Ht()
      })), tN.gameBridge.subscribe("inventory", Ht), tN.gameBridge.subscribe("itemIconsVersion", (() => {
        tt.clear(), Ht()
      })))
    }
    var Pt = eN(738),
      Et = eN(44191);

    function mt(NN) {
      if (null === NN || void 0 === NN || !NN.isCoreRunning) return null;
      const {
        api: nN,
        chunks: eN,
        items: tN,
        tables: ON
      } = NN;
      return {
        playerFeet() {
          const NN = nN.EY(nN.localId);
          return null !== NN && void 0 !== NN && NN.every(Number.isFinite) ? NN : null
        },
        chunkBlocks: NN => eN.isLoaded(NN[0], NN[1], NN[2]) ? (NN, nN, tN) => eN.zf(NN, nN, tN) : null,
        blockName: NN => ON.nameOfId(NN),
        inventory: () => ({
          slots: tN.playerItems().map((NN => NN ? {
            name: NN.name,
            amount: NN.amount
          } : null)),
          heldSlot: tN.selectedSlot
        }),
        nearby() {
          const eN = [];
          for (let ON = 0; ON < nN.idStr.length; ON++) {
            var tN;
            const VN = nN.idStr[ON],
              uN = nN.serverIds[ON],
              KN = nN.kinds[ON];
            if (null === VN || nN.isLocal(uN) || KN >>> YN.c !== YN.r.Lifeform) continue;
            const HN = nN.EY(uN),
              FN = Pt.l[KN & YN.g];
            HN && void 0 !== FN && eN.push({
              kind: "Player" === FN ? "player" : FN,
              name: null !== (tN = NN.clientApi.getEntityName(VN)) && void 0 !== tN ? tN : null,
              position: HN
            })
          }
          return eN
        },
        droppedItems() {
          let NN = 0;
          for (let eN = 0; eN < nN.idStr.length; eN++) null !== nN.idStr[eN] && nN.kinds[eN] >>> YN.c === YN.r.Item && NN++;
          return NN
        }
      }
    }
    const Wt = {
        worldCodeAiChunk: NN => Promise.resolve((0, Et.d)(mt((0, uN.i)()), NN)),
        worldCodeAiGameState: () => Promise.resolve((0, Et.g)(mt((0, uN.i)())))
      },
      zt = function(NN) {
        const nN = je(),
          tN = je(),
          ON = new Set,
          VN = new Set,
          uN = () => {
            var nN, eN;
            return null !== (nN = null === (eN = NN.runtime()) || void 0 === eN ? void 0 : eN.currentViewer) && void 0 !== nN ? nN : null
          };
        let KN = null,
          HN = null;
        const fN = (NN, nN) => ({
            current: NN,
            watch(eN) {
              let tN = NN();
              return nN.add((() => {
                const nN = NN();
                nN !== tN && (tN = nN, eN(nN))
              }))
            }
          }),
          dN = NN => ({
            watch: nN => (NN.add(nN), () => {
              NN.delete(nN)
            })
          }),
          LN = NN => {
            const nN = uN(),
              eN = null === nN || void 0 === nN ? void 0 : nN.view;
            nN && eN && nN.seek(Math.max(0, Math.min(eN.totalTicks - 1, eN.kr + NN * rN.Jd)))
          },
          BN = {
            replay: fN((() => {
              var NN;
              const nN = uN(),
                eN = null !== (NN = null === nN || void 0 === nN ? void 0 : nN.view) && void 0 !== NN ? NN : null;
              return null === nN || null === eN || eN.state === rN.vd.None ? (KN = null, null) : (KN = (0, zN.k)(KN, {
                id: nN.id,
                kr: eN.kr,
                totalTicks: eN.totalTicks,
                qT: rN.Jd,
                playing: eN.state === rN.vd.Playing,
                speed: eN.speed,
                cameraMode: eN.cameraMode,
                freecam: "freecam" === eN.cameraMode
              }), KN)
            }), nN),
            replayEdits: fN((() => {
              var NN;
              const nN = uN(),
                eN = null !== (NN = null === nN || void 0 === nN ? void 0 : nN.view) && void 0 !== NN ? NN : null;
              return null === nN || null === eN || eN.state === rN.vd.None ? (HN = null, null) : (HN = (0, zN.k)(HN, {
                cameraKeyframes: [...nN.keyframes],
                playbackMark: eN.mark,
                fileName: nN.fileName,
                unsavedChanges: nN.unsavedChanges,
                suggestSaveAs: nN.suggestSaveAs
              }), HN)
            }), nN),
            replayRecorder: fN((() => {
              var nN, eN;
              return null !== (nN = null === (eN = NN.runtime()) || void 0 === eN ? void 0 : eN.recorder.current) && void 0 !== nN ? nN : de.e.states.replayRecorder.current()
            }), tN),
            replayVideoExporting: {
              current: Fe.b,
              watch: NN => (0, FN.l)("replayViewer|videoExportChanged", (() => {
                NN((0, Fe.b)())
              }))
            }
          },
          jN = {
            replayUiActionRequested: dN(VN),
            replayViewerRequested: dN(ON)
          },
          TN = NN => {
            for (const nN of ON) nN(NN)
          },
          hN = () => {
            var tN;
            !0 === (null === (tN = uN()) || void 0 === tN ? void 0 : tN.isOpen) && Promise.all([eN.e(127), eN.e(88)]).then((() => eN(68474))).then((eN => {
              let {
                startWasmReplayVideoExport: tN
              } = eN;
              return tN({
                viewer: uN,
                canvas: () => {
                  var nN, eN;
                  return null !== (nN = null === (eN = NN.canvas) || void 0 === eN ? void 0 : eN.call(NN)) && void 0 !== nN ? nN : null
                },
                watchViewer: nN.add,
                requestViewer: TN
              })
            }), (NN => {
              console.error("Couldn't load the video export", NN), re.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((NN => {
              console.error("The video export failed", NN)
            }))
          },
          RN = {
            replayAction(NN) {
              if ((0, Fe.b)()) return;
              const nN = uN();
              switch (NN) {
                case "replaySkipBack":
                  LN(-1);
                  break;
                case "replaySkipForward":
                  LN(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== nN && void 0 !== nN && nN.view && nN.setSpeed((0, He.j)(nN.view.speed, "replaySpeedUp" === NN ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === nN || void 0 === nN || nN.addKeyframe()
              }
            },
            setReplayPlaying(NN) {
              var nN, eN;
              (0, Fe.b)() || (NN ? null === (nN = uN()) || void 0 === nN || nN.play() : null === (eN = uN()) || void 0 === eN || eN.pause())
            },
            seekReplay(NN) {
              var nN;
              let {
                kr: eN,
                ignorePlaybackMark: tN
              } = NN;
              null === (nN = uN()) || void 0 === nN || nN.seek(eN, null !== tN && void 0 !== tN && tN)
            },
            setReplayCameraMode(NN) {
              var nN;
              null === (nN = uN()) || void 0 === nN || nN.setCameraMode(NN)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(NN) {
              var nN;
              null === (nN = uN()) || void 0 === nN || nN.setKeyframe(NN)
            },
            moveReplayCameraKeyframe(NN) {
              var nN;
              let {
                from: eN,
                to: tN
              } = NN;
              null === (nN = uN()) || void 0 === nN || nN.moveKeyframe(eN, tN)
            },
            deleteReplayCameraKeyframes(NN) {
              var nN;
              let {
                start: eN,
                end: tN
              } = NN;
              null === (nN = uN()) || void 0 === nN || nN.deleteKeyframes(eN, tN)
            },
            setReplayPlaybackMark(NN) {
              var nN;
              null === (nN = uN()) || void 0 === nN || nN.setMark(NN)
            },
            cropReplay(NN) {
              var nN, eN;
              let {
                start: tN,
                end: ON
              } = NN;
              return !(0, Fe.b)() && (null !== (nN = null === (eN = uN()) || void 0 === eN ? void 0 : eN.crop(tN, ON)) && void 0 !== nN && nN)
            },
            holdReplayForShaderPackFailure(NN) {
              const nN = uN();
              nN && (nN.holdForShaderPackFailure(), function(NN) {
                Promise.resolve().then((() => eN(5279))).then((nN => {
                  let {
                    shaderPackPage: eN
                  } = nN;
                  eN.block(NN)
                })).catch((NN => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", NN)
                }))
              }(NN))
            },
            exportReplayVideo() {
              hN()
            },
            toggleRecording() {
              var nN;
              null === (nN = NN.runtime()) || void 0 === nN || nN.recorder.toggleRecording()
            },
            saveClip() {
              var nN;
              null === (nN = NN.runtime()) || void 0 === nN || nN.recorder.saveClip()
            },
            setRecorderPrefs(nN) {
              var eN;
              let {
                clipping: tN,
                clipSeconds: ON
              } = nN;
              null === (eN = NN.runtime()) || void 0 === eN || eN.recorder.setPrefs(tN, ON)
            },
            setReplayViewerOpen(nN) {
              var eN;
              (0, Tn.g)(nN) && (null === (eN = NN.runtime()) || void 0 === eN || eN.recorder.viewerShown(nN))
            },
            recordFlyingMiddleText(nN) {
              var eN;
              let {
                content: tN,
                pV: ON,
                angle: VN,
                vV: uN
              } = nN;
              null === (eN = NN.runtime()) || void 0 === eN || eN.recorder.recordFlyingText(JSON.stringify(tN), ON, VN, uN)
            },
            dragReplayCamera(nN) {
              var eN;
              let {
                dx: tN,
                dy: ON
              } = nN;
              null === (eN = NN.freecam()) || void 0 === eN || eN.drag(tN, ON)
            },
            moveReplayFreecam(nN) {
              var eN;
              null === (eN = NN.freecam()) || void 0 === eN || eN.move(nN)
            },
            holdReplayFreecamVertical(nN) {
              var eN;
              let {
                action: tN,
                held: ON
              } = nN;
              null === (eN = NN.freecam()) || void 0 === eN || eN.holdVertical(tN, ON)
            }
          },
          XN = NN => {
            var nN;
            const eN = uN(),
              tN = null !== (nN = null === eN || void 0 === eN ? void 0 : eN.view) && void 0 !== nN ? nN : null;
            Le.has(NN) ? (NN => {
              for (const nN of VN) nN(NN)
            })(NN) : Be.has(NN) ? RN.replayAction(NN) : "replayPlayPause" === NN ? eN && tN && tN.state !== rN.vd.None && RN.setReplayPlaying(tN.state !== rN.vd.Playing) : "replayChangeCameraMode" === NN ? null === eN || void 0 === eN || eN.cycleCameraMode() : "replayExit" === NN ? !0 === (null === eN || void 0 === eN ? void 0 : eN.inPlayback) && (0, vn.j)((0, fe.f)()) : "replayExportVideo" === NN && hN()
          };
        let YN = !1;
        return {
          states: BN,
          events: jN,
          commands: RN,
          lookups: {
            replayCamera() {
              var nN, eN, tN;
              return !0 !== (null === (nN = uN()) || void 0 === nN ? void 0 : nN.isOpen) ? null : null !== (eN = null === (tN = NN.cameraView) || void 0 === tN ? void 0 : tN.call(NN)) && void 0 !== eN ? eN : null
            },
            leaveGameReloadsPage() {
              var NN;
              return !0 === (null === (NN = uN()) || void 0 === NN ? void 0 : NN.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var NN;
              const eN = !0 === (null === (NN = uN()) || void 0 === NN ? void 0 : NN.inPlayback);
              eN !== YN && (YN = eN, FN.k.dr("connectedGameChanged")), nN.fire()
            },
            recorderChanged: tN.fire,
            keyDown: NN => {
              var nN;
              switch (NN) {
                case "recordGame":
                  return void RN.toggleRecording();
                case "recordClip":
                  return void((0, Tn.c)() || RN.saveClip())
              }(0, Fe.b)() || ("replayViewerOpen" !== NN ? NN.startsWith("replay") && ((0, Tn.c)() || !0 === (null === (nN = uN()) || void 0 === nN ? void 0 : nN.inPlayback)) && XN(NN) : TN("toggle"))
            }
          }
        }
      }({
        runtime: ON.h,
        cameraView: () => {
          var NN;
          const nN = null === (NN = (0, uN.i)()) || void 0 === NN ? void 0 : NN.renderFrame;
          if (!nN) return null;
          const [eN, tN, ON] = nN.cameraPosition, [VN, KN, HN] = nN.cameraDirection;
          return {
            position: [eN, tN, ON],
            direction: [VN, KN, HN]
          }
        },
        canvas: () => {
          var NN, nN, eN;
          return null !== (NN = null === (nN = (eN = (0, VN.K)()).canvas) || void 0 === nN ? void 0 : nN.call(eN)) && void 0 !== NN ? NN : null
        },
        freecam: ON.g
      }),
      qt = {
        states: {
          ...Fn,
          ...Ln.m,
          ...zt.states,
          ...Re,
          ...UN
        },
        events: {
          ...fn,
          ...TN,
          ...Ln.e,
          ...bN.c,
          ...Me.f,
          ...zt.events,
          ...Xe,
          ...ZN.h
        },
        commands: {
          ...wN,
          ...rn,
          ...hN,
          ...Ln.b,
          ...ne,
          ...Ce,
          ...ZN.e,
          ...kn,
          ...zt.commands,
          ...Ge,
          ...QN,
          ...Ue,
          ...Bn
        },
        queries: {
          ...Ln.i,
          ...Wt
        },
        lookups: {
          ...dn,
          ...DN,
          ...Me.h,
          ...zt.lookups,
          ...iN,
          ...Ke,
          ...ke,
          ...lN
        }
      };

    function At() {
      (0, KN.f)(jN.p), (0, ON.j)(zt.feed), (0, bN.d)(), ee || (ee = !0, (0, jN.l)(oN.n, (NN => {
        const nN = (0, CN.e)(oN.n, NN);
        "string" === typeof nN && Promise.resolve().then((() => eN(4902))).then((NN => {
          let {
            onCosmeticPackGranted: eN
          } = NN;
          eN(nN)
        }))
      })), (0, jN.l)(oN.cb, (NN => {
        const nN = (0, CN.e)(oN.cb, NN);
        "number" === typeof nN && FN.k.dr("serverUpdating", Date.now() + nN, !0)
      })), (0, jN.l)(oN.G, (NN => {
        const nN = (0, CN.e)(oN.G, NN);
        if ((0, CN.c)(nN)) {
          const {
            QN: NN,
            lN: eN
          } = nN;
          (0, An.c)({
            QN: "string" === typeof NN ? NN : null,
            lN: "string" === typeof eN ? eN : null
          })
        }
      })), (0, jN.l)(fN.uc.NewUiRequest, (NN => {
        const nN = (0, CN.g)(NN);
        (0, CN.c)(nN) && "number" === typeof nN.id && (0, CN.c)(nN.clientParameters) && (0, Ne.h)(nN.id, nN.clientParameters)
      })), (0, jN.l)(oN.V, (NN => {
        const nN = (0, CN.e)(oN.V, NN);
        "number" === typeof nN && (0, Ne.i)(nN)
      })), (0, jN.h)(Ne.e), (0, jN.l)(fN.uc.UiRequestPopup, (NN => {
        const nN = (0, CN.g)(NN);
        if ((0, CN.c)(nN) && "number" === typeof nN.id && ("string" === typeof nN.text || (0, CN.c)(nN.text) && "string" === typeof nN.text.translationKey)) {
          const NN = nN.id;
          (0, Ne.l)(NN, nN.text, !0 === nN.destructive, (nN => {
            ne.answerUiRequest({
              id: NN,
              dF: nN
            })
          }))
        }
      })), (0, jN.l)(fN.uc.TopRightHelper, (NN => {
        const nN = (0, CN.g)(NN);
        void 0 !== nN && FN.k.dr("TopRightHelper", nN, !0)
      })), (0, jN.l)(fN.uc.TaskProgress, (NN => {
        const nN = (0, CN.g)(NN);
        (0, CN.c)(nN) && "string" === typeof nN.taskId && "number" === typeof nN.progress && (0, qn.c)({
          taskId: nN.taskId,
          progress: nN.progress
        })
      }))), se || (se = !0, (0, jN.l)(oN.u, (NN => {
        const nN = (0, CN.e)(oN.u, NN);
        (0, CN.c)(nN) && FN.k.dr("showShopFromServer", {
          toggle: nN.ke,
          Ue: nN.Ue
        }, !0)
      })), (0, jN.l)(fN.uc.OverShopInfo, (NN => {
        const nN = (0, CN.g)(NN);
        (0, CN.c)(nN) && FN.k.dr("overShopInfo", nN.info, !0)
      })), (0, jN.l)(fN.uc.ShowShopTutorial, (() => {
        FN.k.dr("showShopTutorial", null, !0)
      }))), we || (we = !0, (0, jN.f)((() => {
        var NN;
        (0, Ye.resetLeaveEvents)(), null === (NN = Ze) || void 0 === NN || NN(), Ze = (0, jN.d)() ? (0, Je.onVisitSessionGameServerConnected)(jN.d) : null, (0, jN.d)() || FN.k.pR()
      })), (0, jN.l)(fN.uc.SetCookie, (NN => {
        const nN = (0, CN.g)(NN),
          eN = (0, vn.b)().gameNameWithVariation;
        (0, CN.c)(nN) && "string" === typeof nN.key && null !== eN && (0, ge.setCookie)(eN, nN.key, nN.value)
      })), (0, jN.l)(fN.uc.LeaveValues, (NN => {
        const nN = (0, CN.g)(NN);
        if ((0, CN.c)(nN) && "string" === typeof nN.leaveEventType) {
          const {
            leaveEventType: NN,
            category: eN,
            subCategory: tN,
            value: ON
          } = nN;
          (0, Ye.updateLeaveValue)({
            leaveEventType: NN,
            category: eN,
            subCategory: tN,
            value: ON
          })
        }
      })), (0, jN.l)(fN.uc.CustomAnalyticsEvent, (NN => {
        const nN = (0, CN.g)(NN);
        if ((0, CN.c)(nN) && "string" === typeof nN.cat1) {
          const {
            cat1: NN,
            cat2: eN,
            cat3: tN,
            value: ON
          } = nN;
          (0, Ye.logCustomAnalyticsEvent)({
            cat1: NN,
            cat2: eN,
            cat3: tN,
            value: ON
          })
        }
      })), (0, jN.l)(fN.uc.ProgressionEvent, (NN => {
        const nN = (0, CN.g)(NN);
        if ((0, CN.c)(nN)) {
          const {
            type: NN,
            location1: eN,
            location2: tN,
            location3: ON,
            score: VN
          } = nN;
          (0, Ye.logProgressionEvent)({
            type: NN,
            location1: eN,
            location2: tN,
            location3: ON,
            score: VN
          })
        }
      })), (0, jN.l)(fN.uc.ResourceEvent, (NN => {
        const nN = (0, CN.g)(NN);
        if ((0, CN.c)(nN)) {
          const {
            type: NN,
            resourceType: eN,
            amount: tN,
            category: ON,
            itemName: VN
          } = nN;
          (0, Ye.logResourceEvent)({
            type: NN,
            resourceType: eN,
            amount: tN,
            category: ON,
            itemName: VN
          })
        }
      })), (0, jN.l)(fN.uc.LeaderboardResponse, (NN => {
        const nN = (0, CN.g)(NN);
        if ((0, CN.c)(nN)) {
          const {
            category: NN,
            timeframe: eN,
            seeTop: tN,
            data: ON
          } = nN;
          FN.k.dr("leaderboardResponse", {
            category: NN,
            timeframe: eN,
            seeTop: tN,
            data: ON
          })
        }
      })), (0, jN.l)(oN.A, (NN => {
        const nN = (0, CN.e)(oN.A, NN);
        "string" === typeof nN && (0, ie.b)(NN.conn, nN)
      })), (0, jN.l)(oN.B, (NN => {
        const nN = (0, CN.e)(oN.B, NN);
        "string" === typeof nN && console.error(`[logErrorToConsole]: ${nN}`)
      }))), vN(), (0, Me.b)(), Sn || (Sn = !0, (0, jN.l)(oN.m, (NN => {
        const nN = (0, CN.e)(oN.m, NN);
        void 0 !== nN && (0, In.l)(nN)
      }))), zn(), cn(), PN || (PN = !0, (0, VN.r)(EN)), tN.gameBridge.attach(qt), xt()
    }
  },
  39911: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      g: () => KN
    });
    var tN = eN(39918);
    let ON = null,
      VN = null;

    function uN() {
      return ON ??= eN.e(83).then((() => eN(45918))).catch((NN => {
        throw ON = null, NN
      })), ON
    }

    function KN() {
      return VN ??= Promise.all([uN(), (0, tN.e)()]).then((NN => {
        let [nN] = NN;
        return nN
      }), (NN => {
        throw VN = null, NN
      })), VN
    }
  },
  39745: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON
    });
    const tN = {
      wait: function(NN) {
        return new Promise((nN => {
          setTimeout(nN, NN)
        }))
      },
      stallMs: 2e4
    };
    class ON {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tN;
        this.url = NN, this.options = nN, this.timing = eN, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = NN
      }
      ready() {
        if (null === this.fetched) {
          const NN = new AbortController;
          this.fetchAbort = NN, this.fetched = this.fetchWithRetries(NN.signal).then((nN => (this.fetchAbort === NN && (this.fetchAbort = null), nN)))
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
      async fetchWithRetries(NN) {
        for (let nN = 0;; nN++) {
          const eN = new URL(this.url);
          if (nN > 0 && eN.searchParams.set("cache-bust", `${Date.now()}-${nN}`), await this.fetchWhole(eN, NN)) return this.scriptUrl = eN, !0;
          if (nN >= 3 || NN.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** nN), NN.aborted) return !1
        }
      }
      async fetchWhole(NN, nN) {
        const eN = new AbortController;
        let tN;
        const ON = () => {
            clearTimeout(tN), tN = setTimeout((() => {
              eN.abort()
            }), this.timing.stallMs)
          },
          VN = () => {
            eN.abort()
          };
        nN.addEventListener("abort", VN, {
          once: !0
        }), ON();
        try {
          var uN;
          const nN = await fetch(NN, {
            signal: eN.signal
          });
          if (!nN.ok) return !1;
          const tN = null === (uN = nN.body) || void 0 === uN ? void 0 : uN.getReader();
          if (!tN) return !1;
          for (;;) {
            const {
              done: NN
            } = await tN.read();
            if (NN) return !0;
            ON()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(tN), nN.removeEventListener("abort", VN)
        }
      }
    }
  },
  41224: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN
    });
    const tN = {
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
  37451: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN,
      d: () => ON
    });
    const tN = "bedwarsQuickBuy",
      ON = ["damage", "protection", "generator"]
  },
  43381: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN,
      f: () => ON
    });
    const tN = ["description", "label"];

    function ON(NN) {
      const nN = NN.type;
      return {
        type: nN,
        params: NN[nN]
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);