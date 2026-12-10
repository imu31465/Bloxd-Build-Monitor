export const id = 2;
export const ids = [2];
export const modules = {
  40255: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      drawBlockIcon: () => Cs,
      drawBlockIconUrl: () => ms,
      getDrawnBlockIcon: () => ls,
      resetBlockIconDrawingForTests: () => ks
    });
    var us = Gs(40263);
    const ns = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      cs = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      Es = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const Ks = 1e-6;

    function bs(ss, ws, Gs, us) {
      let {
        origin: ns,
        across: cs,
        down: Es,
        texture: bs,
        rect: [os, Zs, Us, Ps],
        shade: xs
      } = us;
      const qs = cs.x * Es.y - cs.y * Es.x;
      if (Math.abs(qs) < 1e-9) return;
      const ks = [ns.x, ns.x + cs.x, ns.x + Es.x, ns.x + cs.x + Es.x],
        Qs = [ns.y, ns.y + cs.y, ns.y + Es.y, ns.y + cs.y + Es.y],
        Ms = Math.max(0, Math.floor(Math.min(...ks))),
        ls = Math.min(Gs - 1, Math.ceil(Math.max(...ks))),
        Cs = Math.max(0, Math.floor(Math.min(...Qs))),
        ms = Math.min(Gs - 1, Math.ceil(Math.max(...Qs)));
      for (let gs = Cs; gs <= ms; gs++)
        for (let us = Ms; us <= ls; us++) {
          const ks = us + .5 - ns.x,
            Qs = gs + .5 - ns.y,
            Ms = (ks * Es.y - Qs * Es.x) / qs,
            ls = (cs.x * Qs - cs.y * ks) / qs;
          if (Ms < -Ks || Ms > 1 + Ks || ls < -Ks || ls > 1 + Ks) continue;
          const Cs = gs * Gs + us;
          ws[Cs] = 1;
          const ms = os + Math.min(Math.max(Ms, 0), 1) * (Us - os),
            rs = Zs + Math.min(Math.max(ls, 0), 1) * (Ps - Zs),
            Ds = Math.min(bs.width - 1, Math.floor(ms * bs.width)),
            ys = 4 * (Math.min(bs.height - 1, Math.floor(rs * bs.height)) * bs.width + Ds),
            Fs = bs.pixels[ys + 3] / 255;
          if (0 === Fs) continue;
          const zs = 4 * Cs,
            Os = ss[zs + 3] / 255 * (1 - Fs),
            Is = Fs + Os;
          for (let ws = 0; ws < 3; ws++) ss[zs + ws] = (bs.pixels[ys + ws] * xs * Fs + ss[zs + ws] * Os) / Is;
          ss[zs + 3] = 255 * Is
        }
    }
    var os = Gs(40270),
      Zs = Gs(37123);
    const Us = new Map,
      Ps = new Map,
      xs = new Map,
      qs = new Map;

    function ks() {
      Us.clear(), Ps.clear(), xs.clear(), qs.clear()
    }

    function Qs(ss, ws, Gs) {
      return `${ws}|${Gs}|${ss}`
    }

    function Ms(ss, ws, Gs) {
      let us = ss.get(ws);
      return void 0 === us && (us = Gs().catch((Gs => {
        throw ss.delete(ws), Gs
      })), ss.set(ws, us)), us
    }

    function ls(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Ps.get(Qs(ss, ws, Gs))
    }

    function Cs(ss, ws, Gs, us) {
      const ns = Qs(ss, ws, Gs);
      return Ms(Us, ns, (async () => {
        const cs = await gs(us(ss), ws, Gs);
        return Ps.set(ns, cs), cs
      }))
    }

    function ms(ss, ws, Gs, us) {
      return Ms(xs, Qs(ss, ws, Gs), (async () => {
        const ns = us(ss),
          cs = await (0, os.d)(ns, ws, Gs);
        if (null !== cs) return cs;
        const Es = await gs(ns, ws, Gs);
        return (0, Zs.p)("encodeMs", (() => Es.toDataURL()))
      }))
    }
    async function gs(ss, ws, Gs) {
      let {
        top: Ks,
        left: os,
        right: Us,
        itemType: Ps
      } = ss;
      const [xs, qs, ks] = await Promise.all([rs(Ks), rs(os), rs(Us)]);
      return (0, Zs.m)(!1), (0, Zs.p)("rasterMs", (() => {
        const ss = function(ss, ws, Gs, ns) {
            const cs = (0, us.g)(Gs, ns),
              Es = cs * us.b.across,
              Ks = cs * us.b.down,
              os = cs * us.b.up,
              Zs = Math.max(...ws.boxes.map((ss => ss[4]))),
              Us = Gs / 2,
              Ps = Ks + (Gs - Ks - Ks - Zs * os) / 2,
              xs = (ss, ws, Gs) => ({
                x: Us + (ss - Gs) * Es,
                y: Ps - Ks + (ss + Gs) * Ks + (Zs - ws) * os
              }),
              qs = (ss, Gs, us, ns, cs, Es) => ({
                origin: ss,
                across: {
                  x: Gs.x - ss.x,
                  y: Gs.y - ss.y
                },
                down: {
                  x: us.x - ss.x,
                  y: us.y - ss.y
                },
                texture: ns,
                rect: ws.cropFaces ? cs : [0, 0, 1, 1],
                shade: Es
              }),
              ks = new Uint8ClampedArray(Gs * Gs * 4),
              Qs = new Uint8Array(Gs * Gs),
              Ms = us.f;
            for (const [us, ls, Cs, ms, gs, rs] of ws.boxes) {
              const ws = qs(xs(ms, gs, rs), xs(ms, gs, Cs), xs(ms, ls, rs), ss.right, [1 - rs, 1 - gs, 1 - Cs, 1 - ls], Ms.right),
                ns = qs(xs(us, gs, rs), xs(ms, gs, rs), xs(us, ls, rs), ss.left, [us, 1 - gs, ms, 1 - ls], Ms.left),
                cs = qs(xs(us, gs, Cs), xs(ms, gs, Cs), xs(us, gs, rs), ss.top, [us, Cs, ms, rs], Ms.top);
              for (const ss of [ws, ns, cs]) bs(ks, Qs, Gs, ss)
            }
            return (0, us.i)(ks, Gs, ns, (ss => 1 === Qs[ss])), ks
          }({
            top: xs,
            left: qs,
            right: ks
          }, function(ss) {
            return "SlabBlock" === ss ? cs : "StairsBlock" === ss ? Es : ns
          }(Ps), ws, Gs),
          Ks = document.createElement("canvas");
        Ks.width = ws, Ks.height = ws;
        const os = Ks.getContext("2d", {
          willReadFrequently: !0
        });
        if (!os) throw new Error("Failed to get 2D context");
        return os.putImageData(new ImageData(ss, ws, ws), 0, 0), Ks
      }))
    }

    function rs(ss) {
      return Ms(qs, ss, (async () => {
        const ws = await (0, os.j)(ss);
        return (0, Zs.p)("textureMs", (() => {
          const ss = document.createElement("canvas");
          ss.width = ws.width, ss.height = ws.height;
          const Gs = ss.getContext("2d", {
            willReadFrequently: !0
          });
          if (!Gs) throw new Error("Failed to get 2D context");
          return Gs.drawImage(ws, 0, 0), {
            width: ws.width,
            height: ws.height,
            pixels: Gs.getImageData(0, 0, ws.width, ws.height).data
          }
        }))
      }))
    }
  },
  37123: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => qs,
      g: () => xs,
      j: () => Zs,
      k: () => Us,
      m: () => bs,
      o: () => os,
      p: () => Ks
    });
    var us = Gs(2745),
      ns = Gs(25);
    const cs = {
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

    function Es() {
      return (0, us.p)("frame")
    }

    function Ks(ss, ws) {
      if (!Es()) return ws();
      const Gs = performance.now();
      try {
        return ws()
      } finally {
        const ws = performance.now() - Gs;
        cs[ss] += ws, cs.maxMs = Math.max(cs.maxMs, ws)
      }
    }

    function bs(ss) {
      Es() && (ss ? cs.modelPageDraws++ : cs.pageDraws++)
    }

    function os() {
      Es() && cs.workerDraws++
    }

    function Zs() {
      Es() && cs.workerAskedMs < 0 && (cs.workerAskedMs = performance.now())
    }

    function Us() {
      Es() && cs.workerStartedMs < 0 && (cs.workerStartedMs = performance.now())
    }
    let Ps = null;

    function xs() {
      return Ps
    }

    function qs() {
      return {
        ...cs
      }
    }
    ns.j.subscribe("gameJoined", (() => {
      Es() && (cs.maxMs = 0, Ps = {
        atJoin: qs(),
        joinedMs: performance.now()
      })
    }))
  },
  40270: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Is,
      g: () => es,
      h: () => rs,
      j: () => ms,
      l: () => Ds
    });
    var us = Gs(890),
      ns = Gs(100);
    const cs = new(Gs(39607).d)(new URL(Gs.p + Gs.u(3), Gs.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Es = Gs(1145),
      Ks = Gs(2661),
      bs = Gs(37123);
    const os = 1e4,
      Zs = 3e4;
    let Us = null,
      Ps = null,
      xs = null,
      qs = !1,
      ks = 0;
    const Qs = new Map;
    let Ms = null;
    const ls = new Map,
      Cs = new Map;

    function ms(ss) {
      const ws = new Promise(((ws, Gs) => {
        const us = new Image;
        us.crossOrigin = "anonymous", us.fetchPriority = "high", us.onload = () => {
          ws(us)
        }, us.onerror = () => {
          Gs(new Error(`A block icon's texture did not load: ${ss.slice(0,100)}`))
        }, us.src = ss
      }));
      return (0, Ks.e)(ws)
    }

    function gs(ss) {
      var ws, Gs;
      qs || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ss}`), qs = !0, null === (ws = Us) || void 0 === ws || ws.terminate(), Us = null, Ps = null, ls.clear(), Cs.clear();
      for (const us of Qs.values()) us(null);
      Qs.clear(), null === (Gs = Ms) || void 0 === Gs || Gs()
    }

    function rs() {
      return null !== Ps
    }

    function Ds() {
      return (0, bs.j)(), xs ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === us.b.ios_icon_worker_v1 && (0, ns.isWebKit)()) return;
        try {
          Us = await async function() {
            return await cs.ready(), cs.start()
          }()
        } catch (Ks) {
          return void gs(`did not start (${String(Ks)})`)
        }
        let ss = () => {};
        const ws = new Promise((ws => {
          ss = ws
        }));
        Us.onmessage = ws => {
          let {
            data: Gs
          } = ws;
          if ("started" === Gs.type) Ps = Us, (0, bs.k)(), ss();
          else if ("failed" === Gs.type) gs(`failed a draw (${Gs.message})`);
          else {
            var us;
            const ss = Qs.get(Gs.id);
            ss && ((0, bs.o)(), ss(Gs.url), Qs.delete(Gs.id)), null === (us = Ms) || void 0 === us || us()
          }
        }, Us.onerror = ws => {
          ws.preventDefault(), gs(`stopped (${ws.message||"its script did not load or run"})`), ss()
        };
        const Gs = `did not start in ${Zs/1e3} s`;
        await (0, Es.l)(ws, Zs, Gs).catch((() => {
          gs(Gs)
        }))
      }(), xs
    }

    function ys() {
      if (null !== Ms || 0 === Qs.size) return;
      const ss = new Promise((ss => {
          Ms = ss
        })),
        ws = `did not answer in ${os/1e3} s`;
      (0, Es.l)(ss, os, ws).then((() => {
        Ms = null, ys()
      }), (() => {
        Ms = null, gs(ws)
      }))
    }

    function Fs(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      ss.postMessage(ws, Gs)
    }

    function zs(ss, ws, Gs, us) {
      let ns = ws.get(Gs);
      return void 0 === ns && (ns = us().then((async ws => {
        let {
          image: Gs,
          request: us
        } = ws;
        try {
          const ws = await createImageBitmap(Gs);
          Fs(ss, us(ws), [ws])
        } catch (ns) {
          gs(`could not take an image (${String(ns)})`)
        }
      })), ns.catch((() => {
        ws.get(Gs) === ns && ws.delete(Gs)
      })), ws.set(Gs, ns)), ns
    }
    async function Os(ss, ws) {
      Ds();
      const Gs = Ps;
      if (null === Gs) return null;
      if (await ss(Gs), Ps !== Gs) return null;
      const us = ++ks;
      return new Promise((ss => {
        Qs.set(us, ss), Fs(Gs, ws(us)), ys()
      }))
    }

    function Is(ss, ws, Gs) {
      return Os((ws => Promise.all([ss.top, ss.left, ss.right].map((ss => function(ss, ws) {
        return zs(ss, ls, ws, (async () => ({
          image: await ms(ws),
          request: ss => ({
            type: "texture",
            url: ws,
            bitmap: ss
          })
        })))
      }(ws, ss))))), (us => ({
        type: "draw",
        id: us,
        ...ss,
        size: ws,
        outlineWidth: Gs
      })))
    }

    function es(ss, ws, Gs, us) {
      return Os((Gs => function(ss, ws, Gs) {
        return zs(ss, Cs, ws, (async () => {
          const {
            texture: ss,
            ...us
          } = await Gs();
          return {
            image: await ms(ss),
            request: ss => ({
              type: "model",
              name: ws,
              bitmap: ss,
              geometry: us
            })
          }
        }))
      }(Gs, ss, ws)), (ws => ({
        type: "drawModel",
        id: ws,
        name: ss,
        size: Gs,
        outlineWidth: us
      })))
    }
  },
  40263: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us,
      f: () => bs,
      g: () => Es,
      i: () => Ps,
      m: () => os
    });
    const us = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      ns = .6,
      cs = {
        width: 2 * us.across,
        height: 2 * us.down + us.up
      };

    function Es(ss, ws) {
      const Gs = ws > 0 ? ws + 1 : 0,
        Es = ss * ns - ws / us.across;
      return Math.max(0, Math.min(Es, (ss - 2 * Gs) / cs.height))
    }
    const Ks = [15, 15, 15],
      bs = {
        top: 1,
        left: .85,
        right: .7
      };

    function os(ss, ws, Gs, us) {
      const {
        vertices: ns,
        uvs: Ks,
        indices: bs,
        shades: os
      } = ss, Zs = function(ss, ws) {
        const Gs = Es(ss, ws),
          us = cs.width * Gs,
          ns = cs.height * Gs;
        return {
          left: (ss - us) / 2,
          top: (ss - ns) / 2,
          width: us,
          height: ns
        }
      }(Gs, us), Us = new Float32Array(ns.length);
      for (let cs = 0; cs < ns.length; cs += 3) Us[cs] = Zs.left + ns[cs] * Zs.width, Us[cs + 1] = Zs.top + ns[cs + 1] * Zs.height, Us[cs + 2] = ns[cs + 2];
      const xs = new Float32Array(Gs * Gs).fill(-1 / 0),
        qs = new Uint8ClampedArray(Gs * Gs * 4),
        ks = 255 * ss.alphaCutoff;
      for (let cs = 0; cs < bs.length; cs += 3) {
        const [ss, us, ns] = [bs[cs], bs[cs + 1], bs[cs + 2]], [Es, Zs, Ps] = [3 * ss, 3 * us, 3 * ns], [Qs, Ms, ls, Cs, ms, gs] = [Us[Es], Us[Es + 1], Us[Zs], Us[Zs + 1], Us[Ps], Us[Ps + 1]], rs = (ls - Qs) * (gs - Ms) - (ms - Qs) * (Cs - Ms);
        if (Math.abs(rs) < 1e-9) continue;
        const Ds = os[cs / 3],
          [ys, Fs, zs, Os, Is, es] = [Ks[2 * ss], Ks[2 * ss + 1], Ks[2 * us], Ks[2 * us + 1], Ks[2 * ns], Ks[2 * ns + 1]],
          Bs = Math.max(0, Math.floor(Math.min(Qs, ls, ms))),
          Hs = Math.min(Gs - 1, Math.ceil(Math.max(Qs, ls, ms))),
          Ts = Math.max(0, Math.floor(Math.min(Ms, Cs, gs))),
          hs = Math.min(Gs - 1, Math.ceil(Math.max(Ms, Cs, gs)));
        for (let cs = Ts; cs <= hs; cs++)
          for (let ss = Bs; ss <= Hs; ss++) {
            const [us, ns] = [ss + .5, cs + .5], Ks = ((us - Qs) * (gs - Ms) - (ms - Qs) * (ns - Ms)) / rs, bs = ((ls - Qs) * (ns - Ms) - (us - Qs) * (Cs - Ms)) / rs, os = 1 - Ks - bs;
            if (os < 0 || Ks < 0 || bs < 0) continue;
            const Bs = os * Us[Es + 2] + Ks * Us[Zs + 2] + bs * Us[Ps + 2],
              Hs = cs * Gs + ss;
            if (Bs <= xs[Hs]) continue;
            const Ts = Math.max(0, Math.min(ws.width - 1, Math.floor((os * ys + Ks * zs + bs * Is) * ws.width))),
              hs = 4 * (Math.max(0, Math.min(ws.height - 1, Math.floor((os * Fs + Ks * Os + bs * es) * ws.height))) * ws.width + Ts);
            ws.pixels[hs + 3] < ks || (xs[Hs] = Bs, qs[4 * Hs] = ws.pixels[hs] * Ds, qs[4 * Hs + 1] = ws.pixels[hs + 1] * Ds, qs[4 * Hs + 2] = ws.pixels[hs + 2] * Ds, qs[4 * Hs + 3] = 255)
          }
      }
      return Ps(qs, Gs, us), qs
    }
    let Zs = NaN,
      Us = new Int32Array(0);

    function Ps(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ws => 0 !== ss[4 * ws + 3];
      const ns = new Uint8Array(ws * ws);
      for (let Ks = 0; Ks < ws * ws; Ks++) ns[Ks] = us(Ks) ? 1 : 0;
      const cs = (ss, Gs) => ss >= 0 && Gs >= 0 && ss < ws && Gs < ws && 0 === ns[Gs * ws + ss],
        Es = new Float32Array(ws * ws).fill(1 / 0),
        bs = function(ss) {
          if (ss !== Zs) {
            const ws = Math.ceil(ss + 1),
              Gs = [];
            for (let us = -ws; us <= ws; us++)
              for (let ns = -ws; ns <= ws; ns++) {
                const ws = ns * ns + us * us;
                ws > 0 && ws < (ss + 1) ** 2 && Gs.push(ns, us, ws)
              }
            Zs = ss, Us = Int32Array.from(Gs)
          }
          return Us
        }(Gs);
      for (let Ks = 0; Ks < ws; Ks++)
        for (let ss = 0; ss < ws; ss++) {
          if (1 === ns[Ks * ws + ss] && (cs(ss - 1, Ks) || cs(ss + 1, Ks) || cs(ss, Ks - 1) || cs(ss, Ks + 1)))
            for (let Gs = 0; Gs < bs.length; Gs += 3) {
              const us = ss + bs[Gs],
                ns = Ks + bs[Gs + 1];
              if (us >= 0 && ns >= 0 && us < ws && ns < ws) {
                const ss = ns * ws + us;
                Es[ss] = Math.min(Es[ss], bs[Gs + 2])
              }
            }
        }
      for (let os = 0; os < ws * ws; os++) 1 !== ns[os] && Es[os] !== 1 / 0 && (ss.set(Ks, 4 * os), ss[4 * os + 3] = Math.round(255 * Math.min(1, Gs + 1 - Math.sqrt(Es[os]))))
    }
  },
  39607: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns
    });
    const us = {
      wait: function(ss) {
        return new Promise((ws => {
          setTimeout(ws, ss)
        }))
      },
      stallMs: 2e4
    };
    class ns {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : us;
        this.url = ss, this.options = ws, this.timing = Gs, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ss
      }
      ready() {
        if (null === this.fetched) {
          const ss = new AbortController;
          this.fetchAbort = ss, this.fetched = this.fetchWithRetries(ss.signal).then((ws => (this.fetchAbort === ss && (this.fetchAbort = null), ws)))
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
        for (let ws = 0;; ws++) {
          const Gs = new URL(this.url);
          if (ws > 0 && Gs.searchParams.set("cache-bust", `${Date.now()}-${ws}`), await this.fetchWhole(Gs, ss)) return this.scriptUrl = Gs, !0;
          if (ws >= 3 || ss.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** ws), ss.aborted) return !1
        }
      }
      async fetchWhole(ss, ws) {
        const Gs = new AbortController;
        let us;
        const ns = () => {
            clearTimeout(us), us = setTimeout((() => {
              Gs.abort()
            }), this.timing.stallMs)
          },
          cs = () => {
            Gs.abort()
          };
        ws.addEventListener("abort", cs, {
          once: !0
        }), ns();
        try {
          var Es;
          const ws = await fetch(ss, {
            signal: Gs.signal
          });
          if (!ws.ok) return !1;
          const us = null === (Es = ws.body) || void 0 === Es ? void 0 : Es.getReader();
          if (!us) return !1;
          for (;;) {
            const {
              done: ss
            } = await us.read();
            if (ss) return !0;
            ns()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(us), ws.removeEventListener("abort", cs)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);