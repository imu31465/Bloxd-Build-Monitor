export const id = 2;
export const ids = [2];
export const modules = {
  39474: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      drawBlockIcon: () => Xs,
      drawBlockIconUrl: () => As,
      getDrawnBlockIcon: () => ws,
      resetBlockIconDrawingForTests: () => Hs
    });
    var ks = ts(39478);
    const os = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      Es = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      Ps = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const Os = 1e-6;

    function zs(ss, Cs, ts, ks) {
      let {
        origin: os,
        across: Es,
        down: Ps,
        texture: zs,
        rect: [hs, ps, xs, Ds],
        shade: qs
      } = ks;
      const fs = Es.x * Ps.y - Es.y * Ps.x;
      if (Math.abs(fs) < 1e-9) return;
      const Hs = [os.x, os.x + Es.x, os.x + Ps.x, os.x + Es.x + Ps.x],
        Ts = [os.y, os.y + Es.y, os.y + Ps.y, os.y + Es.y + Ps.y],
        Ms = Math.max(0, Math.floor(Math.min(...Hs))),
        ws = Math.min(ts - 1, Math.ceil(Math.max(...Hs))),
        Xs = Math.max(0, Math.floor(Math.min(...Ts))),
        As = Math.min(ts - 1, Math.ceil(Math.max(...Ts)));
      for (let Ss = Xs; Ss <= As; Ss++)
        for (let ks = Ms; ks <= ws; ks++) {
          const Hs = ks + .5 - os.x,
            Ts = Ss + .5 - os.y,
            Ms = (Hs * Ps.y - Ts * Ps.x) / fs,
            ws = (Es.x * Ts - Es.y * Hs) / fs;
          if (Ms < -Os || Ms > 1 + Os || ws < -Os || ws > 1 + Os) continue;
          const Xs = Ss * ts + ks;
          Cs[Xs] = 1;
          const As = hs + Math.min(Math.max(Ms, 0), 1) * (xs - hs),
            us = ps + Math.min(Math.max(ws, 0), 1) * (Ds - ps),
            ns = Math.min(zs.width - 1, Math.floor(As * zs.width)),
            vs = 4 * (Math.min(zs.height - 1, Math.floor(us * zs.height)) * zs.width + ns),
            ls = zs.pixels[vs + 3] / 255;
          if (0 === ls) continue;
          const Vs = 4 * Xs,
            Gs = ss[Vs + 3] / 255 * (1 - ls),
            as = ls + Gs;
          for (let Cs = 0; Cs < 3; Cs++) ss[Vs + Cs] = (zs.pixels[vs + Cs] * qs * ls + ss[Vs + Cs] * Gs) / as;
          ss[Vs + 3] = 255 * as
        }
    }
    var hs = ts(39482),
      ps = ts(36343);
    const xs = new Map,
      Ds = new Map,
      qs = new Map,
      fs = new Map;

    function Hs() {
      xs.clear(), Ds.clear(), qs.clear(), fs.clear()
    }

    function Ts(ss, Cs, ts) {
      return `${Cs}|${ts}|${ss}`
    }

    function Ms(ss, Cs, ts) {
      let ks = ss.get(Cs);
      return void 0 === ks && (ks = ts().catch((ts => {
        throw ss.delete(Cs), ts
      })), ss.set(Cs, ks)), ks
    }

    function ws(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Ds.get(Ts(ss, Cs, ts))
    }

    function Xs(ss, Cs, ts, ks) {
      const os = Ts(ss, Cs, ts);
      return Ms(xs, os, (async () => {
        const Es = await Ss(ks(ss), Cs, ts);
        return Ds.set(os, Es), Es
      }))
    }

    function As(ss, Cs, ts, ks) {
      return Ms(qs, Ts(ss, Cs, ts), (async () => {
        const os = ks(ss),
          Es = await (0, hs.e)(os, Cs, ts);
        if (null !== Es) return Es;
        const Ps = await Ss(os, Cs, ts);
        return (0, ps.n)("encodeMs", (() => Ps.toDataURL()))
      }))
    }
    async function Ss(ss, Cs, ts) {
      let {
        top: Os,
        left: hs,
        right: xs,
        itemType: Ds
      } = ss;
      const [qs, fs, Hs] = await Promise.all([us(Os), us(hs), us(xs)]);
      return (0, ps.l)(!1), (0, ps.n)("rasterMs", (() => {
        const ss = function(ss, Cs, ts, os) {
            const Es = (0, ks.i)(ts, os),
              Ps = Es * ks.d.across,
              Os = Es * ks.d.down,
              hs = Es * ks.d.up,
              ps = Math.max(...Cs.boxes.map((ss => ss[4]))),
              xs = ts / 2,
              Ds = Os + (ts - Os - Os - ps * hs) / 2,
              qs = (ss, Cs, ts) => ({
                x: xs + (ss - ts) * Ps,
                y: Ds - Os + (ss + ts) * Os + (ps - Cs) * hs
              }),
              fs = (ss, ts, ks, os, Es, Ps) => ({
                origin: ss,
                across: {
                  x: ts.x - ss.x,
                  y: ts.y - ss.y
                },
                down: {
                  x: ks.x - ss.x,
                  y: ks.y - ss.y
                },
                texture: os,
                rect: Cs.cropFaces ? Es : [0, 0, 1, 1],
                shade: Ps
              }),
              Hs = new Uint8ClampedArray(ts * ts * 4),
              Ts = new Uint8Array(ts * ts),
              Ms = ks.f;
            for (const [ks, ws, Xs, As, Ss, us] of Cs.boxes) {
              const Cs = fs(qs(As, Ss, us), qs(As, Ss, Xs), qs(As, ws, us), ss.right, [1 - us, 1 - Ss, 1 - Xs, 1 - ws], Ms.right),
                os = fs(qs(ks, Ss, us), qs(As, Ss, us), qs(ks, ws, us), ss.left, [ks, 1 - Ss, As, 1 - ws], Ms.left),
                Es = fs(qs(ks, Ss, Xs), qs(As, Ss, Xs), qs(ks, Ss, us), ss.top, [ks, Xs, As, us], Ms.top);
              for (const ss of [Cs, os, Es]) zs(Hs, Ts, ts, ss)
            }
            return (0, ks.l)(Hs, ts, os, (ss => 1 === Ts[ss])), Hs
          }({
            top: qs,
            left: fs,
            right: Hs
          }, function(ss) {
            return "SlabBlock" === ss ? Es : "StairsBlock" === ss ? Ps : os
          }(Ds), Cs, ts),
          Os = document.createElement("canvas");
        Os.width = Cs, Os.height = Cs;
        const hs = Os.getContext("2d", {
          willReadFrequently: !0
        });
        if (!hs) throw new Error("Failed to get 2D context");
        return hs.putImageData(new ImageData(ss, Cs, Cs), 0, 0), Os
      }))
    }

    function us(ss) {
      return Ms(fs, ss, (async () => {
        const Cs = await (0, hs.k)(ss);
        return (0, ps.n)("textureMs", (() => {
          const ss = document.createElement("canvas");
          ss.width = Cs.width, ss.height = Cs.height;
          const ts = ss.getContext("2d", {
            willReadFrequently: !0
          });
          if (!ts) throw new Error("Failed to get 2D context");
          return ts.drawImage(Cs, 0, 0), {
            width: Cs.width,
            height: Cs.height,
            pixels: ts.getImageData(0, 0, Cs.width, Cs.height).data
          }
        }))
      }))
    }
  },
  36343: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => fs,
      d: () => qs,
      h: () => ps,
      j: () => xs,
      l: () => zs,
      m: () => hs,
      n: () => Os
    });
    var ks = ts(4391),
      os = ts(14);
    const Es = {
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

    function Ps() {
      return (0, ks.p)("frame")
    }

    function Os(ss, Cs) {
      if (!Ps()) return Cs();
      const ts = performance.now();
      try {
        return Cs()
      } finally {
        const Cs = performance.now() - ts;
        Es[ss] += Cs, Es.maxMs = Math.max(Es.maxMs, Cs)
      }
    }

    function zs(ss) {
      Ps() && (ss ? Es.modelPageDraws++ : Es.pageDraws++)
    }

    function hs() {
      Ps() && Es.workerDraws++
    }

    function ps() {
      Ps() && Es.workerAskedMs < 0 && (Es.workerAskedMs = performance.now())
    }

    function xs() {
      Ps() && Es.workerStartedMs < 0 && (Es.workerStartedMs = performance.now())
    }
    let Ds = null;

    function qs() {
      return Ds
    }

    function fs() {
      return {
        ...Es
      }
    }
    os.j.subscribe("gameJoined", (() => {
      Ps() && (Es.maxMs = 0, Ds = {
        atJoin: fs(),
        joinedMs: performance.now()
      })
    }))
  },
  39482: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => as,
      g: () => Fs,
      h: () => us,
      k: () => As,
      l: () => ns
    });
    var ks = ts(881),
      os = ts(91);
    const Es = new(ts(39039).d)(new URL(ts.p + ts.u(3), ts.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Ps = ts(1170),
      Os = ts(2717),
      zs = ts(36343);
    const hs = 1e4,
      ps = 3e4;
    let xs = null,
      Ds = null,
      qs = null,
      fs = !1,
      Hs = 0;
    const Ts = new Map;
    let Ms = null;
    const ws = new Map,
      Xs = new Map;

    function As(ss) {
      const Cs = new Promise(((Cs, ts) => {
        const ks = new Image;
        ks.crossOrigin = "anonymous", ks.fetchPriority = "high", ks.onload = () => {
          Cs(ks)
        }, ks.onerror = () => {
          ts(new Error(`A block icon's texture did not load: ${ss.slice(0,100)}`))
        }, ks.src = ss
      }));
      return (0, Os.h)(Cs)
    }

    function Ss(ss) {
      var Cs, ts;
      fs || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ss}`), fs = !0, null === (Cs = xs) || void 0 === Cs || Cs.terminate(), xs = null, Ds = null, ws.clear(), Xs.clear();
      for (const ks of Ts.values()) ks(null);
      Ts.clear(), null === (ts = Ms) || void 0 === ts || ts()
    }

    function us() {
      return null !== Ds
    }

    function ns() {
      return (0, zs.h)(), qs ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === ks.b.ios_icon_worker_v1 && (0, os.isWebKit)()) return;
        try {
          xs = await async function() {
            return await Es.ready(), Es.start()
          }()
        } catch (Os) {
          return void Ss(`did not start (${String(Os)})`)
        }
        let ss = () => {};
        const Cs = new Promise((Cs => {
          ss = Cs
        }));
        xs.onmessage = Cs => {
          let {
            data: ts
          } = Cs;
          if ("started" === ts.type) Ds = xs, (0, zs.j)(), ss();
          else if ("failed" === ts.type) Ss(`failed a draw (${ts.message})`);
          else {
            var ks;
            const ss = Ts.get(ts.id);
            ss && ((0, zs.m)(), ss(ts.url), Ts.delete(ts.id)), null === (ks = Ms) || void 0 === ks || ks()
          }
        }, xs.onerror = Cs => {
          Cs.preventDefault(), Ss(`stopped (${Cs.message||"its script did not load or run"})`), ss()
        };
        const ts = `did not start in ${ps/1e3} s`;
        await (0, Ps.k)(Cs, ps, ts).catch((() => {
          Ss(ts)
        }))
      }(), qs
    }

    function vs() {
      if (null !== Ms || 0 === Ts.size) return;
      const ss = new Promise((ss => {
          Ms = ss
        })),
        Cs = `did not answer in ${hs/1e3} s`;
      (0, Ps.k)(ss, hs, Cs).then((() => {
        Ms = null, vs()
      }), (() => {
        Ms = null, Ss(Cs)
      }))
    }

    function ls(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      ss.postMessage(Cs, ts)
    }

    function Vs(ss, Cs, ts, ks) {
      let os = Cs.get(ts);
      return void 0 === os && (os = ks().then((async Cs => {
        let {
          image: ts,
          request: ks
        } = Cs;
        try {
          const Cs = await createImageBitmap(ts);
          ls(ss, ks(Cs), [Cs])
        } catch (os) {
          Ss(`could not take an image (${String(os)})`)
        }
      })), os.catch((() => {
        Cs.get(ts) === os && Cs.delete(ts)
      })), Cs.set(ts, os)), os
    }
    async function Gs(ss, Cs) {
      ns();
      const ts = Ds;
      if (null === ts) return null;
      if (await ss(ts), Ds !== ts) return null;
      const ks = ++Hs;
      return new Promise((ss => {
        Ts.set(ks, ss), ls(ts, Cs(ks)), vs()
      }))
    }

    function as(ss, Cs, ts) {
      return Gs((Cs => Promise.all([ss.top, ss.left, ss.right].map((ss => function(ss, Cs) {
        return Vs(ss, ws, Cs, (async () => ({
          image: await As(Cs),
          request: ss => ({
            type: "texture",
            url: Cs,
            bitmap: ss
          })
        })))
      }(Cs, ss))))), (ks => ({
        type: "draw",
        id: ks,
        ...ss,
        size: Cs,
        outlineWidth: ts
      })))
    }

    function Fs(ss, Cs, ts, ks) {
      return Gs((ts => function(ss, Cs, ts) {
        return Vs(ss, Xs, Cs, (async () => {
          const {
            texture: ss,
            ...ks
          } = await ts();
          return {
            image: await As(ss),
            request: ss => ({
              type: "model",
              name: Cs,
              bitmap: ss,
              geometry: ks
            })
          }
        }))
      }(ts, ss, Cs)), (Cs => ({
        type: "drawModel",
        id: Cs,
        name: ss,
        size: ts,
        outlineWidth: ks
      })))
    }
  },
  39478: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks,
      f: () => zs,
      i: () => Ps,
      l: () => Ds,
      n: () => hs
    });
    const ks = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      os = .6,
      Es = {
        width: 2 * ks.across,
        height: 2 * ks.down + ks.up
      };

    function Ps(ss, Cs) {
      const ts = Cs > 0 ? Cs + 1 : 0,
        Ps = ss * os - Cs / ks.across;
      return Math.max(0, Math.min(Ps, (ss - 2 * ts) / Es.height))
    }
    const Os = [15, 15, 15],
      zs = {
        top: 1,
        left: .85,
        right: .7
      };

    function hs(ss, Cs, ts, ks) {
      const {
        vertices: os,
        uvs: Os,
        indices: zs,
        shades: hs
      } = ss, ps = function(ss, Cs) {
        const ts = Ps(ss, Cs),
          ks = Es.width * ts,
          os = Es.height * ts;
        return {
          left: (ss - ks) / 2,
          top: (ss - os) / 2,
          width: ks,
          height: os
        }
      }(ts, ks), xs = new Float32Array(os.length);
      for (let Es = 0; Es < os.length; Es += 3) xs[Es] = ps.left + os[Es] * ps.width, xs[Es + 1] = ps.top + os[Es + 1] * ps.height, xs[Es + 2] = os[Es + 2];
      const qs = new Float32Array(ts * ts).fill(-1 / 0),
        fs = new Uint8ClampedArray(ts * ts * 4),
        Hs = 255 * ss.alphaCutoff;
      for (let Es = 0; Es < zs.length; Es += 3) {
        const [ss, ks, os] = [zs[Es], zs[Es + 1], zs[Es + 2]], [Ps, ps, Ds] = [3 * ss, 3 * ks, 3 * os], [Ts, Ms, ws, Xs, As, Ss] = [xs[Ps], xs[Ps + 1], xs[ps], xs[ps + 1], xs[Ds], xs[Ds + 1]], us = (ws - Ts) * (Ss - Ms) - (As - Ts) * (Xs - Ms);
        if (Math.abs(us) < 1e-9) continue;
        const ns = hs[Es / 3],
          [vs, ls, Vs, Gs, as, Fs] = [Os[2 * ss], Os[2 * ss + 1], Os[2 * ks], Os[2 * ks + 1], Os[2 * os], Os[2 * os + 1]],
          Bs = Math.max(0, Math.floor(Math.min(Ts, ws, As))),
          bs = Math.min(ts - 1, Math.ceil(Math.max(Ts, ws, As))),
          cs = Math.max(0, Math.floor(Math.min(Ms, Xs, Ss))),
          Ks = Math.min(ts - 1, Math.ceil(Math.max(Ms, Xs, Ss)));
        for (let Es = cs; Es <= Ks; Es++)
          for (let ss = Bs; ss <= bs; ss++) {
            const [ks, os] = [ss + .5, Es + .5], Os = ((ks - Ts) * (Ss - Ms) - (As - Ts) * (os - Ms)) / us, zs = ((ws - Ts) * (os - Ms) - (ks - Ts) * (Xs - Ms)) / us, hs = 1 - Os - zs;
            if (hs < 0 || Os < 0 || zs < 0) continue;
            const Bs = hs * xs[Ps + 2] + Os * xs[ps + 2] + zs * xs[Ds + 2],
              bs = Es * ts + ss;
            if (Bs <= qs[bs]) continue;
            const cs = Math.max(0, Math.min(Cs.width - 1, Math.floor((hs * vs + Os * Vs + zs * as) * Cs.width))),
              Ks = 4 * (Math.max(0, Math.min(Cs.height - 1, Math.floor((hs * ls + Os * Gs + zs * Fs) * Cs.height))) * Cs.width + cs);
            Cs.pixels[Ks + 3] < Hs || (qs[bs] = Bs, fs[4 * bs] = Cs.pixels[Ks] * ns, fs[4 * bs + 1] = Cs.pixels[Ks + 1] * ns, fs[4 * bs + 2] = Cs.pixels[Ks + 2] * ns, fs[4 * bs + 3] = 255)
          }
      }
      return Ds(fs, ts, ks), fs
    }
    let ps = NaN,
      xs = new Int32Array(0);

    function Ds(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Cs => 0 !== ss[4 * Cs + 3];
      const os = new Uint8Array(Cs * Cs);
      for (let Os = 0; Os < Cs * Cs; Os++) os[Os] = ks(Os) ? 1 : 0;
      const Es = (ss, ts) => ss >= 0 && ts >= 0 && ss < Cs && ts < Cs && 0 === os[ts * Cs + ss],
        Ps = new Float32Array(Cs * Cs).fill(1 / 0),
        zs = function(ss) {
          if (ss !== ps) {
            const Cs = Math.ceil(ss + 1),
              ts = [];
            for (let ks = -Cs; ks <= Cs; ks++)
              for (let os = -Cs; os <= Cs; os++) {
                const Cs = os * os + ks * ks;
                Cs > 0 && Cs < (ss + 1) ** 2 && ts.push(os, ks, Cs)
              }
            ps = ss, xs = Int32Array.from(ts)
          }
          return xs
        }(ts);
      for (let Os = 0; Os < Cs; Os++)
        for (let ss = 0; ss < Cs; ss++) {
          if (1 === os[Os * Cs + ss] && (Es(ss - 1, Os) || Es(ss + 1, Os) || Es(ss, Os - 1) || Es(ss, Os + 1)))
            for (let ts = 0; ts < zs.length; ts += 3) {
              const ks = ss + zs[ts],
                os = Os + zs[ts + 1];
              if (ks >= 0 && os >= 0 && ks < Cs && os < Cs) {
                const ss = os * Cs + ks;
                Ps[ss] = Math.min(Ps[ss], zs[ts + 2])
              }
            }
        }
      for (let hs = 0; hs < Cs * Cs; hs++) 1 !== os[hs] && Ps[hs] !== 1 / 0 && (ss.set(Os, 4 * hs), ss[4 * hs + 3] = Math.round(255 * Math.min(1, ts + 1 - Math.sqrt(Ps[hs]))))
    }
  },
  39039: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os
    });
    const ks = {
      wait: function(ss) {
        return new Promise((Cs => {
          setTimeout(Cs, ss)
        }))
      },
      stallMs: 2e4
    };
    class os {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ks;
        this.url = ss, this.options = Cs, this.timing = ts, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ss
      }
      ready() {
        if (null === this.fetched) {
          const ss = new AbortController;
          this.fetchAbort = ss, this.fetched = this.fetchWithRetries(ss.signal).then((Cs => (this.fetchAbort === ss && (this.fetchAbort = null), Cs)))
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
        for (let Cs = 0;; Cs++) {
          const ts = new URL(this.url);
          if (Cs > 0 && ts.searchParams.set("cache-bust", `${Date.now()}-${Cs}`), await this.fetchWhole(ts, ss)) return this.scriptUrl = ts, !0;
          if (Cs >= 3 || ss.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Cs), ss.aborted) return !1
        }
      }
      async fetchWhole(ss, Cs) {
        const ts = new AbortController;
        let ks;
        const os = () => {
            clearTimeout(ks), ks = setTimeout((() => {
              ts.abort()
            }), this.timing.stallMs)
          },
          Es = () => {
            ts.abort()
          };
        Cs.addEventListener("abort", Es, {
          once: !0
        }), os();
        try {
          var Ps;
          const Cs = await fetch(ss, {
            signal: ts.signal
          });
          if (!Cs.ok) return !1;
          const ks = null === (Ps = Cs.body) || void 0 === Ps ? void 0 : Ps.getReader();
          if (!ks) return !1;
          for (;;) {
            const {
              done: ss
            } = await ks.read();
            if (ss) return !0;
            os()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(ks), Cs.removeEventListener("abort", Es)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);