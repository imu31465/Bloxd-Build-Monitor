export const id = 58;
export const ids = [58];
export const modules = {
  42209: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => kr,
      f: () => Kr,
      h: () => sr
    });
    const pr = 6e3;

    function sr(rr, Lr) {
      return [Math.floor(rr[0] / Lr) * Lr, Math.floor(rr[1] / Lr) * Lr, Math.floor(rr[2] / Lr) * Lr]
    }

    function Kr(rr) {
      const Lr = (null !== rr && void 0 !== rr ? rr : "").match(/-?\d+(?:\.\d+)?/g);
      return Lr && Lr.length >= 3 ? [Number(Lr[0]), Number(Lr[1]), Number(Lr[2])] : null
    }

    function Cr(rr, Lr) {
      return rr === Lr ? String(rr) : `${rr}-${Lr}`
    }

    function br(rr, Lr, tr, pr) {
      const sr = [];
      let Kr = new Map;
      for (let Cr = rr[2]; Cr < rr[2] + Lr; Cr++) {
        const br = new Map;
        let kr = rr[0];
        for (; kr < rr[0] + Lr;) {
          const sr = pr(kr, tr, Cr);
          let Sr = kr;
          for (; Sr + 1 < rr[0] + Lr && pr(Sr + 1, tr, Cr) === sr;) Sr++;
          if (null !== sr) {
            const rr = `${kr} ${Sr} ${sr}`,
              Lr = Kr.get(rr);
            Lr ? (Lr.z1 = Cr, Kr.delete(rr), br.set(rr, Lr)) : br.set(rr, {
              x0: kr,
              x1: Sr,
              z0: Cr,
              z1: Cr,
              name: sr
            })
          }
          kr = Sr + 1
        }
        sr.push(...Kr.values()), Kr = br
      }
      return sr.push(...Kr.values()), sr.sort(((rr, Lr) => rr.z0 - Lr.z0 || rr.x0 - Lr.x0)).map((rr => `x${Cr(rr.x0,rr.x1)} z${Cr(rr.z0,rr.z1)} ${rr.name}`))
    }

    function kr(rr, Lr, tr, sr) {
      let Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : pr;
      const kr = [rr[0] + Lr - 1, rr[1] + Lr - 1, rr[2] + Lr - 1],
        Sr = null !== sr && sr.every(((Lr, tr) => Math.floor(Lr) >= rr[tr] && Math.floor(Lr) <= kr[tr])),
        Rr = [`The chunk from ${rr.join(" ")} to ${kr.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
      null !== sr && Rr.push(`The player's feet are at ${sr.map(Math.floor).join(" ")}, ${Sr?"in this chunk":"outside this chunk"}.`);
      const Nr = [];
      for (let pr = rr[1]; pr <= kr[1]; pr++) {
        const sr = br(rr, Lr, pr, tr).join("; "),
          Kr = Nr[Nr.length - 1];
        (null === Kr || void 0 === Kr ? void 0 : Kr.boxes) === sr ? Kr.to = pr : Nr.push({
          from: pr,
          to: pr,
          boxes: sr
        })
      }
      const yr = Nr.filter((rr => "" !== rr.boxes));
      0 === yr.length && Rr.push("It is all air.");
      let qr = Rr.join("\n").length;
      for (const pr of yr) {
        const rr = `y${Cr(pr.from,pr.to)}: ${pr.boxes}`;
        if (qr += rr.length + 1, qr > Kr) {
          Rr.push(`Cut short: the layers from y${pr.from} up aren't shown, as there are too many blocks.`);
          break
        }
        Rr.push(rr)
      }
      return Rr.join("\n")
    }
  },
  10223: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr
    });
    var pr = tr(26);

    function sr() {
      return !pr.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  39117: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr,
      d: () => Kr,
      f: () => sr
    });
    const pr = [.25, .5, 1, 2, 4, 8, 16];

    function sr(rr, Lr) {
      const tr = pr;
      let sr = tr.indexOf(rr);
      return -1 === sr && (sr = tr.findIndex((Lr => Lr >= rr)), -1 === sr && (sr = tr.length - 1)), "up" === Lr ? tr[Math.min(sr + 1, tr.length - 1)] : tr[Math.max(sr - 1, 0)]
    }

    function Kr(rr) {
      return rr <= pr[0]
    }

    function Cr(rr) {
      return rr >= pr[pr.length - 1]
    }
  },
  41420: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr,
      e: () => Cr
    });
    var pr = tr(33);
    let sr = !1;

    function Kr() {
      return sr
    }

    function Cr(rr) {
      sr !== rr && (sr = rr, pr.l.qN("replayViewer|videoExportChanged"))
    }
  },
  38707: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr,
      d: () => Kr
    });
    let pr = !1;

    function sr() {
      return pr
    }

    function Kr(rr) {
      return pr !== rr && (pr = rr, !0)
    }
  },
  41378: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr
    });
    var pr = tr(33),
      sr = tr(2266);

    function Kr(rr) {
      let {
        taskId: Lr,
        progress: tr
      } = rr;
      const pr = sr.e.get("_tasks");
      null !== pr && void 0 !== pr && pr[Lr] && sr.e.apply({
        _tasks: {
          ...pr,
          [Lr]: {
            ...pr[Lr],
            progress: tr
          }
        }
      })
    }
    pr.l.subscribe("clientTaskProgress", (rr => {
      Kr(rr)
    }))
  },
  42187: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => qr,
      d: () => ar,
      g: () => Sr,
      k: () => Nr,
      l: () => yr,
      p: () => kr,
      s: () => Cr,
      v: () => Rr,
      w: () => er
    });
    var pr = tr(2266),
      sr = tr(33),
      Kr = tr(2275);
    const Cr = (0, Kr.n)((function() {
        var rr, Lr, tr, sr;
        return {
          health: null !== (rr = pr.e.get("_health")) && void 0 !== rr ? rr : null,
          maxHealth: null !== (Lr = pr.e.get("_totalMaxHealth")) && void 0 !== Lr ? Lr : null,
          shield: null !== (tr = pr.e.get("_shield")) && void 0 !== tr ? tr : null,
          maxShield: null !== (sr = pr.e.get("maxShield")) && void 0 !== sr ? sr : null
        }
      }), [], (0, Kr.m)("_health", "_totalMaxHealth", "_shield", "maxShield")),
      br = [{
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

    function kr(rr, Lr) {
      return br[(rr ? 2 : 0) + (Lr ? 1 : 0)]
    }
    const Sr = (0, Kr.n)((function() {
      var rr;
      return null !== (rr = pr.e.get("_aura")) && void 0 !== rr ? rr : null
    }), [], (0, Kr.m)("_aura"));

    function Rr(rr) {
      return {
        watch: Lr => (0, sr.o)("shotPlayer", (tr => {
          let {
            playerId: pr,
            damage: sr,
            wasCrit: Kr,
            distance: Cr
          } = tr;
          rr(pr) && Lr({
            damage: sr,
            wasCrit: Kr,
            distance: Cr
          })
        }))
      }
    }

    function Nr(rr) {
      return (0, Kr.c)("chat", (Lr => {
        let {
          serverChatMsgId: tr,
          worldCodeLineId: pr,
          content: sr,
          chatterEId: Kr,
          chatterObjectsToReplay: Cr
        } = Lr;
        return {
          serverChatMsgId: null !== tr && void 0 !== tr ? tr : null,
          worldCodeLineId: null !== pr && void 0 !== pr ? pr : null,
          content: sr,
          author: Kr ? rr(Kr) : null,
          hiddenFromReplay: !0 === Cr
        }
      }))
    }
    const yr = (0, Kr.c)("chatRemoved");
    class qr {
      constructor() {
        this.shown = null, this.needed = null, this.neededSince = 0
      }
      update(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const tr = this.shown;
        return rr !== this.needed && (this.needed = rr, this.neededSince = Lr, null === rr && (this.shown = null)), this.shown !== this.needed && Lr - this.neededSince > 200 && (this.shown = this.needed), this.shown !== tr
      }
    }

    function Br(rr) {
      return [{
        translationKey: `touchKeys:${rr}`
      }]
    }
    const ar = {
      open: Br("open"),
      close: Br("close"),
      milk: Br("milk"),
      shear: Br("shear"),
      tame: Br("tame"),
      feed: Br("feed"),
      ride: Br("ride")
    };

    function er(rr) {
      return [{
        translationKey: "touchKeys:tameWith"
      }, " ", {
        icon: rr
      }]
    }
  },
  38248: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => br,
      g: () => Cr
    });
    var pr = tr(4853);
    let sr = null,
      Kr = null;

    function Cr() {
      return Kr ??= tr.e(258).then((() => tr(38116))).then((rr => {
        let {
          ITEM_SPRITES: Lr,
          ITEM_SPRITES_WITHOUT_FILE: tr,
          ITEM_FILES_WITHOUT_SPRITE: Kr
        } = rr;
        sr = function(rr, Lr, tr) {
          const sr = new Set,
            Kr = (0, pr.u)(Lr);
          let Cr = 0;
          for (const [pr, br] of rr.entries()) pr === Kr[Cr] ? Cr++ : sr.add(br);
          if ("" !== tr)
            for (const br of tr.split(pr.q)) sr.add(br);
          return sr
        }(Lr.split(pr.q), tr, Kr)
      }), (rr => {
        throw Kr = null, rr
      })), Kr
    }

    function br(rr) {
      var Lr, tr;
      return null !== (Lr = null === (tr = sr) || void 0 === tr ? void 0 : tr.has(rr)) && void 0 !== Lr && Lr
    }
  },
  42199: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => pr,
      d: () => Kr,
      e: () => sr
    });
    const pr = 128;

    function sr(rr, Lr, tr, pr) {
      const sr = 2 * Lr - 1,
        Kr = 1 - 2 * tr,
        Cr = rr(0) - sr * rr(3),
        br = rr(4) - sr * rr(7),
        kr = rr(8) - sr * rr(11),
        Sr = rr(1) - Kr * rr(3),
        Rr = rr(5) - Kr * rr(7),
        Nr = rr(9) - Kr * rr(11);
      pr[0] = br * Nr - kr * Rr, pr[1] = kr * Sr - Cr * Nr, pr[2] = Cr * Rr - br * Sr;
      const yr = pr[0] * rr(3) + pr[1] * rr(7) + pr[2] * rr(11) < 0 ? -1 : 1,
        qr = Math.hypot(pr[0], pr[1], pr[2]) * yr;
      return pr[0] /= qr, pr[1] /= qr, pr[2] /= qr, pr
    }

    function Kr(rr, Lr, tr, pr, sr, Kr) {
      const Cr = [Math.floor(Lr[0]), Math.floor(Lr[1]), Math.floor(Lr[2])],
        br = [0, 0, 0],
        kr = [1 / 0, 1 / 0, 1 / 0],
        Sr = [1 / 0, 1 / 0, 1 / 0];
      for (let yr = 0; yr < 3; yr++) br[yr] = Math.sign(tr[yr]), 0 !== br[yr] && (Sr[yr] = Math.abs(1 / tr[yr]), kr[yr] = (Cr[yr] + (br[yr] > 0 ? 1 : 0) - Lr[yr]) / tr[yr]);
      let Rr = 0,
        Nr = Math.abs(tr[0]) > Math.abs(tr[1]) ? 0 : 1;
      for (Math.abs(tr[2]) > Math.abs(tr[Nr]) && (Nr = 2); Rr <= pr;) {
        if (rr(Cr[0], Cr[1], Cr[2])) return sr[0] = Cr[0], sr[1] = Cr[1], sr[2] = Cr[2], Kr[0] = 0, Kr[1] = 0, Kr[2] = 0, Kr[Nr] = -br[Nr], !0;
        Nr = kr[0] < kr[1] ? 0 : 1, kr[2] < kr[Nr] && (Nr = 2), Rr = kr[Nr], Cr[Nr] += br[Nr], kr[Nr] += Sr[Nr]
      }
      return !1
    }
  },
  35794: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Br,
      d: () => qr,
      e: () => Rr,
      f: () => Nr,
      h: () => kr,
      i: () => Sr,
      m: () => br
    });
    var pr = tr(4217),
      sr = tr(33);
    const Kr = {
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

    function Cr() {
      return (0, pr.t)("frame")
    }

    function br(rr, Lr) {
      if (!Cr()) return Lr();
      const tr = performance.now();
      try {
        return Lr()
      } finally {
        const Lr = performance.now() - tr;
        Kr[rr] += Lr, Kr.maxMs = Math.max(Kr.maxMs, Lr)
      }
    }

    function kr(rr) {
      Cr() && (rr ? Kr.modelPageDraws++ : Kr.pageDraws++)
    }

    function Sr() {
      Cr() && Kr.workerDraws++
    }

    function Rr() {
      Cr() && Kr.workerAskedMs < 0 && (Kr.workerAskedMs = performance.now())
    }

    function Nr() {
      Cr() && Kr.workerStartedMs < 0 && (Kr.workerStartedMs = performance.now())
    }
    let yr = null;

    function qr() {
      return yr
    }

    function Br() {
      return {
        ...Kr
      }
    }
    sr.l.subscribe("gameJoined", (() => {
      Cr() && (Kr.maxMs = 0, yr = {
        atJoin: Br(),
        joinedMs: performance.now()
      })
    }))
  },
  38659: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Er,
      f: () => Yr,
      i: () => gr,
      l: () => xr,
      n: () => cr
    });
    var pr = tr(289),
      sr = tr(107);
    const Kr = new(tr(38263).e)(new URL(tr.p + tr.u(3), tr.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Cr = tr(1894),
      br = tr(2523),
      kr = tr(35794);
    const Sr = 1e4,
      Rr = 3e4;
    let Nr = null,
      yr = null,
      qr = null,
      Br = !1,
      ar = 0;
    const er = new Map;
    let Zr = null;
    const vr = new Map,
      wr = new Map;

    function xr(rr) {
      const Lr = new Promise(((Lr, tr) => {
        const pr = new Image;
        pr.crossOrigin = "anonymous", pr.fetchPriority = "high", pr.onload = () => {
          Lr(pr)
        }, pr.onerror = () => {
          tr(new Error(`A block icon's texture did not load: ${rr.slice(0,100)}`))
        }, pr.src = rr
      }));
      return (0, br.d)(Lr)
    }

    function jr(rr) {
      var Lr, tr;
      Br || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${rr}`), Br = !0, null === (Lr = Nr) || void 0 === Lr || Lr.terminate(), Nr = null, yr = null, vr.clear(), wr.clear();
      for (const pr of er.values()) pr(null);
      er.clear(), null === (tr = Zr) || void 0 === tr || tr()
    }

    function gr() {
      return null !== yr
    }

    function cr() {
      return (0, kr.e)(), qr ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === pr.e.ios_icon_worker_v1 && (0, sr.isWebKit)()) return;
        try {
          Nr = await async function() {
            return await Kr.ready(), Kr.start()
          }()
        } catch (br) {
          return void jr(`did not start (${String(br)})`)
        }
        let rr = () => {};
        const Lr = new Promise((Lr => {
          rr = Lr
        }));
        Nr.onmessage = Lr => {
          let {
            data: tr
          } = Lr;
          if ("started" === tr.type) yr = Nr, (0, kr.f)(), rr();
          else if ("failed" === tr.type) jr(`failed a draw (${tr.message})`);
          else {
            var pr;
            const rr = er.get(tr.id);
            rr && ((0, kr.i)(), rr(tr.url), er.delete(tr.id)), null === (pr = Zr) || void 0 === pr || pr()
          }
        }, Nr.onerror = Lr => {
          Lr.preventDefault(), jr(`stopped (${Lr.message||"its script did not load or run"})`), rr()
        };
        const tr = `did not start in ${Rr/1e3} s`;
        await (0, Cr.h)(Lr, Rr, tr).catch((() => {
          jr(tr)
        }))
      }(), qr
    }

    function lr() {
      if (null !== Zr || 0 === er.size) return;
      const rr = new Promise((rr => {
          Zr = rr
        })),
        Lr = `did not answer in ${Sr/1e3} s`;
      (0, Cr.h)(rr, Sr, Lr).then((() => {
        Zr = null, lr()
      }), (() => {
        Zr = null, jr(Lr)
      }))
    }

    function fr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      rr.postMessage(Lr, tr)
    }

    function ur(rr, Lr, tr, pr) {
      let sr = Lr.get(tr);
      return void 0 === sr && (sr = pr().then((async Lr => {
        let {
          image: tr,
          request: pr
        } = Lr;
        try {
          const Lr = await createImageBitmap(tr);
          fr(rr, pr(Lr), [Lr])
        } catch (sr) {
          jr(`could not take an image (${String(sr)})`)
        }
      })), sr.catch((() => {
        Lr.get(tr) === sr && Lr.delete(tr)
      })), Lr.set(tr, sr)), sr
    }
    async function Hr(rr, Lr) {
      cr();
      const tr = yr;
      if (null === tr) return null;
      if (await rr(tr), yr !== tr) return null;
      const pr = ++ar;
      return new Promise((rr => {
        er.set(pr, rr), fr(tr, Lr(pr)), lr()
      }))
    }

    function Er(rr, Lr, tr) {
      return Hr((Lr => Promise.all([rr.top, rr.left, rr.right].map((rr => function(rr, Lr) {
        return ur(rr, vr, Lr, (async () => ({
          image: await xr(Lr),
          request: rr => ({
            type: "texture",
            url: Lr,
            bitmap: rr
          })
        })))
      }(Lr, rr))))), (pr => ({
        type: "draw",
        id: pr,
        ...rr,
        size: Lr,
        outlineWidth: tr
      })))
    }

    function Yr(rr, Lr, tr, pr) {
      return Hr((tr => function(rr, Lr, tr) {
        return ur(rr, wr, Lr, (async () => {
          const {
            texture: rr,
            ...pr
          } = await tr();
          return {
            image: await xr(rr),
            request: rr => ({
              type: "model",
              name: Lr,
              bitmap: rr,
              geometry: pr
            })
          }
        }))
      }(tr, rr, Lr)), (Lr => ({
        type: "drawModel",
        id: Lr,
        name: rr,
        size: tr,
        outlineWidth: pr
      })))
    }
  },
  42185: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => sr
    });
    var pr = tr(2203);

    function sr(rr, Lr, tr) {
      return (0, pr.p)(rr, Lr) < tr
    }
  },
  40641: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr,
      d: () => pr
    });
    const pr = 3e3,
      sr = pr - 500
  },
  10150: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr
    });
    var pr = tr(1392);

    function sr(rr, Lr) {
      var tr, sr;
      try {
        const tr = (0, pr.b)();
        if ("function" === typeof tr) {
          const pr = new tr(rr, Lr);
          if (pr.type === rr) return pr
        }
      } catch {}
      const Kr = document.createEvent("Event");
      return Kr.initEvent(rr, null !== (tr = null === Lr || void 0 === Lr ? void 0 : Lr.bubbles) && void 0 !== tr && tr, null !== (sr = null === Lr || void 0 === Lr ? void 0 : Lr.cancelable) && void 0 !== sr && sr), Kr
    }
  },
  38690: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => yr,
      f: () => Rr,
      h: () => qr,
      i: () => Nr
    });
    var pr = tr(388),
      sr = tr(708),
      Kr = tr(719),
      Cr = tr(50);
    const br = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      kr = "playSessionGameNameWithVariation",
      Sr = "wasMatchmakePlayer";

    function Rr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cr.l;
      (0, Kr.m)(rr, br)
    }

    function Nr() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cr.l).setItem(Sr, !0)
    }

    function yr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cr.l;
      return (0, Kr.e)(rr, br)
    }

    function qr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cr.l;
      const tr = (0, Kr.e)(Lr, br),
        Rr = function(rr) {
          const Lr = rr.getItem(kr);
          return "string" !== typeof Lr ? null : Lr
        }(Lr),
        Nr = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cr.l).getItem(Sr)
        }(Lr);
      let yr;
      return yr = null !== tr && null !== Rr && (0, Kr.i)(Lr, br) && function(rr, Lr, tr) {
          const sr = (0, pr.ic)(rr),
            Kr = (0, pr.ic)(Lr),
            Cr = (0, pr.dc)(rr),
            br = (0, pr.dc)(Lr);
          return !(sr !== Kr || !tr) || sr === Kr && Cr === br
        }(Rr, rr, Nr) ? tr : (0, sr.h)(), (0, Kr.n)(Lr, br, yr), Lr.setItem(kr, rr),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cr.l).removeItem(Sr)
        }(Lr), yr
    }
  },
  41367: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Rr
    });
    var pr = tr(1362),
      sr = tr(1534),
      Kr = tr(26),
      Cr = tr(1504),
      br = tr(1516),
      kr = tr(1735),
      Sr = tr(38690);

    function Rr(rr) {
      let {
        Lt: Lr,
        tt: tr
      } = rr;
      const Rr = null !== Lr && void 0 !== Lr ? Lr : (0, br.b)().gameNameWithVariation;
      (0, pr.I)(Rr) && ((0, Sr.i)(), (0, Cr.Y)((() => {
        console.log("Received matchmaking order from game server to game", Lr), (0, Kr.o)("inGameReplay"), (0, kr.navigatePreserveSearch)((0, sr.d)(Rr, null !== tr && void 0 !== tr ? tr : void 0))
      }), "video_start"))
    }
  },
  41553: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr
    });
    var pr = tr(33),
      sr = tr(2309);

    function Kr(rr) {
      var Lr, tr;
      const Kr = (0, sr.m)(null !== (Lr = null === (tr = sr.u.toggleFreeCam) || void 0 === tr ? void 0 : tr[0]) && void 0 !== Lr ? Lr : null);
      pr.l.qN("showBottomMessage", {
        message: `Free Camera ${rr?"Enabled":"Disabled"}${Kr?` - Press ${Kr} to toggle`:""}`,
        timeoutLength: 2e3,
        type: "Warning"
      })
    }
  },
  41363: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Rr,
      d: () => kr,
      e: () => Sr,
      f: () => Nr
    });
    var pr = tr(2237),
      sr = tr(33),
      Kr = tr(1583),
      Cr = tr(1399);
    const br = new Map;

    function kr(rr, Lr) {
      sr.l.qN("newUiRequest", {
        id: rr,
        clientParameters: Lr
      }, !0)
    }

    function Sr(rr) {
      sr.l.qN("removeUiRequest", rr, !0);
      const Lr = br.get(rr);
      Lr && (Lr.tearDownNotification(), br.delete(rr))
    }

    function Rr() {
      sr.l.qN("clearUiRequests");
      for (const rr of br.values()) rr.tearDownNotification();
      br.clear()
    }

    function Nr(rr, Lr, tr, sr) {
      const kr = "string" === typeof Lr ? {
          translationKey: Lr
        } : Lr,
        Sr = Kr.NotificationProvider.showPromptPopup({
          title: kr.translationKey,
          textOpts: {
            title: (0, Cr.i)(kr.params, pr.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: tr,
          unlockPointerKey: "uiRequestPopup"
        });
      br.set(rr, Sr), Sr.getResult().then((Lr => {
        br.delete(rr), "notificationTornDown" !== Lr && sr(Lr)
      }))
    }
  },
  42205: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Nr,
      e: () => yr
    });
    var pr = tr(192),
      sr = tr(42209);
    const Kr = 20;

    function Cr(rr) {
      return rr.map(Math.floor).join(" ")
    }

    function br(rr) {
      return null === rr.amount || 1 === rr.amount ? rr.name : `${rr.amount} ${rr.name}`
    }
    var kr = tr(42214),
      Sr = tr(2266),
      Rr = tr(1516);

    function Nr(rr, Lr) {
      if (!rr) return kr.b;
      const tr = rr.playerFeet();
      if (!tr) return "The player isn't in the world yet, so no blocks can be seen.";
      const Kr = pr.i.EN,
        Cr = (0, sr.h)(null !== Lr && void 0 !== Lr ? Lr : tr, Kr),
        br = rr.chunkBlocks(Cr);
      return br ? (0, sr.e)(Cr, Kr, ((Lr, tr, pr) => {
        const sr = br(Lr, tr, pr);
        return 0 === sr ? null : rr.blockName(sr).split("|")[0]
      }), tr) : `The chunk from ${Cr.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${tr.map(Math.floor).join(" ")}.`
    }

    function yr(rr) {
      var Lr, tr, pr;
      if (!rr) return kr.e;
      const sr = rr.playerFeet();
      if (!sr) return "The player isn't in the world yet, so nothing in it can be seen.";
      const {
        slots: Nr,
        heldSlot: yr
      } = rr.inventory();
      return function(rr) {
        const Lr = [];
        null !== rr.game && Lr.push(`Game: ${rr.game}.`);
        const tr = null === rr.health ? "" : `, health ${Math.round(rr.health)}${null===rr.maxHealth?"":` of ${Math.round(rr.maxHealth)}`}`;
        Lr.push(`The player (the creator) stands at ${Cr(rr.position)}${tr}, ${rr.creative?"in":"not in"} creative mode.`);
        const pr = rr.slots[rr.heldSlot];
        Lr.push(pr ? `Holding (slot ${rr.heldSlot}): ${br(pr)}.` : `Holding nothing (slot ${rr.heldSlot} is empty).`);
        const sr = rr.slots.flatMap(((rr, Lr) => rr ? [`slot ${Lr}: ${br(rr)}`] : []));
        Lr.push(sr.length > 0 ? `Inventory: ${sr.join(", ")}.` : "Inventory: empty.");
        const kr = Lr => Math.hypot(Lr.position[0] - rr.position[0], Lr.position[1] - rr.position[1], Lr.position[2] - rr.position[2]),
          Sr = [...rr.nearby].sort(((rr, Lr) => kr(rr) - kr(Lr)));
        if (0 === Sr.length) Lr.push("No other players or mobs are near enough to see.");
        else {
          Lr.push("Near them, nearest first:");
          for (const rr of Sr.slice(0, Kr)) {
            const tr = "player" === rr.kind ? `player "${rr.name||"?"}"` : rr.name && rr.name !== rr.kind ? `${rr.kind} "${rr.name}"` : rr.kind,
              pr = Math.round(kr(rr));
            Lr.push(`- ${tr} at ${Cr(rr.position)}, ${pr} block${1===pr?"":"s"} away`)
          }
          Sr.length > Kr && Lr.push(`- and ${Sr.length-Kr} more further away`)
        }
        return rr.droppedItems > 0 && Lr.push(`${rr.droppedItems} dropped item${1===rr.droppedItems?" is":"s are"} on the ground nearby.`), Lr.join("\n")
      }({
        game: null !== (Lr = (0, Rr.b)().gameNameWithVariation) && void 0 !== Lr ? Lr : null,
        position: sr,
        health: null !== (tr = Sr.e.get("_health")) && void 0 !== tr ? tr : null,
        maxHealth: null !== (pr = Sr.e.get("_totalMaxHealth")) && void 0 !== pr ? pr : null,
        creative: !0 === Sr.e.get("creative"),
        heldSlot: yr,
        slots: Nr,
        nearby: rr.nearby(),
        droppedItems: rr.droppedItems()
      })
    }
  },
  43611: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      attachPlayGameSources: () => Gp,
      playGameSources: () => mp
    });
    var pr = tr(2237),
      sr = tr(43476),
      Kr = tr(6067),
      Cr = tr(38416),
      br = tr(43588),
      kr = tr(42187),
      Sr = tr(33),
      Rr = tr(6082),
      Nr = tr(6077),
      yr = tr(43388),
      qr = tr(43410),
      Br = tr(43620),
      ar = tr(43399);
    (0, ar.m)(Rr.ic.Chat, (rr => {
      if (rr.payloadKind !== Nr.zc.Msgpack) return;
      const Lr = function(rr) {
        if (null === rr || "object" !== typeof rr || !("content" in rr)) return null;
        const {
          chatMsgId: Lr,
          worldCodeLineId: tr,
          content: pr,
          chatterEId: sr,
          chatterObjectsToReplay: Kr
        } = rr;
        return {
          serverChatMsgId: null !== Lr && void 0 !== Lr ? Lr : void 0,
          worldCodeLineId: null !== tr && void 0 !== tr ? tr : void 0,
          content: pr,
          chatterEId: void 0 === sr || null === sr ? void 0 : String(sr),
          chatterObjectsToReplay: Kr
        }
      }((0, yr.b)(rr.payload));
      null !== Lr && Sr.l.qN("chat", Lr, !0)
    })), (0, ar.m)(Rr.ic.ChatRemoved, (rr => {
      if (rr.payloadKind === Nr.zc.Msgpack) {
        const {
          chatMsgId: Lr
        } = (0, yr.b)(rr.payload);
        Sr.l.qN("chatRemoved", Lr, !0)
      }
    }));
    const er = {
        chatReceived: (0, kr.k)((function(rr) {
          var Lr, tr, pr;
          return {
            id: rr,
            name: null !== (Lr = Br.g.getName(rr)) && void 0 !== Lr ? Lr : null,
            local: (0, qr.f)() === rr,
            profileEffect: null !== (tr = null === (pr = (0, Br.k)(rr)) || void 0 === pr ? void 0 : pr.profileEffect) && void 0 !== tr ? tr : null
          }
        })),
        chatRemoved: kr.l
      },
      Zr = {
        sendChatMessage(rr) {
          var Lr, tr;
          let {
            XC: pr,
            channelName: sr
          } = rr;
          return null !== (Lr = null === (tr = (0, Cr.g)()) || void 0 === tr ? void 0 : tr.clientApi.sendChat(pr, sr)) && void 0 !== Lr && Lr
        }
      };
    var vr = tr(192),
      wr = tr(2266),
      xr = tr(43357),
      jr = tr(42185);
    const gr = [0, 0, 0],
      cr = {
        codeBlockClickable(rr) {
          var Lr;
          const tr = (0, Cr.g)();
          if (null === tr || void 0 === tr || !tr.isSessionLive) return !1;
          const pr = tr.api;
          if (0 !== (xr.r.playerFlags(pr.apiView, 0) & xr.Id.Crouching)) return !1;
          const sr = pr.queries.directorEntity(pr.localId) >= xr.ub.BYTES ? pr.memoryData(pr.scratch(), xr.ub.BYTES, 8, "the local player's DirectorEntity") : null;
          if (null === sr) return !1;
          for (let Kr = 0; Kr < 3; Kr++) gr[Kr] = xr.ub.feet(sr, 0, Kr);
          return gr[1] += xr.ub.eyeHeight(sr, 0), (0, jr.d)(gr, rr, null !== (Lr = wr.e.get("blockReach")) && void 0 !== Lr ? Lr : vr.i.gZ)
        }
      },
      lr = {
        clickCodeBlock(rr) {
          var Lr;
          null === (Lr = (0, Cr.g)()) || void 0 === Lr || Lr.clickCodeBlock(rr)
        }
      };
    var fr = tr(43371),
      ur = tr(43627),
      Hr = tr(1190),
      Er = tr(41386),
      Yr = tr(6062),
      Fr = tr(43378),
      ir = tr(43366),
      nr = tr(43381);

    function Dr(rr) {
      if (null === rr) return null;
      const Lr = [];
      for (const tr of rr) {
        const rr = Object.keys(tr)[0];
        if ("hr" === rr) {
          const {
            str: rr,
            style: pr,
            clickableUrl: sr
          } = tr.hr, Kr = Object.keys(rr)[0], Cr = rr[Kr];
          "string" !== Kr && "styledEntityName" !== Kr && "styledTranslatedText" !== Kr || Lr.push({
            str: Cr,
            style: pr,
            clickableUrl: sr
          })
        } else Lr.push(tr[rr])
      }
      return Lr
    }
    const Tr = {
      screenPos(rr) {
        var Lr, tr;
        return null !== (Lr = null === (tr = (0, Cr.g)()) || void 0 === tr ? void 0 : tr.renderFrame.projectWorldPosToScreenPos(rr)) && void 0 !== Lr ? Lr : {
          x: 0,
          y: 0
        }
      }
    };
    let Jr = !1;

    function Wr() {
      Jr || (Jr = !0, (0, ar.m)(Rr.ic.ProgressBarUpdate, (rr => {
        const Lr = (0, nr.i)(rr);
        (0, nr.d)(Lr) && Sr.l.qN("progressBarUpdate", Lr, !0)
      })), (0, ar.m)(Fr.w, (rr => {
        const Lr = (0, nr.f)(Fr.w, rr);
        Lr && Sr.l.qN("middleScreenBarInitiate", {
          duration: Lr.Wt,
          Pt: Lr.Pt,
          horizBarRemOffset: Lr.ot
        }, !0)
      })), (0, ar.m)(Rr.ic.RemoveMiddleScreenBar, (() => {
        Sr.l.qN("middleScreenBarRemove")
      })), (0, ar.m)(Fr.Z, (rr => {
        const Lr = (0, nr.f)(Fr.Z, rr);
        if (Lr) {
          var tr;
          const rr = Lr.tL ? null === (tr = (0, Cr.g)()) || void 0 === tr ? void 0 : tr.renderFrame.projectDirectionToScreenPos(Lr.tL) : void 0;
          Sr.l.qN("sendHitmarker", {
            LL: Lr.LL,
            screenPos: rr
          }, !0)
        }
      })), (0, ar.m)(Fr.eb, (rr => {
        const Lr = (0, nr.f)(Fr.eb, rr);
        if (Lr) {
          const {
            id: rr,
            position: tr,
            style: pr,
            NK: sr,
            qK: Kr
          } = Lr;
          Sr.l.qN("setDirectionArrow", {
            id: rr,
            position: tr,
            style: pr,
            text: Dr(sr),
            qK: Kr
          }, !0)
        }
      })), (0, ar.m)(Fr.e, (rr => {
        const Lr = (0, nr.f)(Fr.e, rr);
        Lr && Sr.l.qN("clearDirectionArrow", {
          id: Lr.id
        }, !0)
      })), (0, ar.m)(Fr.r, (rr => {
        const Lr = (0, nr.f)(Fr.r, rr);
        Lr && Sr.l.qN("flyingMiddleMessage", {
          content: Dr(Lr.Mr),
          Gr: Lr.Gr,
          Qr: Lr.Qr
        }, !0)
      })), (0, ar.m)(Rr.ic.WorldVariation, (rr => {
        const Lr = (0, nr.i)(rr);
        if ("string" === typeof Lr) {
          const rr = Lr === Hr.c ? null : {
            message: `Currently loaded as variation: ${Lr}`,
            type: "Warning"
          };
          Sr.l.qN("showPermanentBottomMessage", rr, !0)
        }
      })), (0, ar.m)(Fr.F, (rr => {
        const Lr = (0, nr.f)(Fr.F, rr);
        Lr && function(rr, Lr) {
          const {
            type: tr,
            params: pr
          } = (0, Er.g)(Lr), sr = {
            ...pr
          };
          for (const Kr of Er.e) sr[Kr] && (sr[Kr] = Dr(sr[Kr]));
          Yr.b.queueQTE(rr, tr, sr).getResult().then((Lr => {
            var tr;
            "boolean" === typeof Lr && (null === (tr = (0, Cr.g)()) || void 0 === tr || tr.send(ir.d.QteResponse, {
              qteId: rr,
              qteResponse: Lr
            }))
          }))
        }(Lr.id, Lr.xp)
      })), (0, ar.m)(Fr.R, (rr => {
        const Lr = (0, nr.f)(Fr.R, rr);
        "number" === typeof Lr && Yr.b.cancelQTE(Lr)
      })), (0, ar.h)((() => {
        Yr.b.reset()
      })), (0, ar.l)((() => {
        Yr.b.reset()
      })), (0, ar.m)(Rr.ic.EditItemCraftingRecipes, (rr => {
        const Lr = (0, nr.i)(rr);
        (0, nr.d)(Lr) && Sr.l.qN("craftingRecipesEdited", {
          itemName: Lr.craftingRecipeItemName,
          recipesForItem: Lr.recipesForItem
        })
      })), (0, ar.m)(Fr.N, (rr => {
        const Lr = (0, nr.f)(Fr.N, rr);
        Lr && Sr.l.qN("craftingRecipesEdited", {
          itemName: Lr.EK,
          recipesForItem: []
        })
      })))
    }
    var Pr = tr(26);
    const or = [{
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

    function Or(rr) {
      return xr.r.playerFlags(rr.api.apiView, 0)
    }
    const Ar = {
        freeCamera: (0, qr.d)((rr => () => {
          const Lr = rr.isSessionLive && 0 !== (Or(rr) & xr.Id.FreeCamMoves),
            tr = rr.freeCameraAllowed() && null === Pr.d.get("scriptedCameraFacing");
          return or[(tr ? 2 : 0) + (Lr ? 1 : 0)]
        }), or[0], (rr => (0, Kr.w)(rr)))
      },
      dr = {
        setFreeCameraMovesFly: rr => {
          var Lr;
          null === (Lr = (0, Cr.g)()) || void 0 === Lr || Lr.setFreeCameraMovesFly(rr)
        }
      },
      Ir = {
        freeCameraPos: () => {
          const rr = (0, Cr.g)();
          return null !== rr && void 0 !== rr && rr.isSessionLive && rr.renderFrame.hasView && 0 !== (Or(rr) & xr.Id.FreeCam) ? rr.renderFrame.cameraPosition : null
        }
      };
    var Xr = tr(41553);
    let Mr = !1,
      hr = !1;

    function mr() {
      const rr = (0, Cr.g)();
      if (null === rr || void 0 === rr || !rr.isSessionLive) return void(Mr = !1);
      const Lr = 0 !== (xr.r.playerFlags(rr.api.apiView, 0) & xr.Id.FreeCam);
      Lr !== Mr && (Mr = Lr, (0, Xr.c)(Lr))
    }
    var Gr = tr(388),
      Qr = tr(39212),
      Vr = tr(2275);
    var zr = tr(40641),
      Ur = tr(43629),
      rL = tr(43401);
    const LL = {
      interactPrompt: null,
      blockText: null,
      neededTool: null
    };
    let tL = "off";

    function pL(rr) {
      var Lr;
      return null === rr ? null : {
        label: null !== (Lr = (0, Ur.c)(rr, "interactionPrompt")) && void 0 !== Lr ? Lr : null
      }
    }
    const sL = new Map([
      [xr.tc.Open, {
        label: kr.d.open
      }],
      [xr.tc.Close, {
        label: kr.d.close
      }],
      [xr.tc.Milk, {
        label: kr.d.milk
      }],
      [xr.tc.Shear, {
        label: kr.d.shear
      }],
      [xr.tc.Tame, {
        label: kr.d.tame
      }],
      [xr.tc.Feed, {
        label: kr.d.feed
      }],
      [xr.tc.Ride, {
        label: kr.d.ride
      }]
    ]);
    class KL {
      constructor() {
        this.target = LL, this.Jb = xr.cd, this.optionName = null, this.pickaxe = new kr.b
      }
      read(rr) {
        var Lr;
        const tr = xr.r.targetBlockId(rr.api.apiView, 0);
        tr !== this.Jb && (this.Jb = tr, this.optionName = tr === xr.cd ? null : `${rr.tables.getMetaInfo(tr).rootName}CrosshairText`);
        const pr = null === this.optionName ? null : null !== (Lr = rr.tables.getClientOption(this.optionName)) && void 0 !== Lr ? Lr : null;
        this.pickaxe.update(function(rr, Lr) {
          var tr, pr, sr;
          if (0 === (xr.r.playerFlags(rr.api.apiView, 0) & xr.Id.Breaking) || Lr === xr.cd || 0 === Lr) return null;
          const {
            tables: Kr
          } = rr;
          if (!0 === Kr.getClientOption("creative")) return null;
          const Cr = Kr.nameOfId(Lr),
            br = null === (tr = rr.items.QS()) || void 0 === tr ? void 0 : tr.name,
            kr = null !== (pr = Kr.getItemStat(Cr, "harvestLevel")) && void 0 !== pr ? pr : 0;
          return (0, Gr.Zc)({
            blockHarvestType: Kr.getDefaultItemStat(Cr, "harvestType"),
            blockHarvestLevel: Kr.getDefaultItemStat(Cr, "harvestLevel"),
            harvestLevel: kr,
            heldToolType: void 0 === br ? void 0 : Kr.getDefaultItemStat(br, "harvests"),
            heldToolLevel: void 0 === br ? void 0 : Kr.getDefaultItemStat(br, "level")
          }) && null !== (sr = Qr.t[kr]) && void 0 !== sr ? sr : null
        }(rr, tr)), rr.watchPromptPick(tL);
        const sr = "touch" === tL ? function(rr) {
          var Lr;
          const tr = rr.interactLabel;
          return tr === xr.tc.Entity ? pL(rr.promptEntity) : tr === xr.tc.TameWith ? {
            label: (0, kr.w)(rr.tables.nameOfId(rr.interactIcon))
          } : null !== (Lr = sL.get(tr)) && void 0 !== Lr ? Lr : null
        }(rr) : pL(rr.promptEntity);
        return this.target = (0, Vr.p)(this.target, {
          interactPrompt: sr,
          blockText: pr,
          neededTool: this.pickaxe.shown
        }), this.target
      }
    }
    let CL = null;
    const bL = {
      current: () => {
        var rr, Lr;
        return null !== (rr = null === (Lr = CL) || void 0 === Lr ? void 0 : Lr.target) && void 0 !== rr ? rr : LL
      },
      watch: rr => {
        const Lr = new KL;
        CL = Lr;
        const tr = (0, qr.g)((tr => {
          let pr = Lr.read(tr);
          rr(pr);
          const sr = (0, Kr.y)((() => {
            const sr = Lr.read(tr);
            sr !== pr && (pr = sr, rr(sr))
          }));
          return () => {
            sr(), tr.watchPromptPick("off")
          }
        }));
        return () => {
          tr(), CL === Lr && (CL = null)
        }
      }
    };
    let kL = Number.NEGATIVE_INFINITY;
    const SL = {
        health: kr.s,
        aura: kr.g,
        hotbar: rL.b.states.hotbar,
        heldItemAim: rL.b.states.heldItemAim,
        crouching: (0, qr.d)((rr => function(rr) {
          const Lr = () => 0 !== (xr.r.playerFlags(rr.apiView, 0) & xr.Id.Crouching);
          return {
            current: Lr,
            watch(rr) {
              let tr = Lr();
              return (0, Kr.w)((() => {
                const pr = Lr();
                pr !== tr && (tr = pr, rr(pr))
              }))
            }
          }
        }(rr.api).current), !1, (rr => (0, Kr.w)(rr))),
        flight: (0, qr.d)((rr => () => function(rr) {
          const Lr = xr.r.playerFlags(rr.apiView, 0);
          return (0, kr.p)(0 !== (Lr & xr.Id.CanFly), 0 !== (Lr & xr.Id.Flying))
        }(rr.api)), (0, kr.p)(!1, !1), (rr => (0, Kr.w)(rr))),
        gliderBoostFuel: (0, qr.d)((rr => () => xr.r.gliderBoostFuel(rr.api.apiView, 0)), 0, (rr => (0, Kr.w)(rr))),
        crosshairTarget: bL
      },
      RL = {
        hotbarSlotRequested: rL.b.events.hotbarSlotRequested,
        hotbarScrolled: rL.b.events.hotbarScrolled,
        numberKeyPressed: rL.b.events.numberKeyPressed,
        shotDamageToShow: (0, kr.v)((rr => !0 === (0, Ur.c)(rr, "showDamageAmounts")))
      },
      NL = {
        selectHotbarSlot: rL.b.commands.selectHotbarSlot,
        setCrosshairInteractPrompt: rr => {
          tL = rr
        }
      },
      yL = {
        momentumFrac: function() {
          var rr, Lr, tr;
          const pr = (0, Cr.g)(),
            sr = null === pr || void 0 === pr || null === (rr = pr.items.QS()) || void 0 === rr || null === (Lr = rr.attributes) || void 0 === Lr || null === (tr = Lr.customAttributes) || void 0 === tr ? void 0 : tr.enchantments;
          if (null === pr) return kL = Number.NEGATIVE_INFINITY, 0;
          const Kr = performance.now();
          return 0 !== (xr.r.playerFlags(pr.api.apiView, 0) & xr.Id.Breaking) && (kL = Kr), null === sr || void 0 === sr || !sr.Momentum || Kr - kL >= zr.d ? 0 : Math.max(0, xr.r.momentumFrac(pr.api.apiView, 0))
        }
      };
    var qL = tr(43361);
    const BL = {
      lobbyManage(rr) {
        var Lr;
        null === (Lr = (0, Cr.g)()) || void 0 === Lr || Lr.send(ir.d.LobbyManage, rr)
      }
    };
    var aL = tr(1378),
      eL = tr(38707),
      ZL = tr(10223),
      vL = tr(1864),
      wL = tr(3609),
      xL = tr(6089);
    let jL = !1;

    function gL(rr) {
      jL = rr
    }

    function cL() {
      "inGame" !== Pr.d.get("gameState") || (0, vL.v)() || Sr.l.qN("ctrlCrouchWithoutFullscreen")
    }
    let lL = !1;
    const fL = {
        OpenEmoteWheel: () => {
          gL(!0), lL = !0, queueMicrotask((() => {
            lL && (lL = !1, Sr.l.qN("requestEmoteWheelHoldOpen"))
          }))
        },
        ToggleFullCoordinateOverlay: () => {
          Sr.l.qN("toggleFullCoordinateOverlay")
        },
        KeyYPressed: () => {
          (0, eL.c)() || Sr.l.qN("YKeyPressed")
        },
        KeyXPressed: () => {
          (0, eL.c)() || Sr.l.qN("XKeyPressed")
        },
        CtrlCrouch: cL,
        "primary-fire": () => {
          Sr.l.qN("mouseState", {
            Hb: aL.d.DownFirePrimary,
            isDown: !0
          })
        },
        "alt-fire": () => {
          Sr.l.qN("mouseState", {
            Hb: aL.d.DownFireSecondary,
            isDown: !0
          })
        },
        TouchHold: () => {
          Sr.l.qN("mouseState", {
            Hb: aL.d.TouchDownLong,
            isDown: !0
          })
        }
      },
      uL = {
        OpenEmoteWheel: () => {
          gL(!1), lL ? (lL = !1, (0, ZL.c)() || Sr.l.qN("requestEmoteWheelHoldOpen")) : Sr.l.qN("requestEmoteWheelHoldRelease")
        },
        CtrlCrouch: cL,
        "primary-fire": () => {
          Sr.l.qN("mouseState", {
            Hb: aL.d.UpFirePrimary,
            isDown: !1
          })
        },
        "alt-fire": () => {
          Sr.l.qN("mouseState", {
            Hb: aL.d.UpFireSecondary,
            isDown: !1
          })
        },
        TouchDig: () => {
          Sr.l.qN("mouseState", {
            Hb: aL.d.UpFirePrimary,
            isDown: !1
          })
        }
      };
    let HL = !1;

    function EL() {
      HL || (HL = !0, (0, xL.h)((rr => {
        if ((0, sr.b)()) return;
        const Lr = (0, xL.f)(rr) ? "primary-fire" : rr.action;
        var tr;
        if (rr.down) {
          if (0 === (rr.flags & wL.c.Synthetic)) {
            var pr;
            null === (pr = fL[Lr]) || void 0 === pr || pr.call(fL)
          }
        } else null === (tr = uL[Lr]) || void 0 === tr || tr.call(uL)
      })))
    }
    var YL = tr(375),
      FL = tr(107),
      iL = tr(50),
      nL = tr(43493),
      DL = tr(1516),
      TL = tr(3638);
    let JL = !1;
    const WL = {
      sendCodeCollab(rr) {
        var Lr;
        null === (Lr = (0, Cr.g)()) || void 0 === Lr || Lr.send(ir.d.CodeCollab, (0, ir.r)(rr), (0, TL.c)(rr))
      }
    };
    var PL = tr(41445),
      oL = tr(10150);
    let OL = null,
      AL = !1,
      dL = null;

    function IL() {
      return "inGame" === Pr.d.get("gameState") && !(0, eL.c)()
    }
    const XL = {
        OpenInventory: rr => {
          (0, vL.Q)(rr, "inventory", (0, qL.q)())
        },
        OpenShop: rr => {
          OL && IL() && (0, vL.P)(rr, YL.o.SHOP, !OL.shopIsEmpty(wr.e.get("shopInfo")))
        },
        OpenLobbyLeaderboard: rr => {
          var Lr, tr;
          IL() && (0, vL.U)(rr, (0, PL.d)({
            lobbyLeaderboardInfo: wr.e.get("lobbyLeaderboardInfo"),
            lobbyManage: wr.e.get("lobbyManage")
          }), null !== (Lr = null === (tr = OL) || void 0 === tr ? void 0 : tr.getClientGameLeaderboardKey()) && void 0 !== Lr ? Lr : null)
        },
        OpenTasksAndLeaderboard: rr => {
          var Lr;
          const tr = null === (Lr = OL) || void 0 === Lr ? void 0 : Lr.getClientGameMapKey();
          tr ? (0, vL.V)(rr, !0, tr) : (0, vL.Q)(rr, "retentionFeatures", !(!wr.e.get("_tasks") && !wr.e.get("_availableLeaderboards")))
        },
        OpenInviteLink: rr => {
          (0, vL.Q)(rr, "inviteLink", FL.featureFlags.canUseInviteLinks)
        },
        OpenCodeEditor: rr => {
          IL() && function(rr) {
            const Lr = (0, Cr.g)(),
              tr = null !== Lr && void 0 !== Lr && Lr.isSessionLive ? Lr.api : null,
              pr = tr ? tr.ZH(tr.localId) : null;
            (0, vL.V)(rr, null !== pr && (0, TL.b)((0, DL.b)()), (() => {
              (0, TL.d)(pr)
            }))
          }(rr)
        },
        HideUi: () => {
          Sr.l.qN("showUi", !1)
        }
      },
      ML = {
        HideUi: () => {
          Sr.l.qN("showUi", !0)
        }
      };

    function hL() {
      AL || (AL = !0, tr.e(184).then((() => tr(65467))).then((rr => {
        OL = rr
      }), (rr => {
        console.error("[bloxd-wasm-client] the menu keys' checks did not load", rr)
      })), (0, nL.B)((rr => {
        rr || !(0, nL.j)() || (0, FL.isMobile)() || !iL.h.getItem("disableFullscreen") || (0, vL.s)() || Pr.d.set({
          openEverythingMenuName: YL.o.SETTINGS
        })
      })), (0, xL.h)((rr => {
        let {
          action: Lr,
          down: tr,
          press: pr
        } = rr;
        var Kr, Cr;
        (0, sr.b)() || (tr ? null === (Kr = XL[Lr]) || void 0 === Kr || Kr.call(XL, function(rr) {
          var Lr;
          if (0 === rr || (null === (Lr = dL) || void 0 === Lr ? void 0 : Lr.press) !== rr) {
            const Lr = {
              press: rr,
              event: (0, oL.c)("inputAction")
            };
            dL = Lr, queueMicrotask((() => {
              dL === Lr && (dL = null)
            }))
          }
          return dL.event
        }(pr)) : null === (Cr = ML[Lr]) || void 0 === Cr || Cr.call(ML))
      })))
    }
    var mL = tr(41378),
      GL = tr(41367),
      QL = tr(41363);
    const VL = {
      completeTask(rr) {
        var Lr;
        null === (Lr = (0, Cr.g)()) || void 0 === Lr || Lr.send(ir.d.CompleteTask, (0, ir.u)(rr))
      },
      setServerCookie(rr) {
        var Lr;
        let {
          key: tr,
          value: pr
        } = rr;
        null === (Lr = (0, Cr.g)()) || void 0 === Lr || Lr.send(ir.d.GeneralCookieSet, (0, ir.z)({
          UR: tr,
          rN: pr
        }))
      },
      achievementRequest(rr) {
        var Lr;
        null === (Lr = (0, Cr.g)()) || void 0 === Lr || Lr.send(ir.d.AchievementRequest, (0, ir.g)(JSON.stringify(rr)))
      },
      answerUiRequest(rr) {
        var Lr;
        let {
          id: tr,
          xR: pr
        } = rr;
        null === (Lr = (0, Cr.g)()) || void 0 === Lr || Lr.send(ir.d.UiRequestResp, (0, ir.$)({
          Wb: tr,
          Pb: pr,
          ob: 5
        }))
      },
      chooseRewardedAd(rr) {
        var Lr;
        let {
          id: tr,
          xR: pr
        } = rr;
        null === (Lr = (0, Cr.g)()) || void 0 === Lr || Lr.send(ir.d.UiRequestResponded, (0, ir.Z)({
          id: tr,
          xR: pr
        }))
      },
      requestLeaderboard(rr) {
        var Lr;
        let {
          category: tr,
          timeframe: pr,
          seeTop: sr
        } = rr;
        null === (Lr = (0, Cr.g)()) || void 0 === Lr || Lr.send(ir.d.LeaderboardRequest, {
          category: tr,
          timeframe: pr,
          seeTop: sr
        })
      }
    };
    let zL = !1;
    const UL = vr.i.wZ / 2,
      rt = [UL, -UL, -UL, -UL, UL, UL, -UL, UL],
      Lt = [0, 0, 0];

    function tt(rr, Lr, tr) {
      for (let pr = 0; pr < rr.length; pr += 2)
        if (rr[pr] === Lr && rr[pr + 1] === tr) return !0;
      return !1
    }
    const pt = {
      blocksStandingOn: function() {
        const rr = (0, Cr.g)();
        if (null === rr) return [];
        const {
          api: Lr,
          chunks: tr,
          tables: pr
        } = rr;
        if (!Lr.readPosition(Lr.localId, Lt)) return [];
        const [sr, Kr, br] = Lt, kr = Math.ceil(Kr) - 1, Sr = [], Rr = [];
        for (let Cr = 0; Cr < rt.length; Cr += 2) {
          const rr = sr + rt[Cr],
            Lr = br + rt[Cr + 1];
          if (Number.isInteger(rr) || Number.isInteger(Lr)) continue;
          const Kr = Math.floor(rr),
            Nr = Math.floor(Lr);
          if (tt(Rr, Kr, Nr)) continue;
          const yr = tr.Jb(Kr, kr, Nr);
          pr.isSolidBlockId(yr) && (Rr.push(Kr, Nr), Sr.push(pr.nameOfId(yr)))
        }
        return Sr
      },
      dropAhead: function() {
        const rr = (0, Cr.g)();
        return null !== rr && 0 !== (xr.r.playerFlags(rr.api.apiView, 0) & xr.Id.DropAhead)
      }
    };
    var st = tr(39117),
      Kt = tr(41420),
      Ct = tr(36086),
      bt = tr(1583),
      kt = tr(43418);
    const St = new Set(["replayLoad", "replaySave", "replaySaveAs", "replayTimelineZoomIn", "replayTimelineZoomOut"]),
      Rt = new Set(["replaySkipBack", "replaySkipForward", "replaySpeedUp", "replaySpeedDown", "replayRecordKeyframe"]);

    function Nt() {
      const rr = new Set;
      return {
        add: Lr => (rr.add(Lr), () => {
          rr.delete(Lr)
        }),
        fire() {
          for (const Lr of rr) Lr()
        }
      }
    }
    const yt = Object.freeze([]);

    function qt(rr, Lr) {
      let tr, {
        rereads: pr,
        followLocalId: sr
      } = Lr;
      const Cr = () => (tr = (0, Vr.p)(tr, rr()), tr);
      return {
        current: Cr,
        watch(rr) {
          const Lr = (0, Br.d)((Lr => {
            pr(Lr) && rr(Cr())
          }));
          if (!sr) return Lr;
          let tr = (0, qr.f)();
          const br = (0, Kr.y)((() => {
            const Lr = (0, qr.f)();
            Lr !== tr && (tr = Lr, rr(Cr()))
          }));
          return () => {
            Lr(), br()
          }
        }
      }
    }
    const Bt = {
        players: qt((function() {
          const rr = Br.g.ids(),
            Lr = {};
          for (const Kr of rr) {
            var tr, pr, sr;
            Lr[Kr] = {
              name: null !== (tr = Br.g.getName(Kr)) && void 0 !== tr ? tr : null,
              ranks: null !== (pr = Br.g.getSetting(Kr, "ranks")) && void 0 !== pr ? pr : yt,
              cosmetics: null !== (sr = (0, Br.k)(Kr)) && void 0 !== sr ? sr : null
            }
          }
          return {
            ids: rr,
            byId: Lr,
            localId: (0, qr.f)()
          }
        }), {
          rereads: rr => "roster" !== rr.kind || rr.members || rr.settings.has("ranks"),
          followLocalId: !0
        }),
        lobbyLeaderboardRows: qt((function() {
          const rr = {};
          for (const sr of Br.g.ids()) {
            var Lr, tr, pr;
            rr[sr] = {
              colour: null !== (Lr = Br.g.getSetting(sr, "colorInLobbyLeaderboard")) && void 0 !== Lr ? Lr : null,
              values: null !== (tr = Br.g.getSetting(sr, "lobbyLeaderboardValues")) && void 0 !== tr ? tr : null,
              tags: null !== (pr = Br.g.getSetting(sr, "lobbyLeaderboardTags")) && void 0 !== pr ? pr : null
            }
          }
          return rr
        }), {
          rereads: function(rr) {
            if ("roster" !== rr.kind) return "reset" === rr.kind;
            const {
              members: Lr,
              settings: tr
            } = rr;
            return Lr || tr.has("colorInLobbyLeaderboard") || tr.has("lobbyLeaderboardValues") || tr.has("lobbyLeaderboardTags")
          },
          followLocalId: !1
        })
      },
      et = {
        cosmeticsUpdated: {
          watch: rr => (0, Br.d)((Lr => {
            if ("cosmetics" !== Lr.kind) return;
            const tr = (0, qr.f)();
            rr(Lr.updates.map((rr => {
              let {
                IK: Lr,
                XK: pr,
                MK: sr
              } = rr;
              return {
                local: Lr === tr,
                XK: pr,
                MK: sr
              }
            })))
          }))
        }
      };
    var Zt = tr(4314),
      vt = tr(1995),
      wt = tr(713),
      xt = tr(43534);
    let jt = !1,
      gt = null;
    const ct = {
      setShopOpen(rr) {
        var Lr;
        null === (Lr = (0, Cr.g)()) || void 0 === Lr || Lr.send(ir.d.ShopMenuChanged, (0, ir.V)(rr))
      },
      buyShopItem(rr) {
        var Lr;
        let {
          categoryKey: tr,
          itemKey: pr,
          userInput: sr
        } = rr;
        null === (Lr = (0, Cr.g)()) || void 0 === Lr || Lr.send(ir.d.ItemBought, {
          categoryKey: tr,
          itemKey: pr,
          shopVersion: wr.e.get("_shopVersion"),
          userInput: sr
        })
      }
    };
    let lt = !1;
    var ft = tr(6096);
    const ut = wL.v.LookFrozen | wL.v.ClicksSuppressed;

    function Ht(rr, Lr) {
      var tr;
      null !== (tr = (0, Cr.g)()) && void 0 !== tr && tr.send(rr, Lr) || console.warn(`[bloxd-wasm-client] message ${rr} not sent: no live game or the core's command ring is full`)
    }(0, ar.m)(Fr.gb, (rr => {
      const Lr = (0, nr.f)(Fr.gb, rr);
      void 0 !== Lr && Sr.l.qN("setDiscordReportKey", Lr)
    }));
    const Et = {
      ignorePlayer(rr) {
        Ht(ir.d.IgnoreUser, (0, ir.B)({
          CN: rr
        }))
      },
      reportPlayer(rr) {
        let {
          playerId: Lr,
          chatMsgId: tr,
          contextChatMsgIds: pr,
          policy: sr,
          details: Kr
        } = rr;
        Ht(ir.d.UserReport, (0, ir.hb)({
          hR: Lr,
          mR: tr,
          policy: sr,
          mS: Kr,
          GR: pr
        }))
      },
      reportWorldCodeChat(rr) {
        let {
          chatMsgId: Lr,
          policy: tr,
          details: pr
        } = rr;
        Ht(ir.d.UserReport, (0, ir.hb)({
          hR: "",
          mR: Lr,
          policy: tr,
          mS: pr,
          GR: []
        }))
      },
      requestDiscordReportKey(rr) {
        Ht(ir.d.ReqDiscordReportKey, (0, ir.O)(rr))
      },
      reportLobbyOrGame(rr) {
        let {
          target: Lr,
          policy: tr,
          details: pr
        } = rr;
        "customGame" === Lr ? Ht(ir.d.CustomGameReport, (0, ir.v)({
          policy: tr,
          mS: pr
        })) : Ht(ir.d.LobbyReport, (0, ir.F)({
          policy: tr,
          mS: pr
        }))
      },
      updateMyCosmetic(rr) {
        Ht(ir.d.UpdateMyCosmetic, (0, ir.gb)(rr))
      },
      holdEmoteWheel(rr) {
        !rr || jL ? (0, ft.i)(ut, rr ? ut : 0) : Sr.l.qN("requestEmoteWheelHoldRelease")
      }
    };
    var Yt = tr(43635),
      Ft = tr(10657),
      it = tr(42199);
    const nt = [0, 0, 0],
      Dt = [0, 0, 0],
      Tt = [0, 0, 0],
      Jt = {
        blockAtViewPoint(rr) {
          let {
            x: Lr,
            y: tr
          } = rr;
          const pr = (0, Cr.g)();
          if (null === pr || void 0 === pr || !pr.renderFrame.hasView) return null;
          const {
            renderFrame: sr,
            clientApi: Kr,
            api: br
          } = pr;
          let kr = 0;
          return (0, it.d)(((rr, Lr, tr) => (kr = Kr.getBlockId(rr, Lr, tr), 0 !== kr)), sr.cameraPosition, (0, it.e)((rr => xr.r.viewProj(br.apiView, 0, rr)), Lr, tr, nt), it.c, Dt, Tt) ? {
            pos: [Dt[0], Dt[1], Dt[2]],
            normal: [Tt[0], Tt[1], Tt[2]],
            name: (0, Ft.f)(kr)
          } : null
        }
      },
      Wt = {
        setBlockHighlight(rr) {
          var Lr;
          null === (Lr = (0, Cr.g)()) || void 0 === Lr || Lr.setBlockHighlight(rr)
        }
      };
    var Pt = tr(2252),
      ot = tr(38659),
      Ot = tr(43523),
      At = tr(43640),
      dt = tr(2291),
      It = tr(258);
    const Xt = {
        icon: ".EntireInventoryWrapper .InvenBodyRight .InvenItem .DrawnBlockIcon",
        fallbackRem: 3.4,
        asked: new Set
      },
      Mt = {
        icon: ".EntireInventoryWrapper .LazyLoadedItemWrapper .InvenItem .DrawnBlockIcon",
        fallbackRem: .9 * Xt.fallbackRem,
        asked: new Set
      },
      ht = 2e3,
      mt = 4;
    let Gt = [],
      Qt = !1,
      Vt = !1,
      zt = !1;
    const Ut = new Set,
      rp = [];
    let Lp = 0,
      tp = null;

    function pp() {
      return Qt && (0, ot.i)()
    }

    function sp() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pr.gameBridge.latest("inventory");
      if (zt && !Vt) {
        for (const tr of rr.player) {
          var Lr;
          if (null !== tr) Kp(null !== (Lr = tr.icon) && void 0 !== Lr ? Lr : tr.name, Xt)
        }
        for (const rr of [...xr.K, ...Gt]) Kp(rr, Mt);
        bp()
      }
    }

    function Kp(rr, Lr) {
      Lr.asked.has(rr) || Ut.has(rr) || ("model" === pr.gameBridge.lookup("itemIcon", rr).kind ? (Lr.asked.add(rr), rp.push({
        name: rr,
        slot: Lr
      })) : Ut.add(rr))
    }

    function Cp(rr) {
      Gt = rr, sp()
    }

    function bp() {
      !zt || Vt || null !== tp || 0 === rp.length || Lp >= mt || (tp = (0, It.b)((() => {
        tp = null;
        const rr = rp.shift();
        void 0 !== rr && zt && (Lp++, async function(rr, Lr) {
          var tr, sr;
          if (await (0, ot.n)(), !zt) return void Lr.asked.delete(rr);
          if (!(0, ot.i)()) return void(Vt = !0);
          const Kr = window.devicePixelRatio,
            Cr = null !== (tr = null === (sr = document.querySelector(Lr.icon)) || void 0 === sr ? void 0 : sr.getBoundingClientRect().width) && void 0 !== tr ? tr : 0,
            br = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
            kr = Math.round((Cr > 0 ? Cr : Lr.fallbackRem * br) * Kr);
          try {
            await pr.gameBridge.query("blockIcon", {
              name: rr,
              size: kr,
              lineWidth: (0, dt.b)(Kr)
            }) || Lr.asked.delete(rr)
          } catch {
            Lr.asked.delete(rr)
          }
        }(rr.name, rr.slot).finally((() => {
          Lp--, bp()
        })), bp())
      }), {
        timeoutMs: ht
      }))
    }
    var kp = tr(5618),
      Sp = tr(5592),
      Rp = tr(43643),
      Np = tr(4846),
      yp = tr(4853);
    let qp = null,
      Bp = null;

    function ap(rr) {
      const Lr = rr.startsWith(yp.l),
        [tr, pr = tr, sr = tr] = (Lr ? rr.slice(yp.l.length) : rr).split(yp.i);
      return {
        top: tr,
        left: pr,
        right: sr,
        half: Lr
      }
    }

    function ep(rr) {
      const Lr = null === qp ? void 0 : (0, Np.c)(rr),
        tr = void 0 === Lr ? 0 : qp.codes[Lr];
      return 0 === tr ? void 0 : qp.pool[tr - 1]
    }
    var Zp = tr(4839),
      vp = tr(5585),
      wp = tr(5612),
      xp = tr(38235),
      jp = tr(38242);
    const gp = "item:";
    let cp = null,
      lp = null,
      fp = null,
      Hp = null,
      Ep = !1,
      Yp = !1;

    function Fp() {
      return Yp || (Yp = !0, (0, wp.l)().then((rr => {
        rr && (0, Pt.e)()
      }))), fp ??= Promise.all([(0, Zp.f)(), (Bp ??= tr.e(1).then((() => tr(65481))).then((rr => {
        let {
          BLOCK_FACE_RUNS: Lr,
          BLOCK_FACES: tr,
          MAX_FACE_ITEM_ID: pr
        } = rr;
        qp = {
          codes: (0, yp.y)(Lr, pr + 1),
          pool: tr.split(yp.q).map(ap)
        }
      }), (rr => {
        throw Bp = null, rr
      })), Bp), (0, jp.e)(), tr.e(236).then((() => tr(35955)))]).then((rr => {
        let [, , Lr, tr] = rr;
        Lr.followBundledTextures(), cp = Lr, lp = tr, (0, Pt.e)()
      }), (rr => {
        fp = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", rr)
      })), fp
    }

    function ip(rr) {
      var Lr, tr;
      return null !== (Lr = null === (tr = (0, xp.h)()) || void 0 === tr ? void 0 : tr.textureUrl(rr)) && void 0 !== Lr ? Lr : cp.itemSpriteUrl(rr)
    }

    function np(rr) {
      var Lr, tr;
      return null !== (Lr = null === (tr = (0, xp.h)()) || void 0 === tr ? void 0 : tr.textureUrl(rr)) && void 0 !== Lr ? Lr : cp.blockTextureUrl(rr)
    }

    function Dp(rr) {
      var Lr;
      return null !== (Lr = (0, Zp.e)(rr)) && void 0 !== Lr ? Lr : rr
    }

    function Tp(rr, Lr) {
      var tr, pr, sr;
      return null !== (tr = null !== (pr = null !== (sr = np(rr)) && void 0 !== sr ? sr : null === Lr || void 0 === Lr ? void 0 : Lr.rotated[rr]) && void 0 !== pr ? pr : null === Lr || void 0 === Lr ? void 0 : Lr.animated[rr]) && void 0 !== tr ? tr : cp.notFoundUrl()
    }

    function Jp(rr) {
      return void 0 !== (0, Np.c)(rr) ? rr : /^[1-9][0-9]*$/.test(rr) ? (0, Np.d)(Number(rr)) : void 0
    }

    function Wp(rr) {
      var Lr;
      if (rr.startsWith(gp)) {
        var tr;
        const Lr = (0, Zp.e)(rr.slice(5));
        return null !== (tr = void 0 === Lr ? null : ip(Lr)) && void 0 !== tr ? tr : cp.notFoundUrl()
      }
      return null !== (Lr = cp.particleUrl(rr)) && void 0 !== Lr ? Lr : cp.notFoundUrl()
    }

    function Pp(rr, Lr) {
      return "StairsBlock" === rr ? rr : Lr ? "SlabBlock" : "CubeBlock"
    }
    const op = {
        async blockIcon(rr) {
          var Lr;
          let {
            name: pr,
            size: sr,
            lineWidth: Kr
          } = rr;
          await Fp();
          const Cr = null !== (Lr = Jp(pr)) && void 0 !== Lr ? Lr : pr,
            br = (0, wp.f)(Cr, sr, Kr);
          if (null !== br) return br;
          const kr = ep(Cr),
            Sr = (0, Np.c)(Cr),
            Rr = void 0 === Sr || null === lp ? void 0 : lp.itemTypeNameOf(Sr);
          if (null === cp || void 0 === kr) return "";
          const Nr = [kr.top, kr.left, kr.right].some((rr => null === np(rr))),
            yr = Nr ? await (Hp ??= tr.e(250).then((() => tr(36146))).then((rr => (Ep && (Ep = !1, (0, Pt.e)()), {
              rotated: rr.rotatedBlockTextures,
              animated: rr.animatedBlockTextures
            })), (rr => (Hp = null, Ep = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so some block icons stay blank", rr), null))), Hp) : null;
          if (Nr && null === yr) return "";
          const qr = {
              top: Tp(kr.top, yr),
              left: Tp(kr.left, yr),
              right: Tp(kr.right, yr),
              itemType: Pp(Rr, kr.half)
            },
            Br = (0, xp.e)(),
            ar = 0 === Br ? Cr : `${Cr}#${Br}`;
          return (await (0, vp.b)()).drawBlockIconUrl(ar, sr, Kr, (() => qr))
        }
      },
      Op = {
        itemIcon: function(rr) {
          var Lr, tr, sr, Kr;
          if (null === cp) return Fp(), pr.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(rr);
          if ((0, Sp.d)(rr)) return {
            kind: "icon",
            url: null !== (tr = null !== (sr = null === (Kr = (0, xp.h)()) || void 0 === Kr ? void 0 : Kr.textureUrl(rr)) && void 0 !== sr ? sr : cp.ingameIconUrl(rr)) && void 0 !== tr ? tr : cp.notFoundUrl()
          };
          if (rr.startsWith(Sp.b)) return {
            kind: "icon",
            url: Wp(rr.slice(Sp.b.length))
          };
          if (0 === (0, Np.e)()) return (0, Rp.e)(), pr.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(rr);
          const Cr = null !== (Lr = Jp(rr)) && void 0 !== Lr ? Lr : rr,
            br = (0, Np.c)(Cr),
            kr = void 0 === br ? void 0 : lp.itemTypeNameOf(br);
          if (void 0 !== ep(Cr)) return {
            kind: "drawnBlock"
          };
          const Sr = function(rr) {
            var Lr;
            return null !== (Lr = ip(Dp(rr))) && void 0 !== Lr ? Lr : cp.notFoundUrl()
          }(Cr);
          if ((0, wp.k)(Cr) && ! function(rr) {
              const Lr = (0, xp.h)();
              return null !== Lr && (null !== Lr.textureUrl(Dp(rr)) || (0, wp.d)(rr).some((rr => null !== Lr.modelUrl(rr))))
            }(Cr)) return {
            kind: "model",
            url: Sr,
            drawn: (0, wp.g)(Cr)
          };
          if ("Gun" === kr) return {
            kind: "gun",
            url: Sr
          };
          if (void 0 !== br && "GrayscaleArmour" === lp.itemTypeOf(br) || Object.hasOwn(kp.e, Cr)) {
            var Rr;
            const Lr = null !== (Rr = (0, kp.g)(rr)) && void 0 !== Rr ? Rr : (0, kp.g)(Cr);
            if (Lr) return {
              kind: "item",
              url: Sr,
              tint: Lr
            }
          }
          return {
            kind: "item",
            url: Sr
          }
        },
        hasIcon: function(rr) {
          return void 0 !== Jp(rr) || (0, Sp.d)(rr) || rr.startsWith(Sp.b)
        },
        isItemName: function(rr) {
          return void 0 !== Jp(rr)
        }
      };

    function Ap() {
      (0, pr.installPageSources)({
        commands: {
          ...pr.DEFAULT_CLIENT_PAGE_SOURCES.commands,
          setChunkAddDistance: Ot.l,
          prewarmCreativeIcons: Cp
        },
        queries: op,
        lookups: {
          ...pr.DEFAULT_CLIENT_PAGE_SOURCES.lookups,
          ...Op,
          iH: Ot.g,
          drawCallStats: At.i,
          iconsDrawAhead: pp
        }
      }), (0, Pt.e)(), Fp(), (0, FL.isWebKit)() || (0, ot.n)(), Qt || (Qt = !0, Sr.l.subscribe("gameJoined", (() => {
        var rr;
        zt = !1, null === (rr = tp) || void 0 === rr || rr(), tp = null;
        for (const {
            name: Lr,
            slot: tr
          }
          of rp.splice(0)) tr.asked.delete(Lr)
      })), Sr.l.subscribe("gamePlayable", (() => {
        zt = !0, sp()
      })), pr.gameBridge.subscribe("inventory", sp), pr.gameBridge.subscribe("itemIconsVersion", (() => {
        Ut.clear(), sp()
      })))
    }
    var dp = tr(663),
      Ip = tr(42205);

    function Xp(rr) {
      if (null === rr || void 0 === rr || !rr.isCoreRunning) return null;
      const {
        api: Lr,
        chunks: tr,
        items: pr,
        tables: sr
      } = rr;
      return {
        playerFeet() {
          const rr = Lr.ZH(Lr.localId);
          return null !== rr && void 0 !== rr && rr.every(Number.isFinite) ? rr : null
        },
        chunkBlocks: rr => tr.isLoaded(rr[0], rr[1], rr[2]) ? (rr, Lr, pr) => tr.Jb(rr, Lr, pr) : null,
        blockName: rr => sr.nameOfId(rr),
        inventory: () => ({
          slots: pr.playerItems().map((rr => rr ? {
            name: rr.name,
            amount: rr.amount
          } : null)),
          heldSlot: pr.selectedSlot
        }),
        nearby() {
          const tr = [];
          for (let sr = 0; sr < Lr.idStr.length; sr++) {
            var pr;
            const Kr = Lr.idStr[sr],
              Cr = Lr.serverIds[sr],
              br = Lr.kinds[sr];
            if (null === Kr || Lr.isLocal(Cr) || br >>> xr.c !== xr.q.Lifeform) continue;
            const kr = Lr.ZH(Cr),
              Sr = dp.n[br & xr.g];
            kr && void 0 !== Sr && tr.push({
              kind: "Player" === Sr ? "player" : Sr,
              name: null !== (pr = rr.clientApi.getEntityName(Kr)) && void 0 !== pr ? pr : null,
              position: kr
            })
          }
          return tr
        },
        droppedItems() {
          let rr = 0;
          for (let tr = 0; tr < Lr.idStr.length; tr++) null !== Lr.idStr[tr] && Lr.kinds[tr] >>> xr.c === xr.q.Item && rr++;
          return rr
        }
      }
    }
    const Mp = {
        worldCodeAiChunk: rr => Promise.resolve((0, Ip.d)(Xp((0, Cr.g)()), rr)),
        worldCodeAiGameState: () => Promise.resolve((0, Ip.e)(Xp((0, Cr.g)())))
      },
      hp = function(rr) {
        const Lr = Nt(),
          pr = Nt(),
          sr = new Set,
          Kr = new Set,
          Cr = () => {
            var Lr, tr;
            return null !== (Lr = null === (tr = rr.runtime()) || void 0 === tr ? void 0 : tr.currentViewer) && void 0 !== Lr ? Lr : null
          };
        let br = null,
          kr = null;
        const Rr = (rr, Lr) => ({
            current: rr,
            watch(tr) {
              let pr = rr();
              return Lr.add((() => {
                const Lr = rr();
                Lr !== pr && (pr = Lr, tr(Lr))
              }))
            }
          }),
          yr = rr => ({
            watch: Lr => (rr.add(Lr), () => {
              rr.delete(Lr)
            })
          }),
          qr = rr => {
            const Lr = Cr(),
              tr = null === Lr || void 0 === Lr ? void 0 : Lr.view;
            Lr && tr && Lr.seek(Math.max(0, Math.min(tr.totalTicks - 1, tr.ON + rr * Nr.Jd)))
          },
          Br = {
            replay: Rr((() => {
              var rr;
              const Lr = Cr(),
                tr = null !== (rr = null === Lr || void 0 === Lr ? void 0 : Lr.view) && void 0 !== rr ? rr : null;
              return null === Lr || null === tr || tr.state === Nr.wd.None ? (br = null, null) : (br = (0, Vr.p)(br, {
                id: Lr.id,
                ON: tr.ON,
                totalTicks: tr.totalTicks,
                LZ: Nr.Jd,
                playing: tr.state === Nr.wd.Playing,
                speed: tr.speed,
                cameraMode: tr.cameraMode,
                freecam: "freecam" === tr.cameraMode
              }), br)
            }), Lr),
            replayEdits: Rr((() => {
              var rr;
              const Lr = Cr(),
                tr = null !== (rr = null === Lr || void 0 === Lr ? void 0 : Lr.view) && void 0 !== rr ? rr : null;
              return null === Lr || null === tr || tr.state === Nr.wd.None ? (kr = null, null) : (kr = (0, Vr.p)(kr, {
                cameraKeyframes: [...Lr.keyframes],
                playbackMark: tr.mark,
                fileName: Lr.fileName,
                unsavedChanges: Lr.unsavedChanges,
                suggestSaveAs: Lr.suggestSaveAs
              }), kr)
            }), Lr),
            replayRecorder: Rr((() => {
              var Lr, tr;
              return null !== (Lr = null === (tr = rr.runtime()) || void 0 === tr ? void 0 : tr.recorder.current) && void 0 !== Lr ? Lr : kt.e.states.replayRecorder.current()
            }), pr),
            replayVideoExporting: {
              current: Kt.d,
              watch: rr => (0, Sr.o)("replayViewer|videoExportChanged", (() => {
                rr((0, Kt.d)())
              }))
            }
          },
          ar = {
            replayUiActionRequested: yr(Kr),
            replayViewerRequested: yr(sr)
          },
          er = rr => {
            for (const Lr of sr) Lr(rr)
          },
          Zr = () => {
            var pr;
            !0 === (null === (pr = Cr()) || void 0 === pr ? void 0 : pr.isOpen) && Promise.all([tr.e(119), tr.e(83)]).then((() => tr(65471))).then((tr => {
              let {
                startWasmReplayVideoExport: pr
              } = tr;
              return pr({
                viewer: Cr,
                canvas: () => {
                  var Lr, tr;
                  return null !== (Lr = null === (tr = rr.canvas) || void 0 === tr ? void 0 : tr.call(rr)) && void 0 !== Lr ? Lr : null
                },
                watchViewer: Lr.add,
                requestViewer: er
              })
            }), (rr => {
              console.error("Couldn't load the video export", rr), bt.NotificationProvider.showAlertPopup({
                title: "Video export failed",
                subtitle: "Check your connection, then try again."
              })
            })).catch((rr => {
              console.error("The video export failed", rr)
            }))
          },
          vr = {
            replayAction(rr) {
              if ((0, Kt.d)()) return;
              const Lr = Cr();
              switch (rr) {
                case "replaySkipBack":
                  qr(-1);
                  break;
                case "replaySkipForward":
                  qr(1);
                  break;
                case "replaySpeedUp":
                case "replaySpeedDown":
                  null !== Lr && void 0 !== Lr && Lr.view && Lr.setSpeed((0, st.f)(Lr.view.speed, "replaySpeedUp" === rr ? "up" : "down"));
                  break;
                case "replayRecordKeyframe":
                  null === Lr || void 0 === Lr || Lr.addKeyframe()
              }
            },
            setReplayPlaying(rr) {
              var Lr, tr;
              (0, Kt.d)() || (rr ? null === (Lr = Cr()) || void 0 === Lr || Lr.play() : null === (tr = Cr()) || void 0 === tr || tr.pause())
            },
            seekReplay(rr) {
              var Lr;
              let {
                ON: tr,
                ignorePlaybackMark: pr
              } = rr;
              null === (Lr = Cr()) || void 0 === Lr || Lr.seek(tr, null !== pr && void 0 !== pr && pr)
            },
            setReplayCameraMode(rr) {
              var Lr;
              null === (Lr = Cr()) || void 0 === Lr || Lr.setCameraMode(rr)
            },
            syncReplayCameraMode() {},
            setReplayCameraKeyframe(rr) {
              var Lr;
              null === (Lr = Cr()) || void 0 === Lr || Lr.setKeyframe(rr)
            },
            moveReplayCameraKeyframe(rr) {
              var Lr;
              let {
                from: tr,
                to: pr
              } = rr;
              null === (Lr = Cr()) || void 0 === Lr || Lr.moveKeyframe(tr, pr)
            },
            deleteReplayCameraKeyframes(rr) {
              var Lr;
              let {
                start: tr,
                end: pr
              } = rr;
              null === (Lr = Cr()) || void 0 === Lr || Lr.deleteKeyframes(tr, pr)
            },
            setReplayPlaybackMark(rr) {
              var Lr;
              null === (Lr = Cr()) || void 0 === Lr || Lr.setMark(rr)
            },
            cropReplay(rr) {
              var Lr, tr;
              let {
                start: pr,
                end: sr
              } = rr;
              return !(0, Kt.d)() && (null !== (Lr = null === (tr = Cr()) || void 0 === tr ? void 0 : tr.crop(pr, sr)) && void 0 !== Lr && Lr)
            },
            holdReplayForShaderPackFailure(rr) {
              const Lr = Cr();
              Lr && (Lr.holdForShaderPackFailure(), function(rr) {
                Promise.resolve().then((() => tr(4158))).then((Lr => {
                  let {
                    shaderPackPage: tr
                  } = Lr;
                  tr.block(rr)
                })).catch((rr => {
                  console.warn("[bloxd-wasm-client] the shader pack could not be blocked", rr)
                }))
              }(rr))
            },
            exportReplayVideo() {
              Zr()
            },
            toggleRecording() {
              var Lr;
              null === (Lr = rr.runtime()) || void 0 === Lr || Lr.recorder.toggleRecording()
            },
            saveClip() {
              var Lr;
              null === (Lr = rr.runtime()) || void 0 === Lr || Lr.recorder.saveClip()
            },
            setRecorderPrefs(Lr) {
              var tr;
              let {
                clipping: pr,
                clipSeconds: sr
              } = Lr;
              null === (tr = rr.runtime()) || void 0 === tr || tr.recorder.setPrefs(pr, sr)
            },
            setReplayViewerOpen(Lr) {
              var tr;
              (0, eL.d)(Lr) && (null === (tr = rr.runtime()) || void 0 === tr || tr.recorder.viewerShown(Lr))
            },
            recordFlyingMiddleText(Lr) {
              var tr;
              let {
                content: pr,
                Gr: sr,
                angle: Kr,
                Qr: Cr
              } = Lr;
              null === (tr = rr.runtime()) || void 0 === tr || tr.recorder.recordFlyingText(JSON.stringify(pr), sr, Kr, Cr)
            },
            dragReplayCamera(Lr) {
              var tr;
              let {
                dx: pr,
                dy: sr
              } = Lr;
              null === (tr = rr.freecam()) || void 0 === tr || tr.drag(pr, sr)
            },
            moveReplayFreecam(Lr) {
              var tr;
              null === (tr = rr.freecam()) || void 0 === tr || tr.move(Lr)
            },
            holdReplayFreecamVertical(Lr) {
              var tr;
              let {
                action: pr,
                QS: sr
              } = Lr;
              null === (tr = rr.freecam()) || void 0 === tr || tr.holdVertical(pr, sr)
            }
          },
          wr = rr => {
            var Lr;
            const tr = Cr(),
              pr = null !== (Lr = null === tr || void 0 === tr ? void 0 : tr.view) && void 0 !== Lr ? Lr : null;
            St.has(rr) ? (rr => {
              for (const Lr of Kr) Lr(rr)
            })(rr) : Rt.has(rr) ? vr.replayAction(rr) : "replayPlayPause" === rr ? tr && pr && pr.state !== Nr.wd.None && vr.setReplayPlaying(pr.state !== Nr.wd.Playing) : "replayChangeCameraMode" === rr ? null === tr || void 0 === tr || tr.cycleCameraMode() : "replayExit" === rr ? !0 === (null === tr || void 0 === tr ? void 0 : tr.inPlayback) && (0, DL.j)((0, Ct.c)()) : "replayExportVideo" === rr && Zr()
          };
        let xr = !1;
        return {
          states: Br,
          events: ar,
          commands: vr,
          lookups: {
            replayCamera() {
              var Lr, tr, pr;
              return !0 !== (null === (Lr = Cr()) || void 0 === Lr ? void 0 : Lr.isOpen) ? null : null !== (tr = null === (pr = rr.cameraView) || void 0 === pr ? void 0 : pr.call(rr)) && void 0 !== tr ? tr : null
            },
            leaveGameReloadsPage() {
              var rr;
              return !0 === (null === (rr = Cr()) || void 0 === rr ? void 0 : rr.inPlayback)
            }
          },
          feed: {
            viewerChanged: () => {
              var rr;
              const tr = !0 === (null === (rr = Cr()) || void 0 === rr ? void 0 : rr.inPlayback);
              tr !== xr && (xr = tr, Sr.l.qN("connectedGameChanged")), Lr.fire()
            },
            recorderChanged: pr.fire,
            keyDown: rr => {
              var Lr;
              switch (rr) {
                case "recordGame":
                  return void vr.toggleRecording();
                case "recordClip":
                  return void((0, eL.c)() || vr.saveClip())
              }(0, Kt.d)() || ("replayViewerOpen" !== rr ? rr.startsWith("replay") && ((0, eL.c)() || !0 === (null === (Lr = Cr()) || void 0 === Lr ? void 0 : Lr.inPlayback)) && wr(rr) : er("toggle"))
            }
          }
        }
      }({
        runtime: sr.h,
        cameraView: () => {
          var rr;
          const Lr = null === (rr = (0, Cr.g)()) || void 0 === rr ? void 0 : rr.renderFrame;
          if (!Lr) return null;
          const [tr, pr, sr] = Lr.cameraPosition, [Kr, br, kr] = Lr.cameraDirection;
          return {
            position: [tr, pr, sr],
            direction: [Kr, br, kr]
          }
        },
        canvas: () => {
          var rr, Lr, tr;
          return null !== (rr = null === (Lr = (tr = (0, Kr.H)()).canvas) || void 0 === Lr ? void 0 : Lr.call(tr)) && void 0 !== rr ? rr : null
        },
        freecam: sr.f
      }),
      mp = {
        states: {
          ...SL,
          ...qL.o,
          ...hp.states,
          ...Bt,
          ...Ar
        },
        events: {
          ...RL,
          ...er,
          ...qL.h,
          ...ur.b,
          ...Yt.g,
          ...hp.events,
          ...et,
          ...fr.j
        },
        commands: {
          ...lr,
          ...NL,
          ...Zr,
          ...qL.e,
          ...VL,
          ...Et,
          ...fr.h,
          ...WL,
          ...hp.commands,
          ...ct,
          ...dr,
          ...Wt,
          ...BL
        },
        queries: {
          ...qL.l,
          ...Mp
        },
        lookups: {
          ...yL,
          ...Tr,
          ...Yt.j,
          ...hp.lookups,
          ...cr,
          ...pt,
          ...Jt,
          ...Ir
        }
      };

    function Gp() {
      (0, br.d)(ar.p), (0, sr.i)(hp.feed), (0, ur.f)(), zL || (zL = !0, (0, ar.m)(Fr.m, (rr => {
        const Lr = (0, nr.f)(Fr.m, rr);
        "string" === typeof Lr && Promise.resolve().then((() => tr(5225))).then((rr => {
          let {
            onCosmeticPackGranted: tr
          } = rr;
          tr(Lr)
        }))
      })), (0, ar.m)(Fr.ab, (rr => {
        const Lr = (0, nr.f)(Fr.ab, rr);
        "number" === typeof Lr && Sr.l.qN("serverUpdating", Date.now() + Lr, !0)
      })), (0, ar.m)(Fr.C, (rr => {
        const Lr = (0, nr.f)(Fr.C, rr);
        if ((0, nr.d)(Lr)) {
          const {
            Lt: rr,
            tt: tr
          } = Lr;
          (0, GL.e)({
            Lt: "string" === typeof rr ? rr : null,
            tt: "string" === typeof tr ? tr : null
          })
        }
      })), (0, ar.m)(Rr.ic.NewUiRequest, (rr => {
        const Lr = (0, nr.i)(rr);
        (0, nr.d)(Lr) && "number" === typeof Lr.id && (0, nr.d)(Lr.clientParameters) && (0, QL.d)(Lr.id, Lr.clientParameters)
      })), (0, ar.m)(Fr.V, (rr => {
        const Lr = (0, nr.f)(Fr.V, rr);
        "number" === typeof Lr && (0, QL.e)(Lr)
      })), (0, ar.l)(QL.b), (0, ar.m)(Rr.ic.UiRequestPopup, (rr => {
        const Lr = (0, nr.i)(rr);
        if ((0, nr.d)(Lr) && "number" === typeof Lr.id && ("string" === typeof Lr.text || (0, nr.d)(Lr.text) && "string" === typeof Lr.text.translationKey)) {
          const rr = Lr.id;
          (0, QL.f)(rr, Lr.text, !0 === Lr.destructive, (Lr => {
            VL.answerUiRequest({
              id: rr,
              xR: Lr
            })
          }))
        }
      })), (0, ar.m)(Rr.ic.TopRightHelper, (rr => {
        const Lr = (0, nr.i)(rr);
        void 0 !== Lr && Sr.l.qN("TopRightHelper", Lr, !0)
      })), (0, ar.m)(Rr.ic.TaskProgress, (rr => {
        const Lr = (0, nr.i)(rr);
        (0, nr.d)(Lr) && "string" === typeof Lr.taskId && "number" === typeof Lr.progress && (0, mL.c)({
          taskId: Lr.taskId,
          progress: Lr.progress
        })
      }))), lt || (lt = !0, (0, ar.m)(Fr.s, (rr => {
        const Lr = (0, nr.f)(Fr.s, rr);
        (0, nr.d)(Lr) && Sr.l.qN("showShopFromServer", {
          toggle: Lr.Tr,
          Jr: Lr.Jr
        }, !0)
      })), (0, ar.m)(Rr.ic.OverShopInfo, (rr => {
        const Lr = (0, nr.i)(rr);
        (0, nr.d)(Lr) && Sr.l.qN("overShopInfo", Lr.info, !0)
      })), (0, ar.m)(Rr.ic.ShowShopTutorial, (() => {
        Sr.l.qN("showShopTutorial", null, !0)
      }))), jt || (jt = !0, (0, ar.h)((() => {
        var rr;
        (0, Zt.resetLeaveEvents)(), null === (rr = gt) || void 0 === rr || rr(), gt = (0, ar.e)() ? (0, wt.onVisitSessionGameServerConnected)(ar.e) : null, (0, ar.e)() || Sr.l.Kw()
      })), (0, ar.m)(Rr.ic.SetCookie, (rr => {
        const Lr = (0, nr.i)(rr),
          tr = (0, DL.b)().gameNameWithVariation;
        (0, nr.d)(Lr) && "string" === typeof Lr.key && null !== tr && (0, vt.setCookie)(tr, Lr.key, Lr.value)
      })), (0, ar.m)(Rr.ic.LeaveValues, (rr => {
        const Lr = (0, nr.i)(rr);
        if ((0, nr.d)(Lr) && "string" === typeof Lr.leaveEventType) {
          const {
            leaveEventType: rr,
            category: tr,
            subCategory: pr,
            value: sr
          } = Lr;
          (0, Zt.updateLeaveValue)({
            leaveEventType: rr,
            category: tr,
            subCategory: pr,
            value: sr
          })
        }
      })), (0, ar.m)(Rr.ic.CustomAnalyticsEvent, (rr => {
        const Lr = (0, nr.i)(rr);
        if ((0, nr.d)(Lr) && "string" === typeof Lr.cat1) {
          const {
            cat1: rr,
            cat2: tr,
            cat3: pr,
            value: sr
          } = Lr;
          (0, Zt.logCustomAnalyticsEvent)({
            cat1: rr,
            cat2: tr,
            cat3: pr,
            value: sr
          })
        }
      })), (0, ar.m)(Rr.ic.ProgressionEvent, (rr => {
        const Lr = (0, nr.i)(rr);
        if ((0, nr.d)(Lr)) {
          const {
            type: rr,
            location1: tr,
            location2: pr,
            location3: sr,
            score: Kr
          } = Lr;
          (0, Zt.logProgressionEvent)({
            type: rr,
            location1: tr,
            location2: pr,
            location3: sr,
            score: Kr
          })
        }
      })), (0, ar.m)(Rr.ic.ResourceEvent, (rr => {
        const Lr = (0, nr.i)(rr);
        if ((0, nr.d)(Lr)) {
          const {
            type: rr,
            resourceType: tr,
            amount: pr,
            category: sr,
            itemName: Kr
          } = Lr;
          (0, Zt.logResourceEvent)({
            type: rr,
            resourceType: tr,
            amount: pr,
            category: sr,
            itemName: Kr
          })
        }
      })), (0, ar.m)(Rr.ic.LeaderboardResponse, (rr => {
        const Lr = (0, nr.i)(rr);
        if ((0, nr.d)(Lr)) {
          const {
            category: rr,
            timeframe: tr,
            data: pr
          } = Lr;
          Sr.l.qN("leaderboardResponse", {
            category: rr,
            timeframe: tr,
            data: pr
          })
        }
      })), (0, ar.m)(Fr.x, (rr => {
        const Lr = (0, nr.f)(Fr.x, rr);
        "string" === typeof Lr && (0, xt.d)(rr.conn, Lr)
      })), (0, ar.m)(Fr.A, (rr => {
        const Lr = (0, nr.f)(Fr.A, rr);
        "string" === typeof Lr && console.error(`[logErrorToConsole]: ${Lr}`)
      }))), Wr(), (0, Yt.d)(), JL || (JL = !0, (0, ar.m)(Fr.i, (rr => {
        const Lr = (0, nr.f)(Fr.i, rr);
        void 0 !== Lr && (0, TL.e)(Lr)
      }))), hL(), EL(), hr || (hr = !0, (0, Kr.w)(mr)), pr.gameBridge.attach(mp), Ap()
    }
  },
  38242: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr,
      e: () => br
    });
    var pr = tr(38248);
    let sr = null,
      Kr = null;

    function Cr() {
      return sr ??= tr.e(78).then((() => tr(43802))).catch((rr => {
        throw sr = null, rr
      })), sr
    }

    function br() {
      return Kr ??= Promise.all([Cr(), (0, pr.g)()]).then((rr => {
        let [Lr] = rr;
        return Lr
      }), (rr => {
        throw Kr = null, rr
      })), Kr
    }
  },
  38263: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr
    });
    const pr = {
      wait: function(rr) {
        return new Promise((Lr => {
          setTimeout(Lr, rr)
        }))
      },
      stallMs: 2e4
    };
    class sr {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pr;
        this.url = rr, this.options = Lr, this.timing = tr, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = rr
      }
      ready() {
        if (null === this.fetched) {
          const rr = new AbortController;
          this.fetchAbort = rr, this.fetched = this.fetchWithRetries(rr.signal).then((Lr => (this.fetchAbort === rr && (this.fetchAbort = null), Lr)))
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
      async fetchWithRetries(rr) {
        for (let Lr = 0;; Lr++) {
          const tr = new URL(this.url);
          if (Lr > 0 && tr.searchParams.set("cache-bust", `${Date.now()}-${Lr}`), await this.fetchWhole(tr, rr)) return this.scriptUrl = tr, !0;
          if (Lr >= 3 || rr.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Lr), rr.aborted) return !1
        }
      }
      async fetchWhole(rr, Lr) {
        const tr = new AbortController;
        let pr;
        const sr = () => {
            clearTimeout(pr), pr = setTimeout((() => {
              tr.abort()
            }), this.timing.stallMs)
          },
          Kr = () => {
            tr.abort()
          };
        Lr.addEventListener("abort", Kr, {
          once: !0
        }), sr();
        try {
          var Cr;
          const Lr = await fetch(rr, {
            signal: tr.signal
          });
          if (!Lr.ok) return !1;
          const pr = null === (Cr = Lr.body) || void 0 === Cr ? void 0 : Cr.getReader();
          if (!pr) return !1;
          for (;;) {
            const {
              done: rr
            } = await pr.read();
            if (rr) return !0;
            sr()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(pr), Lr.removeEventListener("abort", Kr)
        }
      }
    }
  },
  39251: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => pr
    });
    const pr = {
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
  41386: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr,
      g: () => sr
    });
    const pr = ["description", "label"];

    function sr(rr) {
      const Lr = rr.type;
      return {
        type: Lr,
        params: rr[Lr]
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);