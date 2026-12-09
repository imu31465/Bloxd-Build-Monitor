export const id = 2;
export const ids = [2];
export const modules = {
  40371: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      drawBlockIcon: () => ot,
      drawBlockIconUrl: () => It,
      getDrawnBlockIcon: () => qt,
      resetBlockIconDrawingForTests: () => ft
    });
    var Lt = ht(40374);
    const Rt = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      At = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      bt = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const Ut = 1e-6;

    function Gt(tt, pt, ht, Lt) {
      let {
        origin: Rt,
        across: At,
        down: bt,
        texture: Gt,
        rect: [et, kt, mt, Tt],
        shade: Ot
      } = Lt;
      const rt = At.x * bt.y - At.y * bt.x;
      if (Math.abs(rt) < 1e-9) return;
      const ft = [Rt.x, Rt.x + At.x, Rt.x + bt.x, Rt.x + At.x + bt.x],
        Kt = [Rt.y, Rt.y + At.y, Rt.y + bt.y, Rt.y + At.y + bt.y],
        it = Math.max(0, Math.floor(Math.min(...ft))),
        qt = Math.min(ht - 1, Math.ceil(Math.max(...ft))),
        ot = Math.max(0, Math.floor(Math.min(...Kt))),
        It = Math.min(ht - 1, Math.ceil(Math.max(...Kt)));
      for (let Qt = ot; Qt <= It; Qt++)
        for (let Lt = it; Lt <= qt; Lt++) {
          const ft = Lt + .5 - Rt.x,
            Kt = Qt + .5 - Rt.y,
            it = (ft * bt.y - Kt * bt.x) / rt,
            qt = (At.x * Kt - At.y * ft) / rt;
          if (it < -Ut || it > 1 + Ut || qt < -Ut || qt > 1 + Ut) continue;
          const ot = Qt * ht + Lt;
          pt[ot] = 1;
          const It = et + Math.min(Math.max(it, 0), 1) * (mt - et),
            Yt = kt + Math.min(Math.max(qt, 0), 1) * (Tt - kt),
            Bt = Math.min(Gt.width - 1, Math.floor(It * Gt.width)),
            Dt = 4 * (Math.min(Gt.height - 1, Math.floor(Yt * Gt.height)) * Gt.width + Bt),
            Mt = Gt.pixels[Dt + 3] / 255;
          if (0 === Mt) continue;
          const Ct = 4 * ot,
            jt = tt[Ct + 3] / 255 * (1 - Mt),
            lt = Mt + jt;
          for (let pt = 0; pt < 3; pt++) tt[Ct + pt] = (Gt.pixels[Dt + pt] * Ot * Mt + tt[Ct + pt] * jt) / lt;
          tt[Ct + 3] = 255 * lt
        }
    }
    var et = ht(40380),
      kt = ht(37243);
    const mt = new Map,
      Tt = new Map,
      Ot = new Map,
      rt = new Map;

    function ft() {
      mt.clear(), Tt.clear(), Ot.clear(), rt.clear()
    }

    function Kt(tt, pt, ht) {
      return `${pt}|${ht}|${tt}`
    }

    function it(tt, pt, ht) {
      let Lt = tt.get(pt);
      return void 0 === Lt && (Lt = ht().catch((ht => {
        throw tt.delete(pt), ht
      })), tt.set(pt, Lt)), Lt
    }

    function qt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Tt.get(Kt(tt, pt, ht))
    }

    function ot(tt, pt, ht, Lt) {
      const Rt = Kt(tt, pt, ht);
      return it(mt, Rt, (async () => {
        const At = await Qt(Lt(tt), pt, ht);
        return Tt.set(Rt, At), At
      }))
    }

    function It(tt, pt, ht, Lt) {
      return it(Ot, Kt(tt, pt, ht), (async () => {
        const Rt = Lt(tt),
          At = await (0, et.b)(Rt, pt, ht);
        if (null !== At) return At;
        const bt = await Qt(Rt, pt, ht);
        return (0, kt.v)("encodeMs", (() => bt.toDataURL()))
      }))
    }
    async function Qt(tt, pt, ht) {
      let {
        top: Ut,
        left: et,
        right: mt,
        itemType: Tt
      } = tt;
      const [Ot, rt, ft] = await Promise.all([Yt(Ut), Yt(et), Yt(mt)]);
      return (0, kt.o)(!1), (0, kt.v)("rasterMs", (() => {
        const tt = function(tt, pt, ht, Rt) {
            const At = (0, Lt.j)(ht, Rt),
              bt = At * Lt.d.across,
              Ut = At * Lt.d.down,
              et = At * Lt.d.up,
              kt = Math.max(...pt.boxes.map((tt => tt[4]))),
              mt = ht / 2,
              Tt = Ut + (ht - Ut - Ut - kt * et) / 2,
              Ot = (tt, pt, ht) => ({
                x: mt + (tt - ht) * bt,
                y: Tt - Ut + (tt + ht) * Ut + (kt - pt) * et
              }),
              rt = (tt, ht, Lt, Rt, At, bt) => ({
                origin: tt,
                across: {
                  x: ht.x - tt.x,
                  y: ht.y - tt.y
                },
                down: {
                  x: Lt.x - tt.x,
                  y: Lt.y - tt.y
                },
                texture: Rt,
                rect: pt.cropFaces ? At : [0, 0, 1, 1],
                shade: bt
              }),
              ft = new Uint8ClampedArray(ht * ht * 4),
              Kt = new Uint8Array(ht * ht),
              it = Lt.h;
            for (const [Lt, qt, ot, It, Qt, Yt] of pt.boxes) {
              const pt = rt(Ot(It, Qt, Yt), Ot(It, Qt, ot), Ot(It, qt, Yt), tt.right, [1 - Yt, 1 - Qt, 1 - ot, 1 - qt], it.right),
                Rt = rt(Ot(Lt, Qt, Yt), Ot(It, Qt, Yt), Ot(Lt, qt, Yt), tt.left, [Lt, 1 - Qt, It, 1 - qt], it.left),
                At = rt(Ot(Lt, Qt, ot), Ot(It, Qt, ot), Ot(Lt, Qt, Yt), tt.top, [Lt, ot, It, Yt], it.top);
              for (const tt of [pt, Rt, At]) Gt(ft, Kt, ht, tt)
            }
            return (0, Lt.n)(ft, ht, Rt, (tt => 1 === Kt[tt])), ft
          }({
            top: Ot,
            left: rt,
            right: ft
          }, function(tt) {
            return "SlabBlock" === tt ? At : "StairsBlock" === tt ? bt : Rt
          }(Tt), pt, ht),
          Ut = document.createElement("canvas");
        Ut.width = pt, Ut.height = pt;
        const et = Ut.getContext("2d", {
          willReadFrequently: !0
        });
        if (!et) throw new Error("Failed to get 2D context");
        return et.putImageData(new ImageData(tt, pt, pt), 0, 0), Ut
      }))
    }

    function Yt(tt) {
      return it(rt, tt, (async () => {
        const pt = await (0, et.f)(tt);
        return (0, kt.v)("textureMs", (() => {
          const tt = document.createElement("canvas");
          tt.width = pt.width, tt.height = pt.height;
          const ht = tt.getContext("2d", {
            willReadFrequently: !0
          });
          if (!ht) throw new Error("Failed to get 2D context");
          return ht.drawImage(pt, 0, 0), {
            width: pt.width,
            height: pt.height,
            pixels: ht.getImageData(0, 0, pt.width, pt.height).data
          }
        }))
      }))
    }
  },
  37243: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => rt,
      g: () => Ot,
      h: () => kt,
      k: () => mt,
      o: () => Gt,
      s: () => et,
      v: () => Ut
    });
    var Lt = ht(2792),
      Rt = ht(26);
    const At = {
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

    function bt() {
      return (0, Lt.m)("frame")
    }

    function Ut(tt, pt) {
      if (!bt()) return pt();
      const ht = performance.now();
      try {
        return pt()
      } finally {
        const pt = performance.now() - ht;
        At[tt] += pt, At.maxMs = Math.max(At.maxMs, pt)
      }
    }

    function Gt(tt) {
      bt() && (tt ? At.modelPageDraws++ : At.pageDraws++)
    }

    function et() {
      bt() && At.workerDraws++
    }

    function kt() {
      bt() && At.workerAskedMs < 0 && (At.workerAskedMs = performance.now())
    }

    function mt() {
      bt() && At.workerStartedMs < 0 && (At.workerStartedMs = performance.now())
    }
    let Tt = null;

    function Ot() {
      return Tt
    }

    function rt() {
      return {
        ...At
      }
    }
    Rt.m.subscribe("gameJoined", (() => {
      bt() && (At.maxMs = 0, Tt = {
        atJoin: rt(),
        joinedMs: performance.now()
      })
    }))
  },
  40380: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => lt,
      d: () => Xt,
      e: () => Yt,
      f: () => It,
      i: () => Bt
    });
    var Lt = ht(914),
      Rt = ht(97);
    const At = new(ht(39773).d)(new URL(ht.p + ht.u(3), ht.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var bt = ht(1166),
      Ut = ht(2703),
      Gt = ht(37243);
    const et = 1e4,
      kt = 3e4;
    let mt = null,
      Tt = null,
      Ot = null,
      rt = !1,
      ft = 0;
    const Kt = new Map;
    let it = null;
    const qt = new Map,
      ot = new Map;

    function It(tt) {
      const pt = new Promise(((pt, ht) => {
        const Lt = new Image;
        Lt.crossOrigin = "anonymous", Lt.fetchPriority = "high", Lt.onload = () => {
          pt(Lt)
        }, Lt.onerror = () => {
          ht(new Error(`A block icon's texture did not load: ${tt.slice(0,100)}`))
        }, Lt.src = tt
      }));
      return (0, Ut.i)(pt)
    }

    function Qt(tt) {
      var pt, ht;
      rt || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${tt}`), rt = !0, null === (pt = mt) || void 0 === pt || pt.terminate(), mt = null, Tt = null, qt.clear(), ot.clear();
      for (const Lt of Kt.values()) Lt(null);
      Kt.clear(), null === (ht = it) || void 0 === ht || ht()
    }

    function Yt() {
      return null !== Tt
    }

    function Bt() {
      return (0, Gt.h)(), Ot ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === Lt.c.ios_icon_worker_v1 && (0, Rt.isWebKit)()) return;
        try {
          mt = await async function() {
            return await At.ready(), At.start()
          }()
        } catch (Ut) {
          return void Qt(`did not start (${String(Ut)})`)
        }
        let tt = () => {};
        const pt = new Promise((pt => {
          tt = pt
        }));
        mt.onmessage = pt => {
          let {
            data: ht
          } = pt;
          if ("started" === ht.type) Tt = mt, (0, Gt.k)(), tt();
          else if ("failed" === ht.type) Qt(`failed a draw (${ht.message})`);
          else {
            var Lt;
            const tt = Kt.get(ht.id);
            tt && ((0, Gt.s)(), tt(ht.url), Kt.delete(ht.id)), null === (Lt = it) || void 0 === Lt || Lt()
          }
        }, mt.onerror = pt => {
          pt.preventDefault(), Qt(`stopped (${pt.message||"its script did not load or run"})`), tt()
        };
        const ht = `did not start in ${kt/1e3} s`;
        await (0, bt.l)(pt, kt, ht).catch((() => {
          Qt(ht)
        }))
      }(), Ot
    }

    function Dt() {
      if (null !== it || 0 === Kt.size) return;
      const tt = new Promise((tt => {
          it = tt
        })),
        pt = `did not answer in ${et/1e3} s`;
      (0, bt.l)(tt, et, pt).then((() => {
        it = null, Dt()
      }), (() => {
        it = null, Qt(pt)
      }))
    }

    function Mt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      tt.postMessage(pt, ht)
    }

    function Ct(tt, pt, ht, Lt) {
      let Rt = pt.get(ht);
      return void 0 === Rt && (Rt = Lt().then((async pt => {
        let {
          image: ht,
          request: Lt
        } = pt;
        try {
          const pt = await createImageBitmap(ht);
          Mt(tt, Lt(pt), [pt])
        } catch (Rt) {
          Qt(`could not take an image (${String(Rt)})`)
        }
      })), Rt.catch((() => {
        pt.get(ht) === Rt && pt.delete(ht)
      })), pt.set(ht, Rt)), Rt
    }
    async function jt(tt, pt) {
      Bt();
      const ht = Tt;
      if (null === ht) return null;
      if (await tt(ht), Tt !== ht) return null;
      const Lt = ++ft;
      return new Promise((tt => {
        Kt.set(Lt, tt), Mt(ht, pt(Lt)), Dt()
      }))
    }

    function lt(tt, pt, ht) {
      return jt((pt => Promise.all([tt.top, tt.left, tt.right].map((tt => function(tt, pt) {
        return Ct(tt, qt, pt, (async () => ({
          image: await It(pt),
          request: tt => ({
            type: "texture",
            url: pt,
            bitmap: tt
          })
        })))
      }(pt, tt))))), (Lt => ({
        type: "draw",
        id: Lt,
        ...tt,
        size: pt,
        outlineWidth: ht
      })))
    }

    function Xt(tt, pt, ht, Lt) {
      return jt((ht => function(tt, pt, ht) {
        return Ct(tt, ot, pt, (async () => {
          const {
            texture: tt,
            ...Lt
          } = await ht();
          return {
            image: await It(tt),
            request: tt => ({
              type: "model",
              name: pt,
              bitmap: tt,
              geometry: Lt
            })
          }
        }))
      }(ht, tt, pt)), (pt => ({
        type: "drawModel",
        id: pt,
        name: tt,
        size: ht,
        outlineWidth: Lt
      })))
    }
  },
  40374: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt,
      h: () => Gt,
      j: () => bt,
      n: () => Tt,
      r: () => et
    });
    const Lt = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      Rt = .6,
      At = {
        width: 2 * Lt.across,
        height: 2 * Lt.down + Lt.up
      };

    function bt(tt, pt) {
      const ht = pt > 0 ? pt + 1 : 0,
        bt = tt * Rt - pt / Lt.across;
      return Math.max(0, Math.min(bt, (tt - 2 * ht) / At.height))
    }
    const Ut = [15, 15, 15],
      Gt = {
        top: 1,
        left: .85,
        right: .7
      };

    function et(tt, pt, ht, Lt) {
      const {
        vertices: Rt,
        uvs: Ut,
        indices: Gt,
        shades: et
      } = tt, kt = function(tt, pt) {
        const ht = bt(tt, pt),
          Lt = At.width * ht,
          Rt = At.height * ht;
        return {
          left: (tt - Lt) / 2,
          top: (tt - Rt) / 2,
          width: Lt,
          height: Rt
        }
      }(ht, Lt), mt = new Float32Array(Rt.length);
      for (let At = 0; At < Rt.length; At += 3) mt[At] = kt.left + Rt[At] * kt.width, mt[At + 1] = kt.top + Rt[At + 1] * kt.height, mt[At + 2] = Rt[At + 2];
      const Ot = new Float32Array(ht * ht).fill(-1 / 0),
        rt = new Uint8ClampedArray(ht * ht * 4),
        ft = 255 * tt.alphaCutoff;
      for (let At = 0; At < Gt.length; At += 3) {
        const [tt, Lt, Rt] = [Gt[At], Gt[At + 1], Gt[At + 2]], [bt, kt, Tt] = [3 * tt, 3 * Lt, 3 * Rt], [Kt, it, qt, ot, It, Qt] = [mt[bt], mt[bt + 1], mt[kt], mt[kt + 1], mt[Tt], mt[Tt + 1]], Yt = (qt - Kt) * (Qt - it) - (It - Kt) * (ot - it);
        if (Math.abs(Yt) < 1e-9) continue;
        const Bt = et[At / 3],
          [Dt, Mt, Ct, jt, lt, Xt] = [Ut[2 * tt], Ut[2 * tt + 1], Ut[2 * Lt], Ut[2 * Lt + 1], Ut[2 * Rt], Ut[2 * Rt + 1]],
          st = Math.max(0, Math.floor(Math.min(Kt, qt, It))),
          dt = Math.min(ht - 1, Math.ceil(Math.max(Kt, qt, It))),
          Wt = Math.max(0, Math.floor(Math.min(it, ot, Qt))),
          ut = Math.min(ht - 1, Math.ceil(Math.max(it, ot, Qt)));
        for (let At = Wt; At <= ut; At++)
          for (let tt = st; tt <= dt; tt++) {
            const [Lt, Rt] = [tt + .5, At + .5], Ut = ((Lt - Kt) * (Qt - it) - (It - Kt) * (Rt - it)) / Yt, Gt = ((qt - Kt) * (Rt - it) - (Lt - Kt) * (ot - it)) / Yt, et = 1 - Ut - Gt;
            if (et < 0 || Ut < 0 || Gt < 0) continue;
            const st = et * mt[bt + 2] + Ut * mt[kt + 2] + Gt * mt[Tt + 2],
              dt = At * ht + tt;
            if (st <= Ot[dt]) continue;
            const Wt = Math.max(0, Math.min(pt.width - 1, Math.floor((et * Dt + Ut * Ct + Gt * lt) * pt.width))),
              ut = 4 * (Math.max(0, Math.min(pt.height - 1, Math.floor((et * Mt + Ut * jt + Gt * Xt) * pt.height))) * pt.width + Wt);
            pt.pixels[ut + 3] < ft || (Ot[dt] = st, rt[4 * dt] = pt.pixels[ut] * Bt, rt[4 * dt + 1] = pt.pixels[ut + 1] * Bt, rt[4 * dt + 2] = pt.pixels[ut + 2] * Bt, rt[4 * dt + 3] = 255)
          }
      }
      return Tt(rt, ht, Lt), rt
    }
    let kt = NaN,
      mt = new Int32Array(0);

    function Tt(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pt => 0 !== tt[4 * pt + 3];
      const Rt = new Uint8Array(pt * pt);
      for (let Ut = 0; Ut < pt * pt; Ut++) Rt[Ut] = Lt(Ut) ? 1 : 0;
      const At = (tt, ht) => tt >= 0 && ht >= 0 && tt < pt && ht < pt && 0 === Rt[ht * pt + tt],
        bt = new Float32Array(pt * pt).fill(1 / 0),
        Gt = function(tt) {
          if (tt !== kt) {
            const pt = Math.ceil(tt + 1),
              ht = [];
            for (let Lt = -pt; Lt <= pt; Lt++)
              for (let Rt = -pt; Rt <= pt; Rt++) {
                const pt = Rt * Rt + Lt * Lt;
                pt > 0 && pt < (tt + 1) ** 2 && ht.push(Rt, Lt, pt)
              }
            kt = tt, mt = Int32Array.from(ht)
          }
          return mt
        }(ht);
      for (let Ut = 0; Ut < pt; Ut++)
        for (let tt = 0; tt < pt; tt++) {
          if (1 === Rt[Ut * pt + tt] && (At(tt - 1, Ut) || At(tt + 1, Ut) || At(tt, Ut - 1) || At(tt, Ut + 1)))
            for (let ht = 0; ht < Gt.length; ht += 3) {
              const Lt = tt + Gt[ht],
                Rt = Ut + Gt[ht + 1];
              if (Lt >= 0 && Rt >= 0 && Lt < pt && Rt < pt) {
                const tt = Rt * pt + Lt;
                bt[tt] = Math.min(bt[tt], Gt[ht + 2])
              }
            }
        }
      for (let et = 0; et < pt * pt; et++) 1 !== Rt[et] && bt[et] !== 1 / 0 && (tt.set(Ut, 4 * et), tt[4 * et + 3] = Math.round(255 * Math.min(1, ht + 1 - Math.sqrt(bt[et]))))
    }
  },
  39773: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt
    });
    const Lt = {
      wait: function(tt) {
        return new Promise((pt => {
          setTimeout(pt, tt)
        }))
      },
      stallMs: 2e4
    };
    class Rt {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lt;
        this.url = tt, this.options = pt, this.timing = ht, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = tt
      }
      ready() {
        if (null === this.fetched) {
          const tt = new AbortController;
          this.fetchAbort = tt, this.fetched = this.fetchWithRetries(tt.signal).then((pt => (this.fetchAbort === tt && (this.fetchAbort = null), pt)))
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
      async fetchWithRetries(tt) {
        for (let pt = 0;; pt++) {
          const ht = new URL(this.url);
          if (pt > 0 && ht.searchParams.set("cache-bust", `${Date.now()}-${pt}`), await this.fetchWhole(ht, tt)) return this.scriptUrl = ht, !0;
          if (pt >= 3 || tt.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** pt), tt.aborted) return !1
        }
      }
      async fetchWhole(tt, pt) {
        const ht = new AbortController;
        let Lt;
        const Rt = () => {
            clearTimeout(Lt), Lt = setTimeout((() => {
              ht.abort()
            }), this.timing.stallMs)
          },
          At = () => {
            ht.abort()
          };
        pt.addEventListener("abort", At, {
          once: !0
        }), Rt();
        try {
          var bt;
          const pt = await fetch(tt, {
            signal: ht.signal
          });
          if (!pt.ok) return !1;
          const Lt = null === (bt = pt.body) || void 0 === bt ? void 0 : bt.getReader();
          if (!Lt) return !1;
          for (;;) {
            const {
              done: tt
            } = await Lt.read();
            if (tt) return !0;
            Rt()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Lt), pt.removeEventListener("abort", At)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);