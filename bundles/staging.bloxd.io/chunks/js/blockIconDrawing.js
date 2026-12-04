export const id = 2;
export const ids = [2];
export const modules = {
  39555: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      drawBlockIcon: () => ps,
      drawBlockIconUrl: () => us,
      getDrawnBlockIcon: () => Os,
      resetBlockIconDrawingForTests: () => Vs
    });
    var fs = xs(39559);
    const Bs = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      Gs = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      Ys = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const Xs = 1e-6;

    function rs(ss, ds, xs, fs) {
      let {
        origin: Bs,
        across: Gs,
        down: Ys,
        texture: rs,
        rect: [Es, qs, Ns, Ks],
        shade: ws
      } = fs;
      const Ls = Gs.x * Ys.y - Gs.y * Ys.x;
      if (Math.abs(Ls) < 1e-9) return;
      const Vs = [Bs.x, Bs.x + Gs.x, Bs.x + Ys.x, Bs.x + Gs.x + Ys.x],
        Fs = [Bs.y, Bs.y + Gs.y, Bs.y + Ys.y, Bs.y + Gs.y + Ys.y],
        is = Math.max(0, Math.floor(Math.min(...Vs))),
        Os = Math.min(xs - 1, Math.ceil(Math.max(...Vs))),
        ps = Math.max(0, Math.floor(Math.min(...Fs))),
        us = Math.min(xs - 1, Math.ceil(Math.max(...Fs)));
      for (let gs = ps; gs <= us; gs++)
        for (let fs = is; fs <= Os; fs++) {
          const Vs = fs + .5 - Bs.x,
            Fs = gs + .5 - Bs.y,
            is = (Vs * Ys.y - Fs * Ys.x) / Ls,
            Os = (Gs.x * Fs - Gs.y * Vs) / Ls;
          if (is < -Xs || is > 1 + Xs || Os < -Xs || Os > 1 + Xs) continue;
          const ps = gs * xs + fs;
          ds[ps] = 1;
          const us = Es + Math.min(Math.max(is, 0), 1) * (Ns - Es),
            es = qs + Math.min(Math.max(Os, 0), 1) * (Ks - qs),
            Rs = Math.min(rs.width - 1, Math.floor(us * rs.width)),
            Ss = 4 * (Math.min(rs.height - 1, Math.floor(es * rs.height)) * rs.width + Rs),
            bs = rs.pixels[Ss + 3] / 255;
          if (0 === bs) continue;
          const Ws = 4 * ps,
            cs = ss[Ws + 3] / 255 * (1 - bs),
            Hs = bs + cs;
          for (let ds = 0; ds < 3; ds++) ss[Ws + ds] = (rs.pixels[Ss + ds] * ws * bs + ss[Ws + ds] * cs) / Hs;
          ss[Ws + 3] = 255 * Hs
        }
    }
    var Es = xs(39564),
      qs = xs(36494);
    const Ns = new Map,
      Ks = new Map,
      ws = new Map,
      Ls = new Map;

    function Vs() {
      Ns.clear(), Ks.clear(), ws.clear(), Ls.clear()
    }

    function Fs(ss, ds, xs) {
      return `${ds}|${xs}|${ss}`
    }

    function is(ss, ds, xs) {
      let fs = ss.get(ds);
      return void 0 === fs && (fs = xs().catch((xs => {
        throw ss.delete(ds), xs
      })), ss.set(ds, fs)), fs
    }

    function Os(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Ks.get(Fs(ss, ds, xs))
    }

    function ps(ss, ds, xs, fs) {
      const Bs = Fs(ss, ds, xs);
      return is(Ns, Bs, (async () => {
        const Gs = await gs(fs(ss), ds, xs);
        return Ks.set(Bs, Gs), Gs
      }))
    }

    function us(ss, ds, xs, fs) {
      return is(ws, Fs(ss, ds, xs), (async () => {
        const Bs = fs(ss),
          Gs = await (0, Es.d)(Bs, ds, xs);
        if (null !== Gs) return Gs;
        const Ys = await gs(Bs, ds, xs);
        return (0, qs.s)("encodeMs", (() => Ys.toDataURL()))
      }))
    }
    async function gs(ss, ds, xs) {
      let {
        top: Xs,
        left: Es,
        right: Ns,
        itemType: Ks
      } = ss;
      const [ws, Ls, Vs] = await Promise.all([es(Xs), es(Es), es(Ns)]);
      return (0, qs.l)(!1), (0, qs.s)("rasterMs", (() => {
        const ss = function(ss, ds, xs, Bs) {
            const Gs = (0, fs.g)(xs, Bs),
              Ys = Gs * fs.b.across,
              Xs = Gs * fs.b.down,
              Es = Gs * fs.b.up,
              qs = Math.max(...ds.boxes.map((ss => ss[4]))),
              Ns = xs / 2,
              Ks = Xs + (xs - Xs - Xs - qs * Es) / 2,
              ws = (ss, ds, xs) => ({
                x: Ns + (ss - xs) * Ys,
                y: Ks - Xs + (ss + xs) * Xs + (qs - ds) * Es
              }),
              Ls = (ss, xs, fs, Bs, Gs, Ys) => ({
                origin: ss,
                across: {
                  x: xs.x - ss.x,
                  y: xs.y - ss.y
                },
                down: {
                  x: fs.x - ss.x,
                  y: fs.y - ss.y
                },
                texture: Bs,
                rect: ds.cropFaces ? Gs : [0, 0, 1, 1],
                shade: Ys
              }),
              Vs = new Uint8ClampedArray(xs * xs * 4),
              Fs = new Uint8Array(xs * xs),
              is = fs.f;
            for (const [fs, Os, ps, us, gs, es] of ds.boxes) {
              const ds = Ls(ws(us, gs, es), ws(us, gs, ps), ws(us, Os, es), ss.right, [1 - es, 1 - gs, 1 - ps, 1 - Os], is.right),
                Bs = Ls(ws(fs, gs, es), ws(us, gs, es), ws(fs, Os, es), ss.left, [fs, 1 - gs, us, 1 - Os], is.left),
                Gs = Ls(ws(fs, gs, ps), ws(us, gs, ps), ws(fs, gs, es), ss.top, [fs, ps, us, es], is.top);
              for (const ss of [ds, Bs, Gs]) rs(Vs, Fs, xs, ss)
            }
            return (0, fs.j)(Vs, xs, Bs, (ss => 1 === Fs[ss])), Vs
          }({
            top: ws,
            left: Ls,
            right: Vs
          }, function(ss) {
            return "SlabBlock" === ss ? Gs : "StairsBlock" === ss ? Ys : Bs
          }(Ks), ds, xs),
          Xs = document.createElement("canvas");
        Xs.width = ds, Xs.height = ds;
        const Es = Xs.getContext("2d", {
          willReadFrequently: !0
        });
        if (!Es) throw new Error("Failed to get 2D context");
        return Es.putImageData(new ImageData(ss, ds, ds), 0, 0), Xs
      }))
    }

    function es(ss) {
      return is(Ls, ss, (async () => {
        const ds = await (0, Es.n)(ss);
        return (0, qs.s)("textureMs", (() => {
          const ss = document.createElement("canvas");
          ss.width = ds.width, ss.height = ds.height;
          const xs = ss.getContext("2d", {
            willReadFrequently: !0
          });
          if (!xs) throw new Error("Failed to get 2D context");
          return xs.drawImage(ds, 0, 0), {
            width: ds.width,
            height: ds.height,
            pixels: xs.getImageData(0, 0, ds.width, ds.height).data
          }
        }))
      }))
    }
  },
  36494: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ls,
      g: () => ws,
      i: () => qs,
      j: () => Ns,
      l: () => rs,
      o: () => Es,
      s: () => Xs
    });
    var fs = xs(4348),
      Bs = xs(19);
    const Gs = {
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

    function Ys() {
      return (0, fs.p)("frame")
    }

    function Xs(ss, ds) {
      if (!Ys()) return ds();
      const xs = performance.now();
      try {
        return ds()
      } finally {
        const ds = performance.now() - xs;
        Gs[ss] += ds, Gs.maxMs = Math.max(Gs.maxMs, ds)
      }
    }

    function rs(ss) {
      Ys() && (ss ? Gs.modelPageDraws++ : Gs.pageDraws++)
    }

    function Es() {
      Ys() && Gs.workerDraws++
    }

    function qs() {
      Ys() && Gs.workerAskedMs < 0 && (Gs.workerAskedMs = performance.now())
    }

    function Ns() {
      Ys() && Gs.workerStartedMs < 0 && (Gs.workerStartedMs = performance.now())
    }
    let Ks = null;

    function ws() {
      return Ks
    }

    function Ls() {
      return {
        ...Gs
      }
    }
    Bs.k.subscribe("gameJoined", (() => {
      Ys() && (Gs.maxMs = 0, Ks = {
        atJoin: Ls(),
        joinedMs: performance.now()
      })
    }))
  },
  39564: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Hs,
      h: () => vs,
      j: () => es,
      n: () => us,
      q: () => Rs
    });
    var fs = xs(910),
      Bs = xs(117);
    const Gs = new(xs(39095).e)(new URL(xs.p + xs.u(3), xs.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Ys = xs(1176),
      Xs = xs(2718),
      rs = xs(36494);
    const Es = 1e4,
      qs = 3e4;
    let Ns = null,
      Ks = null,
      ws = null,
      Ls = !1,
      Vs = 0;
    const Fs = new Map;
    let is = null;
    const Os = new Map,
      ps = new Map;

    function us(ss) {
      const ds = new Promise(((ds, xs) => {
        const fs = new Image;
        fs.crossOrigin = "anonymous", fs.fetchPriority = "high", fs.onload = () => {
          ds(fs)
        }, fs.onerror = () => {
          xs(new Error(`A block icon's texture did not load: ${ss.slice(0,100)}`))
        }, fs.src = ss
      }));
      return (0, Xs.g)(ds)
    }

    function gs(ss) {
      var ds, xs;
      Ls || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ss}`), Ls = !0, null === (ds = Ns) || void 0 === ds || ds.terminate(), Ns = null, Ks = null, Os.clear(), ps.clear();
      for (const fs of Fs.values()) fs(null);
      Fs.clear(), null === (xs = is) || void 0 === xs || xs()
    }

    function es() {
      return null !== Ks
    }

    function Rs() {
      return (0, rs.i)(), ws ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === fs.d.ios_icon_worker_v1 && (0, Bs.isWebKit)()) return;
        try {
          Ns = await async function() {
            return await Gs.ready(), Gs.start()
          }()
        } catch (Xs) {
          return void gs(`did not start (${String(Xs)})`)
        }
        let ss = () => {};
        const ds = new Promise((ds => {
          ss = ds
        }));
        Ns.onmessage = ds => {
          let {
            data: xs
          } = ds;
          if ("started" === xs.type) Ks = Ns, (0, rs.j)(), ss();
          else if ("failed" === xs.type) gs(`failed a draw (${xs.message})`);
          else {
            var fs;
            const ss = Fs.get(xs.id);
            ss && ((0, rs.o)(), ss(xs.url), Fs.delete(xs.id)), null === (fs = is) || void 0 === fs || fs()
          }
        }, Ns.onerror = ds => {
          ds.preventDefault(), gs(`stopped (${ds.message||"its script did not load or run"})`), ss()
        };
        const xs = `did not start in ${qs/1e3} s`;
        await (0, Ys.j)(ds, qs, xs).catch((() => {
          gs(xs)
        }))
      }(), ws
    }

    function Ss() {
      if (null !== is || 0 === Fs.size) return;
      const ss = new Promise((ss => {
          is = ss
        })),
        ds = `did not answer in ${Es/1e3} s`;
      (0, Ys.j)(ss, Es, ds).then((() => {
        is = null, Ss()
      }), (() => {
        is = null, gs(ds)
      }))
    }

    function bs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      ss.postMessage(ds, xs)
    }

    function Ws(ss, ds, xs, fs) {
      let Bs = ds.get(xs);
      return void 0 === Bs && (Bs = fs().then((async ds => {
        let {
          image: xs,
          request: fs
        } = ds;
        try {
          const ds = await createImageBitmap(xs);
          bs(ss, fs(ds), [ds])
        } catch (Bs) {
          gs(`could not take an image (${String(Bs)})`)
        }
      })), Bs.catch((() => {
        ds.get(xs) === Bs && ds.delete(xs)
      })), ds.set(xs, Bs)), Bs
    }
    async function cs(ss, ds) {
      Rs();
      const xs = Ks;
      if (null === xs) return null;
      if (await ss(xs), Ks !== xs) return null;
      const fs = ++Vs;
      return new Promise((ss => {
        Fs.set(fs, ss), bs(xs, ds(fs)), Ss()
      }))
    }

    function Hs(ss, ds, xs) {
      return cs((ds => Promise.all([ss.top, ss.left, ss.right].map((ss => function(ss, ds) {
        return Ws(ss, Os, ds, (async () => ({
          image: await us(ds),
          request: ss => ({
            type: "texture",
            url: ds,
            bitmap: ss
          })
        })))
      }(ds, ss))))), (fs => ({
        type: "draw",
        id: fs,
        ...ss,
        size: ds,
        outlineWidth: xs
      })))
    }

    function vs(ss, ds, xs, fs) {
      return cs((xs => function(ss, ds, xs) {
        return Ws(ss, ps, ds, (async () => {
          const {
            texture: ss,
            ...fs
          } = await xs();
          return {
            image: await us(ss),
            request: ss => ({
              type: "model",
              name: ds,
              bitmap: ss,
              geometry: fs
            })
          }
        }))
      }(xs, ss, ds)), (ds => ({
        type: "drawModel",
        id: ds,
        name: ss,
        size: xs,
        outlineWidth: fs
      })))
    }
  },
  39559: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs,
      f: () => rs,
      g: () => Ys,
      j: () => Ks,
      n: () => Es
    });
    const fs = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      Bs = .6,
      Gs = {
        width: 2 * fs.across,
        height: 2 * fs.down + fs.up
      };

    function Ys(ss, ds) {
      const xs = ds > 0 ? ds + 1 : 0,
        Ys = ss * Bs - ds / fs.across;
      return Math.max(0, Math.min(Ys, (ss - 2 * xs) / Gs.height))
    }
    const Xs = [15, 15, 15],
      rs = {
        top: 1,
        left: .85,
        right: .7
      };

    function Es(ss, ds, xs, fs) {
      const {
        vertices: Bs,
        uvs: Xs,
        indices: rs,
        shades: Es
      } = ss, qs = function(ss, ds) {
        const xs = Ys(ss, ds),
          fs = Gs.width * xs,
          Bs = Gs.height * xs;
        return {
          left: (ss - fs) / 2,
          top: (ss - Bs) / 2,
          width: fs,
          height: Bs
        }
      }(xs, fs), Ns = new Float32Array(Bs.length);
      for (let Gs = 0; Gs < Bs.length; Gs += 3) Ns[Gs] = qs.left + Bs[Gs] * qs.width, Ns[Gs + 1] = qs.top + Bs[Gs + 1] * qs.height, Ns[Gs + 2] = Bs[Gs + 2];
      const ws = new Float32Array(xs * xs).fill(-1 / 0),
        Ls = new Uint8ClampedArray(xs * xs * 4),
        Vs = 255 * ss.alphaCutoff;
      for (let Gs = 0; Gs < rs.length; Gs += 3) {
        const [ss, fs, Bs] = [rs[Gs], rs[Gs + 1], rs[Gs + 2]], [Ys, qs, Ks] = [3 * ss, 3 * fs, 3 * Bs], [Fs, is, Os, ps, us, gs] = [Ns[Ys], Ns[Ys + 1], Ns[qs], Ns[qs + 1], Ns[Ks], Ns[Ks + 1]], es = (Os - Fs) * (gs - is) - (us - Fs) * (ps - is);
        if (Math.abs(es) < 1e-9) continue;
        const Rs = Es[Gs / 3],
          [Ss, bs, Ws, cs, Hs, vs] = [Xs[2 * ss], Xs[2 * ss + 1], Xs[2 * fs], Xs[2 * fs + 1], Xs[2 * Bs], Xs[2 * Bs + 1]],
          Us = Math.max(0, Math.floor(Math.min(Fs, Os, us))),
          Ts = Math.min(xs - 1, Math.ceil(Math.max(Fs, Os, us))),
          ys = Math.max(0, Math.floor(Math.min(is, ps, gs))),
          Zs = Math.min(xs - 1, Math.ceil(Math.max(is, ps, gs)));
        for (let Gs = ys; Gs <= Zs; Gs++)
          for (let ss = Us; ss <= Ts; ss++) {
            const [fs, Bs] = [ss + .5, Gs + .5], Xs = ((fs - Fs) * (gs - is) - (us - Fs) * (Bs - is)) / es, rs = ((Os - Fs) * (Bs - is) - (fs - Fs) * (ps - is)) / es, Es = 1 - Xs - rs;
            if (Es < 0 || Xs < 0 || rs < 0) continue;
            const Us = Es * Ns[Ys + 2] + Xs * Ns[qs + 2] + rs * Ns[Ks + 2],
              Ts = Gs * xs + ss;
            if (Us <= ws[Ts]) continue;
            const ys = Math.max(0, Math.min(ds.width - 1, Math.floor((Es * Ss + Xs * Ws + rs * Hs) * ds.width))),
              Zs = 4 * (Math.max(0, Math.min(ds.height - 1, Math.floor((Es * bs + Xs * cs + rs * vs) * ds.height))) * ds.width + ys);
            ds.pixels[Zs + 3] < Vs || (ws[Ts] = Us, Ls[4 * Ts] = ds.pixels[Zs] * Rs, Ls[4 * Ts + 1] = ds.pixels[Zs + 1] * Rs, Ls[4 * Ts + 2] = ds.pixels[Zs + 2] * Rs, Ls[4 * Ts + 3] = 255)
          }
      }
      return Ks(Ls, xs, fs), Ls
    }
    let qs = NaN,
      Ns = new Int32Array(0);

    function Ks(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ds => 0 !== ss[4 * ds + 3];
      const Bs = new Uint8Array(ds * ds);
      for (let Xs = 0; Xs < ds * ds; Xs++) Bs[Xs] = fs(Xs) ? 1 : 0;
      const Gs = (ss, xs) => ss >= 0 && xs >= 0 && ss < ds && xs < ds && 0 === Bs[xs * ds + ss],
        Ys = new Float32Array(ds * ds).fill(1 / 0),
        rs = function(ss) {
          if (ss !== qs) {
            const ds = Math.ceil(ss + 1),
              xs = [];
            for (let fs = -ds; fs <= ds; fs++)
              for (let Bs = -ds; Bs <= ds; Bs++) {
                const ds = Bs * Bs + fs * fs;
                ds > 0 && ds < (ss + 1) ** 2 && xs.push(Bs, fs, ds)
              }
            qs = ss, Ns = Int32Array.from(xs)
          }
          return Ns
        }(xs);
      for (let Xs = 0; Xs < ds; Xs++)
        for (let ss = 0; ss < ds; ss++) {
          if (1 === Bs[Xs * ds + ss] && (Gs(ss - 1, Xs) || Gs(ss + 1, Xs) || Gs(ss, Xs - 1) || Gs(ss, Xs + 1)))
            for (let xs = 0; xs < rs.length; xs += 3) {
              const fs = ss + rs[xs],
                Bs = Xs + rs[xs + 1];
              if (fs >= 0 && Bs >= 0 && fs < ds && Bs < ds) {
                const ss = Bs * ds + fs;
                Ys[ss] = Math.min(Ys[ss], rs[xs + 2])
              }
            }
        }
      for (let Es = 0; Es < ds * ds; Es++) 1 !== Bs[Es] && Ys[Es] !== 1 / 0 && (ss.set(Xs, 4 * Es), ss[4 * Es + 3] = Math.round(255 * Math.min(1, xs + 1 - Math.sqrt(Ys[Es]))))
    }
  },
  39095: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Bs
    });
    const fs = {
      wait: function(ss) {
        return new Promise((ds => {
          setTimeout(ds, ss)
        }))
      },
      stallMs: 2e4
    };
    class Bs {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fs;
        this.url = ss, this.options = ds, this.timing = xs, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ss
      }
      ready() {
        if (null === this.fetched) {
          const ss = new AbortController;
          this.fetchAbort = ss, this.fetched = this.fetchWithRetries(ss.signal).then((ds => (this.fetchAbort === ss && (this.fetchAbort = null), ds)))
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
        for (let ds = 0;; ds++) {
          const xs = new URL(this.url);
          if (ds > 0 && xs.searchParams.set("cache-bust", `${Date.now()}-${ds}`), await this.fetchWhole(xs, ss)) return this.scriptUrl = xs, !0;
          if (ds >= 3 || ss.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** ds), ss.aborted) return !1
        }
      }
      async fetchWhole(ss, ds) {
        const xs = new AbortController;
        let fs;
        const Bs = () => {
            clearTimeout(fs), fs = setTimeout((() => {
              xs.abort()
            }), this.timing.stallMs)
          },
          Gs = () => {
            xs.abort()
          };
        ds.addEventListener("abort", Gs, {
          once: !0
        }), Bs();
        try {
          var Ys;
          const ds = await fetch(ss, {
            signal: xs.signal
          });
          if (!ds.ok) return !1;
          const fs = null === (Ys = ds.body) || void 0 === Ys ? void 0 : Ys.getReader();
          if (!fs) return !1;
          for (;;) {
            const {
              done: ss
            } = await fs.read();
            if (ss) return !0;
            Bs()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(fs), ds.removeEventListener("abort", Gs)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);