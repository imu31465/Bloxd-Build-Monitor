export const id = 2;
export const ids = [2];
export const modules = {
  38497: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      drawBlockIcon: () => ns,
      drawBlockIconUrl: () => Ns,
      getDrawnBlockIcon: () => es,
      resetBlockIconDrawingForTests: () => As
    });
    var Ts = fs(38499);
    const ws = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      Ds = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      Ks = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const ls = 1e-6;

    function Fs(ss, Qs, fs, Ts) {
      let {
        origin: ws,
        across: Ds,
        down: Ks,
        texture: Fs,
        rect: [vs, Us, Hs, as],
        shade: Bs
      } = Ts;
      const Os = Ds.x * Ks.y - Ds.y * Ks.x;
      if (Math.abs(Os) < 1e-9) return;
      const As = [ws.x, ws.x + Ds.x, ws.x + Ks.x, ws.x + Ds.x + Ks.x],
        Ms = [ws.y, ws.y + Ds.y, ws.y + Ks.y, ws.y + Ds.y + Ks.y],
        ys = Math.max(0, Math.floor(Math.min(...As))),
        es = Math.min(fs - 1, Math.ceil(Math.max(...As))),
        ns = Math.max(0, Math.floor(Math.min(...Ms))),
        Ns = Math.min(fs - 1, Math.ceil(Math.max(...Ms)));
      for (let cs = ns; cs <= Ns; cs++)
        for (let Ts = ys; Ts <= es; Ts++) {
          const As = Ts + .5 - ws.x,
            Ms = cs + .5 - ws.y,
            ys = (As * Ks.y - Ms * Ks.x) / Os,
            es = (Ds.x * Ms - Ds.y * As) / Os;
          if (ys < -ls || ys > 1 + ls || es < -ls || es > 1 + ls) continue;
          const ns = cs * fs + Ts;
          Qs[ns] = 1;
          const Ns = vs + Math.min(Math.max(ys, 0), 1) * (Hs - vs),
            Gs = Us + Math.min(Math.max(es, 0), 1) * (as - Us),
            Cs = Math.min(Fs.width - 1, Math.floor(Ns * Fs.width)),
            ks = 4 * (Math.min(Fs.height - 1, Math.floor(Gs * Fs.height)) * Fs.width + Cs),
            hs = Fs.pixels[ks + 3] / 255;
          if (0 === hs) continue;
          const Zs = 4 * ns,
            Ls = ss[Zs + 3] / 255 * (1 - hs),
            ds = hs + Ls;
          for (let Qs = 0; Qs < 3; Qs++) ss[Zs + Qs] = (Fs.pixels[ks + Qs] * Bs * hs + ss[Zs + Qs] * Ls) / ds;
          ss[Zs + 3] = 255 * ds
        }
    }
    var vs = fs(38507),
      Us = fs(35571);
    const Hs = new Map,
      as = new Map,
      Bs = new Map,
      Os = new Map;

    function As() {
      Hs.clear(), as.clear(), Bs.clear(), Os.clear()
    }

    function Ms(ss, Qs, fs) {
      return `${Qs}|${fs}|${ss}`
    }

    function ys(ss, Qs, fs) {
      let Ts = ss.get(Qs);
      return void 0 === Ts && (Ts = fs().catch((fs => {
        throw ss.delete(Qs), fs
      })), ss.set(Qs, Ts)), Ts
    }

    function es(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return as.get(Ms(ss, Qs, fs))
    }

    function ns(ss, Qs, fs, Ts) {
      const ws = Ms(ss, Qs, fs);
      return ys(Hs, ws, (async () => {
        const Ds = await cs(Ts(ss), Qs, fs);
        return as.set(ws, Ds), Ds
      }))
    }

    function Ns(ss, Qs, fs, Ts) {
      return ys(Bs, Ms(ss, Qs, fs), (async () => {
        const ws = Ts(ss),
          Ds = await (0, vs.d)(ws, Qs, fs);
        if (null !== Ds) return Ds;
        const Ks = await cs(ws, Qs, fs);
        return (0, Us.r)("encodeMs", (() => Ks.toDataURL()))
      }))
    }
    async function cs(ss, Qs, fs) {
      let {
        top: ls,
        left: vs,
        right: Hs,
        itemType: as
      } = ss;
      const [Bs, Os, As] = await Promise.all([Gs(ls), Gs(vs), Gs(Hs)]);
      return (0, Us.m)(!1), (0, Us.r)("rasterMs", (() => {
        const ss = function(ss, Qs, fs, ws) {
            const Ds = (0, Ts.m)(fs, ws),
              Ks = Ds * Ts.e.across,
              ls = Ds * Ts.e.down,
              vs = Ds * Ts.e.up,
              Us = Math.max(...Qs.boxes.map((ss => ss[4]))),
              Hs = fs / 2,
              as = ls + (fs - ls - ls - Us * vs) / 2,
              Bs = (ss, Qs, fs) => ({
                x: Hs + (ss - fs) * Ks,
                y: as - ls + (ss + fs) * ls + (Us - Qs) * vs
              }),
              Os = (ss, fs, Ts, ws, Ds, Ks) => ({
                origin: ss,
                across: {
                  x: fs.x - ss.x,
                  y: fs.y - ss.y
                },
                down: {
                  x: Ts.x - ss.x,
                  y: Ts.y - ss.y
                },
                texture: ws,
                rect: Qs.cropFaces ? Ds : [0, 0, 1, 1],
                shade: Ks
              }),
              As = new Uint8ClampedArray(fs * fs * 4),
              Ms = new Uint8Array(fs * fs),
              ys = Ts.i;
            for (const [Ts, es, ns, Ns, cs, Gs] of Qs.boxes) {
              const Qs = Os(Bs(Ns, cs, Gs), Bs(Ns, cs, ns), Bs(Ns, es, Gs), ss.right, [1 - Gs, 1 - cs, 1 - ns, 1 - es], ys.right),
                ws = Os(Bs(Ts, cs, Gs), Bs(Ns, cs, Gs), Bs(Ts, es, Gs), ss.left, [Ts, 1 - cs, Ns, 1 - es], ys.left),
                Ds = Os(Bs(Ts, cs, ns), Bs(Ns, cs, ns), Bs(Ts, cs, Gs), ss.top, [Ts, ns, Ns, Gs], ys.top);
              for (const ss of [Qs, ws, Ds]) Fs(As, Ms, fs, ss)
            }
            return (0, Ts.n)(As, fs, ws, (ss => 1 === Ms[ss])), As
          }({
            top: Bs,
            left: Os,
            right: As
          }, function(ss) {
            return "SlabBlock" === ss ? Ds : "StairsBlock" === ss ? Ks : ws
          }(as), Qs, fs),
          ls = document.createElement("canvas");
        ls.width = Qs, ls.height = Qs;
        const vs = ls.getContext("2d", {
          willReadFrequently: !0
        });
        if (!vs) throw new Error("Failed to get 2D context");
        return vs.putImageData(new ImageData(ss, Qs, Qs), 0, 0), ls
      }))
    }

    function Gs(ss) {
      return ys(Os, ss, (async () => {
        const Qs = await (0, vs.m)(ss);
        return (0, Us.r)("textureMs", (() => {
          const ss = document.createElement("canvas");
          ss.width = Qs.width, ss.height = Qs.height;
          const fs = ss.getContext("2d", {
            willReadFrequently: !0
          });
          if (!fs) throw new Error("Failed to get 2D context");
          return fs.drawImage(Qs, 0, 0), {
            width: Qs.width,
            height: Qs.height,
            pixels: fs.getImageData(0, 0, Qs.width, Qs.height).data
          }
        }))
      }))
    }
  },
  35571: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Os,
      h: () => Bs,
      j: () => Us,
      k: () => Hs,
      m: () => Fs,
      o: () => vs,
      r: () => ls
    });
    var Ts = fs(4071),
      ws = fs(28);
    const Ds = {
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

    function Ks() {
      return (0, Ts.o)("frame")
    }

    function ls(ss, Qs) {
      if (!Ks()) return Qs();
      const fs = performance.now();
      try {
        return Qs()
      } finally {
        const Qs = performance.now() - fs;
        Ds[ss] += Qs, Ds.maxMs = Math.max(Ds.maxMs, Qs)
      }
    }

    function Fs(ss) {
      Ks() && (ss ? Ds.modelPageDraws++ : Ds.pageDraws++)
    }

    function vs() {
      Ks() && Ds.workerDraws++
    }

    function Us() {
      Ks() && Ds.workerAskedMs < 0 && (Ds.workerAskedMs = performance.now())
    }

    function Hs() {
      Ks() && Ds.workerStartedMs < 0 && (Ds.workerStartedMs = performance.now())
    }
    let as = null;

    function Bs() {
      return as
    }

    function Os() {
      return {
        ...Ds
      }
    }
    ws.k.subscribe("gameJoined", (() => {
      Ks() && (Ds.maxMs = 0, as = {
        atJoin: Os(),
        joinedMs: performance.now()
      })
    }))
  },
  38507: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ds,
      f: () => ts,
      j: () => Gs,
      m: () => Ns,
      q: () => Cs
    });
    var Ts = fs(272),
      ws = fs(101);
    const Ds = new(fs(38127).b)(new URL(fs.p + fs.u(3), fs.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Ks = fs(1814),
      ls = fs(2373),
      Fs = fs(35571);
    const vs = 1e4,
      Us = 3e4;
    let Hs = null,
      as = null,
      Bs = null,
      Os = !1,
      As = 0;
    const Ms = new Map;
    let ys = null;
    const es = new Map,
      ns = new Map;

    function Ns(ss) {
      const Qs = new Promise(((Qs, fs) => {
        const Ts = new Image;
        Ts.crossOrigin = "anonymous", Ts.fetchPriority = "high", Ts.onload = () => {
          Qs(Ts)
        }, Ts.onerror = () => {
          fs(new Error(`A block icon's texture did not load: ${ss.slice(0,100)}`))
        }, Ts.src = ss
      }));
      return (0, ls.g)(Qs)
    }

    function cs(ss) {
      var Qs, fs;
      Os || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ss}`), Os = !0, null === (Qs = Hs) || void 0 === Qs || Qs.terminate(), Hs = null, as = null, es.clear(), ns.clear();
      for (const Ts of Ms.values()) Ts(null);
      Ms.clear(), null === (fs = ys) || void 0 === fs || fs()
    }

    function Gs() {
      return null !== as
    }

    function Cs() {
      return (0, Fs.j)(), Bs ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === Ts.d.ios_icon_worker_v1 && (0, ws.isWebKit)()) return;
        try {
          Hs = await async function() {
            return await Ds.ready(), Ds.start()
          }()
        } catch (ls) {
          return void cs(`did not start (${String(ls)})`)
        }
        let ss = () => {};
        const Qs = new Promise((Qs => {
          ss = Qs
        }));
        Hs.onmessage = Qs => {
          let {
            data: fs
          } = Qs;
          if ("started" === fs.type) as = Hs, (0, Fs.k)(), ss();
          else if ("failed" === fs.type) cs(`failed a draw (${fs.message})`);
          else {
            var Ts;
            const ss = Ms.get(fs.id);
            ss && ((0, Fs.o)(), ss(fs.url), Ms.delete(fs.id)), null === (Ts = ys) || void 0 === Ts || Ts()
          }
        }, Hs.onerror = Qs => {
          Qs.preventDefault(), cs(`stopped (${Qs.message||"its script did not load or run"})`), ss()
        };
        const fs = `did not start in ${Us/1e3} s`;
        await (0, Ks.l)(Qs, Us, fs).catch((() => {
          cs(fs)
        }))
      }(), Bs
    }

    function ks() {
      if (null !== ys || 0 === Ms.size) return;
      const ss = new Promise((ss => {
          ys = ss
        })),
        Qs = `did not answer in ${vs/1e3} s`;
      (0, Ks.l)(ss, vs, Qs).then((() => {
        ys = null, ks()
      }), (() => {
        ys = null, cs(Qs)
      }))
    }

    function hs(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      ss.postMessage(Qs, fs)
    }

    function Zs(ss, Qs, fs, Ts) {
      let ws = Qs.get(fs);
      return void 0 === ws && (ws = Ts().then((async Qs => {
        let {
          image: fs,
          request: Ts
        } = Qs;
        try {
          const Qs = await createImageBitmap(fs);
          hs(ss, Ts(Qs), [Qs])
        } catch (ws) {
          cs(`could not take an image (${String(ws)})`)
        }
      })), ws.catch((() => {
        Qs.get(fs) === ws && Qs.delete(fs)
      })), Qs.set(fs, ws)), ws
    }
    async function Ls(ss, Qs) {
      Cs();
      const fs = as;
      if (null === fs) return null;
      if (await ss(fs), as !== fs) return null;
      const Ts = ++As;
      return new Promise((ss => {
        Ms.set(Ts, ss), hs(fs, Qs(Ts)), ks()
      }))
    }

    function ds(ss, Qs, fs) {
      return Ls((Qs => Promise.all([ss.top, ss.left, ss.right].map((ss => function(ss, Qs) {
        return Zs(ss, es, Qs, (async () => ({
          image: await Ns(Qs),
          request: ss => ({
            type: "texture",
            url: Qs,
            bitmap: ss
          })
        })))
      }(Qs, ss))))), (Ts => ({
        type: "draw",
        id: Ts,
        ...ss,
        size: Qs,
        outlineWidth: fs
      })))
    }

    function ts(ss, Qs, fs, Ts) {
      return Ls((fs => function(ss, Qs, fs) {
        return Zs(ss, ns, Qs, (async () => {
          const {
            texture: ss,
            ...Ts
          } = await fs();
          return {
            image: await Ns(ss),
            request: ss => ({
              type: "model",
              name: Qs,
              bitmap: ss,
              geometry: Ts
            })
          }
        }))
      }(fs, ss, Qs)), (Qs => ({
        type: "drawModel",
        id: Qs,
        name: ss,
        size: fs,
        outlineWidth: Ts
      })))
    }
  },
  38499: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts,
      i: () => Fs,
      m: () => Ks,
      n: () => as,
      q: () => vs
    });
    const Ts = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      ws = .6,
      Ds = {
        width: 2 * Ts.across,
        height: 2 * Ts.down + Ts.up
      };

    function Ks(ss, Qs) {
      const fs = Qs > 0 ? Qs + 1 : 0,
        Ks = ss * ws - Qs / Ts.across;
      return Math.max(0, Math.min(Ks, (ss - 2 * fs) / Ds.height))
    }
    const ls = [15, 15, 15],
      Fs = {
        top: 1,
        left: .85,
        right: .7
      };

    function vs(ss, Qs, fs, Ts) {
      const {
        vertices: ws,
        uvs: ls,
        indices: Fs,
        shades: vs
      } = ss, Us = function(ss, Qs) {
        const fs = Ks(ss, Qs),
          Ts = Ds.width * fs,
          ws = Ds.height * fs;
        return {
          left: (ss - Ts) / 2,
          top: (ss - ws) / 2,
          width: Ts,
          height: ws
        }
      }(fs, Ts), Hs = new Float32Array(ws.length);
      for (let Ds = 0; Ds < ws.length; Ds += 3) Hs[Ds] = Us.left + ws[Ds] * Us.width, Hs[Ds + 1] = Us.top + ws[Ds + 1] * Us.height, Hs[Ds + 2] = ws[Ds + 2];
      const Bs = new Float32Array(fs * fs).fill(-1 / 0),
        Os = new Uint8ClampedArray(fs * fs * 4),
        As = 255 * ss.alphaCutoff;
      for (let Ds = 0; Ds < Fs.length; Ds += 3) {
        const [ss, Ts, ws] = [Fs[Ds], Fs[Ds + 1], Fs[Ds + 2]], [Ks, Us, as] = [3 * ss, 3 * Ts, 3 * ws], [Ms, ys, es, ns, Ns, cs] = [Hs[Ks], Hs[Ks + 1], Hs[Us], Hs[Us + 1], Hs[as], Hs[as + 1]], Gs = (es - Ms) * (cs - ys) - (Ns - Ms) * (ns - ys);
        if (Math.abs(Gs) < 1e-9) continue;
        const Cs = vs[Ds / 3],
          [ks, hs, Zs, Ls, ds, ts] = [ls[2 * ss], ls[2 * ss + 1], ls[2 * Ts], ls[2 * Ts + 1], ls[2 * ws], ls[2 * ws + 1]],
          rs = Math.max(0, Math.floor(Math.min(Ms, es, Ns))),
          us = Math.min(fs - 1, Math.ceil(Math.max(Ms, es, Ns))),
          Is = Math.max(0, Math.floor(Math.min(ys, ns, cs))),
          ps = Math.min(fs - 1, Math.ceil(Math.max(ys, ns, cs)));
        for (let Ds = Is; Ds <= ps; Ds++)
          for (let ss = rs; ss <= us; ss++) {
            const [Ts, ws] = [ss + .5, Ds + .5], ls = ((Ts - Ms) * (cs - ys) - (Ns - Ms) * (ws - ys)) / Gs, Fs = ((es - Ms) * (ws - ys) - (Ts - Ms) * (ns - ys)) / Gs, vs = 1 - ls - Fs;
            if (vs < 0 || ls < 0 || Fs < 0) continue;
            const rs = vs * Hs[Ks + 2] + ls * Hs[Us + 2] + Fs * Hs[as + 2],
              us = Ds * fs + ss;
            if (rs <= Bs[us]) continue;
            const Is = Math.max(0, Math.min(Qs.width - 1, Math.floor((vs * ks + ls * Zs + Fs * ds) * Qs.width))),
              ps = 4 * (Math.max(0, Math.min(Qs.height - 1, Math.floor((vs * hs + ls * Ls + Fs * ts) * Qs.height))) * Qs.width + Is);
            Qs.pixels[ps + 3] < As || (Bs[us] = rs, Os[4 * us] = Qs.pixels[ps] * Cs, Os[4 * us + 1] = Qs.pixels[ps + 1] * Cs, Os[4 * us + 2] = Qs.pixels[ps + 2] * Cs, Os[4 * us + 3] = 255)
          }
      }
      return as(Os, fs, Ts), Os
    }
    let Us = NaN,
      Hs = new Int32Array(0);

    function as(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qs => 0 !== ss[4 * Qs + 3];
      const ws = new Uint8Array(Qs * Qs);
      for (let ls = 0; ls < Qs * Qs; ls++) ws[ls] = Ts(ls) ? 1 : 0;
      const Ds = (ss, fs) => ss >= 0 && fs >= 0 && ss < Qs && fs < Qs && 0 === ws[fs * Qs + ss],
        Ks = new Float32Array(Qs * Qs).fill(1 / 0),
        Fs = function(ss) {
          if (ss !== Us) {
            const Qs = Math.ceil(ss + 1),
              fs = [];
            for (let Ts = -Qs; Ts <= Qs; Ts++)
              for (let ws = -Qs; ws <= Qs; ws++) {
                const Qs = ws * ws + Ts * Ts;
                Qs > 0 && Qs < (ss + 1) ** 2 && fs.push(ws, Ts, Qs)
              }
            Us = ss, Hs = Int32Array.from(fs)
          }
          return Hs
        }(fs);
      for (let ls = 0; ls < Qs; ls++)
        for (let ss = 0; ss < Qs; ss++) {
          if (1 === ws[ls * Qs + ss] && (Ds(ss - 1, ls) || Ds(ss + 1, ls) || Ds(ss, ls - 1) || Ds(ss, ls + 1)))
            for (let fs = 0; fs < Fs.length; fs += 3) {
              const Ts = ss + Fs[fs],
                ws = ls + Fs[fs + 1];
              if (Ts >= 0 && ws >= 0 && Ts < Qs && ws < Qs) {
                const ss = ws * Qs + Ts;
                Ks[ss] = Math.min(Ks[ss], Fs[fs + 2])
              }
            }
        }
      for (let vs = 0; vs < Qs * Qs; vs++) 1 !== ws[vs] && Ks[vs] !== 1 / 0 && (ss.set(ls, 4 * vs), ss[4 * vs + 3] = Math.round(255 * Math.min(1, fs + 1 - Math.sqrt(Ks[vs]))))
    }
  },
  38127: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ws
    });
    const Ts = {
      wait: function(ss) {
        return new Promise((Qs => {
          setTimeout(Qs, ss)
        }))
      },
      stallMs: 2e4
    };
    class ws {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ts;
        this.url = ss, this.options = Qs, this.timing = fs, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ss
      }
      ready() {
        if (null === this.fetched) {
          const ss = new AbortController;
          this.fetchAbort = ss, this.fetched = this.fetchWithRetries(ss.signal).then((Qs => (this.fetchAbort === ss && (this.fetchAbort = null), Qs)))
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
        for (let Qs = 0;; Qs++) {
          const fs = new URL(this.url);
          if (Qs > 0 && fs.searchParams.set("cache-bust", `${Date.now()}-${Qs}`), await this.fetchWhole(fs, ss)) return this.scriptUrl = fs, !0;
          if (Qs >= 3 || ss.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Qs), ss.aborted) return !1
        }
      }
      async fetchWhole(ss, Qs) {
        const fs = new AbortController;
        let Ts;
        const ws = () => {
            clearTimeout(Ts), Ts = setTimeout((() => {
              fs.abort()
            }), this.timing.stallMs)
          },
          Ds = () => {
            fs.abort()
          };
        Qs.addEventListener("abort", Ds, {
          once: !0
        }), ws();
        try {
          var Ks;
          const Qs = await fetch(ss, {
            signal: fs.signal
          });
          if (!Qs.ok) return !1;
          const Ts = null === (Ks = Qs.body) || void 0 === Ks ? void 0 : Ks.getReader();
          if (!Ts) return !1;
          for (;;) {
            const {
              done: ss
            } = await Ts.read();
            if (ss) return !0;
            ws()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Ts), Qs.removeEventListener("abort", Ds)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);