export const id = 2;
export const ids = [2];
export const modules = {
  39340: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      drawBlockIcon: () => Gs,
      drawBlockIconUrl: () => Zs,
      getDrawnBlockIcon: () => ts,
      resetBlockIconDrawingForTests: () => Os
    });
    var Ps = qs(39348);
    const as = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      Ys = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      bs = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const gs = 1e-6;

    function vs(ss, Ms, qs, Ps) {
      let {
        origin: as,
        across: Ys,
        down: bs,
        texture: vs,
        rect: [Fs, zs, Xs, ds],
        shade: os
      } = Ps;
      const Bs = Ys.x * bs.y - Ys.y * bs.x;
      if (Math.abs(Bs) < 1e-9) return;
      const Os = [as.x, as.x + Ys.x, as.x + bs.x, as.x + Ys.x + bs.x],
        is = [as.y, as.y + Ys.y, as.y + bs.y, as.y + Ys.y + bs.y],
        Ds = Math.max(0, Math.floor(Math.min(...Os))),
        ts = Math.min(qs - 1, Math.ceil(Math.max(...Os))),
        Gs = Math.max(0, Math.floor(Math.min(...is))),
        Zs = Math.min(qs - 1, Math.ceil(Math.max(...is)));
      for (let Us = Gs; Us <= Zs; Us++)
        for (let Ps = Ds; Ps <= ts; Ps++) {
          const Os = Ps + .5 - as.x,
            is = Us + .5 - as.y,
            Ds = (Os * bs.y - is * bs.x) / Bs,
            ts = (Ys.x * is - Ys.y * Os) / Bs;
          if (Ds < -gs || Ds > 1 + gs || ts < -gs || ts > 1 + gs) continue;
          const Gs = Us * qs + Ps;
          Ms[Gs] = 1;
          const Zs = Fs + Math.min(Math.max(Ds, 0), 1) * (Xs - Fs),
            Qs = zs + Math.min(Math.max(ts, 0), 1) * (ds - zs),
            Ws = Math.min(vs.width - 1, Math.floor(Zs * vs.width)),
            Es = 4 * (Math.min(vs.height - 1, Math.floor(Qs * vs.height)) * vs.width + Ws),
            cs = vs.pixels[Es + 3] / 255;
          if (0 === cs) continue;
          const Ss = 4 * Gs,
            ps = ss[Ss + 3] / 255 * (1 - cs),
            Hs = cs + ps;
          for (let Ms = 0; Ms < 3; Ms++) ss[Ss + Ms] = (vs.pixels[Es + Ms] * os * cs + ss[Ss + Ms] * ps) / Hs;
          ss[Ss + 3] = 255 * Hs
        }
    }
    var Fs = qs(39354),
      zs = qs(36273);
    const Xs = new Map,
      ds = new Map,
      os = new Map,
      Bs = new Map;

    function Os() {
      Xs.clear(), ds.clear(), os.clear(), Bs.clear()
    }

    function is(ss, Ms, qs) {
      return `${Ms}|${qs}|${ss}`
    }

    function Ds(ss, Ms, qs) {
      let Ps = ss.get(Ms);
      return void 0 === Ps && (Ps = qs().catch((qs => {
        throw ss.delete(Ms), qs
      })), ss.set(Ms, Ps)), Ps
    }

    function ts(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return ds.get(is(ss, Ms, qs))
    }

    function Gs(ss, Ms, qs, Ps) {
      const as = is(ss, Ms, qs);
      return Ds(Xs, as, (async () => {
        const Ys = await Us(Ps(ss), Ms, qs);
        return ds.set(as, Ys), Ys
      }))
    }

    function Zs(ss, Ms, qs, Ps) {
      return Ds(os, is(ss, Ms, qs), (async () => {
        const as = Ps(ss),
          Ys = await (0, Fs.b)(as, Ms, qs);
        if (null !== Ys) return Ys;
        const bs = await Us(as, Ms, qs);
        return (0, zs.u)("encodeMs", (() => bs.toDataURL()))
      }))
    }
    async function Us(ss, Ms, qs) {
      let {
        top: gs,
        left: Fs,
        right: Xs,
        itemType: ds
      } = ss;
      const [os, Bs, Os] = await Promise.all([Qs(gs), Qs(Fs), Qs(Xs)]);
      return (0, zs.q)(!1), (0, zs.u)("rasterMs", (() => {
        const ss = function(ss, Ms, qs, as) {
            const Ys = (0, Ps.i)(qs, as),
              bs = Ys * Ps.e.across,
              gs = Ys * Ps.e.down,
              Fs = Ys * Ps.e.up,
              zs = Math.max(...Ms.boxes.map((ss => ss[4]))),
              Xs = qs / 2,
              ds = gs + (qs - gs - gs - zs * Fs) / 2,
              os = (ss, Ms, qs) => ({
                x: Xs + (ss - qs) * bs,
                y: ds - gs + (ss + qs) * gs + (zs - Ms) * Fs
              }),
              Bs = (ss, qs, Ps, as, Ys, bs) => ({
                origin: ss,
                across: {
                  x: qs.x - ss.x,
                  y: qs.y - ss.y
                },
                down: {
                  x: Ps.x - ss.x,
                  y: Ps.y - ss.y
                },
                texture: as,
                rect: Ms.cropFaces ? Ys : [0, 0, 1, 1],
                shade: bs
              }),
              Os = new Uint8ClampedArray(qs * qs * 4),
              is = new Uint8Array(qs * qs),
              Ds = Ps.f;
            for (const [Ps, ts, Gs, Zs, Us, Qs] of Ms.boxes) {
              const Ms = Bs(os(Zs, Us, Qs), os(Zs, Us, Gs), os(Zs, ts, Qs), ss.right, [1 - Qs, 1 - Us, 1 - Gs, 1 - ts], Ds.right),
                as = Bs(os(Ps, Us, Qs), os(Zs, Us, Qs), os(Ps, ts, Qs), ss.left, [Ps, 1 - Us, Zs, 1 - ts], Ds.left),
                Ys = Bs(os(Ps, Us, Gs), os(Zs, Us, Gs), os(Ps, Us, Qs), ss.top, [Ps, Gs, Zs, Qs], Ds.top);
              for (const ss of [Ms, as, Ys]) vs(Os, is, qs, ss)
            }
            return (0, Ps.m)(Os, qs, as, (ss => 1 === is[ss])), Os
          }({
            top: os,
            left: Bs,
            right: Os
          }, function(ss) {
            return "SlabBlock" === ss ? Ys : "StairsBlock" === ss ? bs : as
          }(ds), Ms, qs),
          gs = document.createElement("canvas");
        gs.width = Ms, gs.height = Ms;
        const Fs = gs.getContext("2d", {
          willReadFrequently: !0
        });
        if (!Fs) throw new Error("Failed to get 2D context");
        return Fs.putImageData(new ImageData(ss, Ms, Ms), 0, 0), gs
      }))
    }

    function Qs(ss) {
      return Ds(Bs, ss, (async () => {
        const Ms = await (0, Fs.h)(ss);
        return (0, zs.u)("textureMs", (() => {
          const ss = document.createElement("canvas");
          ss.width = Ms.width, ss.height = Ms.height;
          const qs = ss.getContext("2d", {
            willReadFrequently: !0
          });
          if (!qs) throw new Error("Failed to get 2D context");
          return qs.drawImage(Ms, 0, 0), {
            width: Ms.width,
            height: Ms.height,
            pixels: qs.getImageData(0, 0, Ms.width, Ms.height).data
          }
        }))
      }))
    }
  },
  36273: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Bs,
      i: () => os,
      k: () => zs,
      m: () => Xs,
      q: () => vs,
      r: () => Fs,
      u: () => gs
    });
    var Ps = qs(4321),
      as = qs(28);
    const Ys = {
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

    function bs() {
      return (0, Ps.r)("frame")
    }

    function gs(ss, Ms) {
      if (!bs()) return Ms();
      const qs = performance.now();
      try {
        return Ms()
      } finally {
        const Ms = performance.now() - qs;
        Ys[ss] += Ms, Ys.maxMs = Math.max(Ys.maxMs, Ms)
      }
    }

    function vs(ss) {
      bs() && (ss ? Ys.modelPageDraws++ : Ys.pageDraws++)
    }

    function Fs() {
      bs() && Ys.workerDraws++
    }

    function zs() {
      bs() && Ys.workerAskedMs < 0 && (Ys.workerAskedMs = performance.now())
    }

    function Xs() {
      bs() && Ys.workerStartedMs < 0 && (Ys.workerStartedMs = performance.now())
    }
    let ds = null;

    function os() {
      return ds
    }

    function Bs() {
      return {
        ...Ys
      }
    }
    as.l.subscribe("gameJoined", (() => {
      bs() && (Ys.maxMs = 0, ds = {
        atJoin: Bs(),
        joinedMs: performance.now()
      })
    }))
  },
  39354: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Hs,
      d: () => Ks,
      g: () => Qs,
      h: () => Zs,
      k: () => Ws
    });
    var Ps = qs(964),
      as = qs(90);
    const Ys = new(qs(38880).c)(new URL(qs.p + qs.u(3), qs.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var bs = qs(1191),
      gs = qs(2702),
      vs = qs(36273);
    const Fs = 1e4,
      zs = 3e4;
    let Xs = null,
      ds = null,
      os = null,
      Bs = !1,
      Os = 0;
    const is = new Map;
    let Ds = null;
    const ts = new Map,
      Gs = new Map;

    function Zs(ss) {
      const Ms = new Promise(((Ms, qs) => {
        const Ps = new Image;
        Ps.crossOrigin = "anonymous", Ps.fetchPriority = "high", Ps.onload = () => {
          Ms(Ps)
        }, Ps.onerror = () => {
          qs(new Error(`A block icon's texture did not load: ${ss.slice(0,100)}`))
        }, Ps.src = ss
      }));
      return (0, gs.h)(Ms)
    }

    function Us(ss) {
      var Ms, qs;
      Bs || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ss}`), Bs = !0, null === (Ms = Xs) || void 0 === Ms || Ms.terminate(), Xs = null, ds = null, ts.clear(), Gs.clear();
      for (const Ps of is.values()) Ps(null);
      is.clear(), null === (qs = Ds) || void 0 === qs || qs()
    }

    function Qs() {
      return null !== ds
    }

    function Ws() {
      return (0, vs.k)(), os ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === Ps.e.ios_icon_worker_v1 && (0, as.isWebKit)()) return;
        try {
          Xs = await async function() {
            return await Ys.ready(), Ys.start()
          }()
        } catch (gs) {
          return void Us(`did not start (${String(gs)})`)
        }
        let ss = () => {};
        const Ms = new Promise((Ms => {
          ss = Ms
        }));
        Xs.onmessage = Ms => {
          let {
            data: qs
          } = Ms;
          if ("started" === qs.type) ds = Xs, (0, vs.m)(), ss();
          else if ("failed" === qs.type) Us(`failed a draw (${qs.message})`);
          else {
            var Ps;
            const ss = is.get(qs.id);
            ss && ((0, vs.r)(), ss(qs.url), is.delete(qs.id)), null === (Ps = Ds) || void 0 === Ps || Ps()
          }
        }, Xs.onerror = Ms => {
          Ms.preventDefault(), Us(`stopped (${Ms.message||"its script did not load or run"})`), ss()
        };
        const qs = `did not start in ${zs/1e3} s`;
        await (0, bs.l)(Ms, zs, qs).catch((() => {
          Us(qs)
        }))
      }(), os
    }

    function Es() {
      if (null !== Ds || 0 === is.size) return;
      const ss = new Promise((ss => {
          Ds = ss
        })),
        Ms = `did not answer in ${Fs/1e3} s`;
      (0, bs.l)(ss, Fs, Ms).then((() => {
        Ds = null, Es()
      }), (() => {
        Ds = null, Us(Ms)
      }))
    }

    function cs(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      ss.postMessage(Ms, qs)
    }

    function Ss(ss, Ms, qs, Ps) {
      let as = Ms.get(qs);
      return void 0 === as && (as = Ps().then((async Ms => {
        let {
          image: qs,
          request: Ps
        } = Ms;
        try {
          const Ms = await createImageBitmap(qs);
          cs(ss, Ps(Ms), [Ms])
        } catch (as) {
          Us(`could not take an image (${String(as)})`)
        }
      })), as.catch((() => {
        Ms.get(qs) === as && Ms.delete(qs)
      })), Ms.set(qs, as)), as
    }
    async function ps(ss, Ms) {
      Ws();
      const qs = ds;
      if (null === qs) return null;
      if (await ss(qs), ds !== qs) return null;
      const Ps = ++Os;
      return new Promise((ss => {
        is.set(Ps, ss), cs(qs, Ms(Ps)), Es()
      }))
    }

    function Hs(ss, Ms, qs) {
      return ps((Ms => Promise.all([ss.top, ss.left, ss.right].map((ss => function(ss, Ms) {
        return Ss(ss, ts, Ms, (async () => ({
          image: await Zs(Ms),
          request: ss => ({
            type: "texture",
            url: Ms,
            bitmap: ss
          })
        })))
      }(Ms, ss))))), (Ps => ({
        type: "draw",
        id: Ps,
        ...ss,
        size: Ms,
        outlineWidth: qs
      })))
    }

    function Ks(ss, Ms, qs, Ps) {
      return ps((qs => function(ss, Ms, qs) {
        return Ss(ss, Gs, Ms, (async () => {
          const {
            texture: ss,
            ...Ps
          } = await qs();
          return {
            image: await Zs(ss),
            request: ss => ({
              type: "model",
              name: Ms,
              bitmap: ss,
              geometry: Ps
            })
          }
        }))
      }(qs, ss, Ms)), (Ms => ({
        type: "drawModel",
        id: Ms,
        name: ss,
        size: qs,
        outlineWidth: Ps
      })))
    }
  },
  39348: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps,
      f: () => vs,
      i: () => bs,
      m: () => ds,
      o: () => Fs
    });
    const Ps = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      as = .6,
      Ys = {
        width: 2 * Ps.across,
        height: 2 * Ps.down + Ps.up
      };

    function bs(ss, Ms) {
      const qs = Ms > 0 ? Ms + 1 : 0,
        bs = ss * as - Ms / Ps.across;
      return Math.max(0, Math.min(bs, (ss - 2 * qs) / Ys.height))
    }
    const gs = [15, 15, 15],
      vs = {
        top: 1,
        left: .85,
        right: .7
      };

    function Fs(ss, Ms, qs, Ps) {
      const {
        vertices: as,
        uvs: gs,
        indices: vs,
        shades: Fs
      } = ss, zs = function(ss, Ms) {
        const qs = bs(ss, Ms),
          Ps = Ys.width * qs,
          as = Ys.height * qs;
        return {
          left: (ss - Ps) / 2,
          top: (ss - as) / 2,
          width: Ps,
          height: as
        }
      }(qs, Ps), Xs = new Float32Array(as.length);
      for (let Ys = 0; Ys < as.length; Ys += 3) Xs[Ys] = zs.left + as[Ys] * zs.width, Xs[Ys + 1] = zs.top + as[Ys + 1] * zs.height, Xs[Ys + 2] = as[Ys + 2];
      const os = new Float32Array(qs * qs).fill(-1 / 0),
        Bs = new Uint8ClampedArray(qs * qs * 4),
        Os = 255 * ss.alphaCutoff;
      for (let Ys = 0; Ys < vs.length; Ys += 3) {
        const [ss, Ps, as] = [vs[Ys], vs[Ys + 1], vs[Ys + 2]], [bs, zs, ds] = [3 * ss, 3 * Ps, 3 * as], [is, Ds, ts, Gs, Zs, Us] = [Xs[bs], Xs[bs + 1], Xs[zs], Xs[zs + 1], Xs[ds], Xs[ds + 1]], Qs = (ts - is) * (Us - Ds) - (Zs - is) * (Gs - Ds);
        if (Math.abs(Qs) < 1e-9) continue;
        const Ws = Fs[Ys / 3],
          [Es, cs, Ss, ps, Hs, Ks] = [gs[2 * ss], gs[2 * ss + 1], gs[2 * Ps], gs[2 * Ps + 1], gs[2 * as], gs[2 * as + 1]],
          ns = Math.max(0, Math.floor(Math.min(is, ts, Zs))),
          Is = Math.min(qs - 1, Math.ceil(Math.max(is, ts, Zs))),
          ks = Math.max(0, Math.floor(Math.min(Ds, Gs, Us))),
          xs = Math.min(qs - 1, Math.ceil(Math.max(Ds, Gs, Us)));
        for (let Ys = ks; Ys <= xs; Ys++)
          for (let ss = ns; ss <= Is; ss++) {
            const [Ps, as] = [ss + .5, Ys + .5], gs = ((Ps - is) * (Us - Ds) - (Zs - is) * (as - Ds)) / Qs, vs = ((ts - is) * (as - Ds) - (Ps - is) * (Gs - Ds)) / Qs, Fs = 1 - gs - vs;
            if (Fs < 0 || gs < 0 || vs < 0) continue;
            const ns = Fs * Xs[bs + 2] + gs * Xs[zs + 2] + vs * Xs[ds + 2],
              Is = Ys * qs + ss;
            if (ns <= os[Is]) continue;
            const ks = Math.max(0, Math.min(Ms.width - 1, Math.floor((Fs * Es + gs * Ss + vs * Hs) * Ms.width))),
              xs = 4 * (Math.max(0, Math.min(Ms.height - 1, Math.floor((Fs * cs + gs * ps + vs * Ks) * Ms.height))) * Ms.width + ks);
            Ms.pixels[xs + 3] < Os || (os[Is] = ns, Bs[4 * Is] = Ms.pixels[xs] * Ws, Bs[4 * Is + 1] = Ms.pixels[xs + 1] * Ws, Bs[4 * Is + 2] = Ms.pixels[xs + 2] * Ws, Bs[4 * Is + 3] = 255)
          }
      }
      return ds(Bs, qs, Ps), Bs
    }
    let zs = NaN,
      Xs = new Int32Array(0);

    function ds(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ms => 0 !== ss[4 * Ms + 3];
      const as = new Uint8Array(Ms * Ms);
      for (let gs = 0; gs < Ms * Ms; gs++) as[gs] = Ps(gs) ? 1 : 0;
      const Ys = (ss, qs) => ss >= 0 && qs >= 0 && ss < Ms && qs < Ms && 0 === as[qs * Ms + ss],
        bs = new Float32Array(Ms * Ms).fill(1 / 0),
        vs = function(ss) {
          if (ss !== zs) {
            const Ms = Math.ceil(ss + 1),
              qs = [];
            for (let Ps = -Ms; Ps <= Ms; Ps++)
              for (let as = -Ms; as <= Ms; as++) {
                const Ms = as * as + Ps * Ps;
                Ms > 0 && Ms < (ss + 1) ** 2 && qs.push(as, Ps, Ms)
              }
            zs = ss, Xs = Int32Array.from(qs)
          }
          return Xs
        }(qs);
      for (let gs = 0; gs < Ms; gs++)
        for (let ss = 0; ss < Ms; ss++) {
          if (1 === as[gs * Ms + ss] && (Ys(ss - 1, gs) || Ys(ss + 1, gs) || Ys(ss, gs - 1) || Ys(ss, gs + 1)))
            for (let qs = 0; qs < vs.length; qs += 3) {
              const Ps = ss + vs[qs],
                as = gs + vs[qs + 1];
              if (Ps >= 0 && as >= 0 && Ps < Ms && as < Ms) {
                const ss = as * Ms + Ps;
                bs[ss] = Math.min(bs[ss], vs[qs + 2])
              }
            }
        }
      for (let Fs = 0; Fs < Ms * Ms; Fs++) 1 !== as[Fs] && bs[Fs] !== 1 / 0 && (ss.set(gs, 4 * Fs), ss[4 * Fs + 3] = Math.round(255 * Math.min(1, qs + 1 - Math.sqrt(bs[Fs]))))
    }
  },
  38880: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as
    });
    const Ps = {
      wait: function(ss) {
        return new Promise((Ms => {
          setTimeout(Ms, ss)
        }))
      },
      stallMs: 2e4
    };
    class as {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ps;
        this.url = ss, this.options = Ms, this.timing = qs, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ss
      }
      ready() {
        if (null === this.fetched) {
          const ss = new AbortController;
          this.fetchAbort = ss, this.fetched = this.fetchWithRetries(ss.signal).then((Ms => (this.fetchAbort === ss && (this.fetchAbort = null), Ms)))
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
      async fetchWithRetries(ss) {
        for (let Ms = 0;; Ms++) {
          const qs = new URL(this.url);
          if (Ms > 0 && qs.searchParams.set("cache-bust", `${Date.now()}-${Ms}`), await this.fetchWhole(qs, ss)) return this.scriptUrl = qs, !0;
          if (Ms >= 3 || ss.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Ms), ss.aborted) return !1
        }
      }
      async fetchWhole(ss, Ms) {
        const qs = new AbortController;
        let Ps;
        const as = () => {
            clearTimeout(Ps), Ps = setTimeout((() => {
              qs.abort()
            }), this.timing.stallMs)
          },
          Ys = () => {
            qs.abort()
          };
        Ms.addEventListener("abort", Ys, {
          once: !0
        }), as();
        try {
          var bs;
          const Ms = await fetch(ss, {
            signal: qs.signal
          });
          if (!Ms.ok) return !1;
          const Ps = null === (bs = Ms.body) || void 0 === bs ? void 0 : bs.getReader();
          if (!Ps) return !1;
          for (;;) {
            const {
              done: ss
            } = await Ps.read();
            if (ss) return !0;
            as()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Ps), Ms.removeEventListener("abort", Ys)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);