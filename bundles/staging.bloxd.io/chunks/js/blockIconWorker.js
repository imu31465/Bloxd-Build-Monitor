(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ss = __webpack_require__.u,
        ws = __webpack_require__.e,
        Gs = {},
        us = {};
      __webpack_require__.u = function(ws) {
        return ss(ws) + (Gs.hasOwnProperty(ws) ? "?" + Gs[ws] : "")
      }, __webpack_require__.e = function(ns) {
        return ws(ns).catch((function(ws) {
          var cs = us.hasOwnProperty(ns) ? us[ns] : 4;
          if (cs < 1) {
            var Es = ss(ns);
            if (ws.message = "Loading chunk " + ns + " failed after 4 retries.\n(" + Es + ")", ws.request = Es, Gs[ns] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete us[ns]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === ws.code) {
              var Ks = __webpack_require__.miniCssF(ns);
              ws.message = ws.message.replace("Loading chunk", "Loading CSS chunk").replace(Es, Ks), ws.request = Ks, "function" === typeof reportError ? reportError(ws) : console.error(ws);
              var bs = [];
              return __webpack_require__.f.j(ns, bs), Promise.all(bs)
            }
            throw ws
          }
          return new Promise((function(ss) {
            var ws = 4 - cs + 1;
            setTimeout((function() {
              var ws = "cache-bust=" + Date.now();
              Gs[ns] = ws, us[ns] = cs - 1, ss(__webpack_require__.e(ns))
            }), function(ss) {
              return 500 * Math.pow(2, ss)
            }(ws))
          }))
        }))
      }
    }
  })();
  const ss = Math.SQRT1_2,
    ws = Math.SQRT1_2 / 2,
    Gs = Math.sqrt(3) / 2,
    us = 2 * ss,
    ns = 2 * ws + Gs;

  function cs(ws, Gs) {
    const us = Gs > 0 ? Gs + 1 : 0,
      cs = .6 * ws - Gs / ss;
    return Math.max(0, Math.min(cs, (ws - 2 * us) / ns))
  }
  const Es = [15, 15, 15],
    Ks = {
      top: 1,
      left: .85,
      right: .7
    };

  function bs(ss, ws, Gs, Es) {
    const {
      vertices: Ks,
      uvs: bs,
      indices: os,
      shades: Zs
    } = ss, Ps = function(ss, ws) {
      const Gs = cs(ss, ws),
        Es = us * Gs,
        Ks = ns * Gs;
      return {
        left: (ss - Es) / 2,
        top: (ss - Ks) / 2,
        width: Es,
        height: Ks
      }
    }(Gs, Es), xs = new Float32Array(Ks.length);
    for (let us = 0; us < Ks.length; us += 3) xs[us] = Ps.left + Ks[us] * Ps.width, xs[us + 1] = Ps.top + Ks[us + 1] * Ps.height, xs[us + 2] = Ks[us + 2];
    const qs = new Float32Array(Gs * Gs).fill(-1 / 0),
      ks = new Uint8ClampedArray(Gs * Gs * 4),
      Qs = 255 * ss.alphaCutoff;
    for (let us = 0; us < os.length; us += 3) {
      const [ss, ns, cs] = [os[us], os[us + 1], os[us + 2]], [Es, Ks, Us] = [3 * ss, 3 * ns, 3 * cs], [Ps, Ms, ls, Cs, ms, gs] = [xs[Es], xs[Es + 1], xs[Ks], xs[Ks + 1], xs[Us], xs[Us + 1]], rs = (ls - Ps) * (gs - Ms) - (ms - Ps) * (Cs - Ms);
      if (Math.abs(rs) < 1e-9) continue;
      const Ds = Zs[us / 3],
        [ys, Fs, zs, Os, Is, es] = [bs[2 * ss], bs[2 * ss + 1], bs[2 * ns], bs[2 * ns + 1], bs[2 * cs], bs[2 * cs + 1]],
        Bs = Math.max(0, Math.floor(Math.min(Ps, ls, ms))),
        Hs = Math.min(Gs - 1, Math.ceil(Math.max(Ps, ls, ms))),
        Ts = Math.max(0, Math.floor(Math.min(Ms, Cs, gs))),
        hs = Math.min(Gs - 1, Math.ceil(Math.max(Ms, Cs, gs)));
      for (let us = Ts; us <= hs; us++)
        for (let ss = Bs; ss <= Hs; ss++) {
          const [ns, cs] = [ss + .5, us + .5], bs = ((ns - Ps) * (gs - Ms) - (ms - Ps) * (cs - Ms)) / rs, os = ((ls - Ps) * (cs - Ms) - (ns - Ps) * (Cs - Ms)) / rs, Zs = 1 - bs - os;
          if (Zs < 0 || bs < 0 || os < 0) continue;
          const Bs = Zs * xs[Es + 2] + bs * xs[Ks + 2] + os * xs[Us + 2],
            Hs = us * Gs + ss;
          if (Bs <= qs[Hs]) continue;
          const Ts = Math.max(0, Math.min(ws.width - 1, Math.floor((Zs * ys + bs * zs + os * Is) * ws.width))),
            hs = 4 * (Math.max(0, Math.min(ws.height - 1, Math.floor((Zs * Fs + bs * Os + os * es) * ws.height))) * ws.width + Ts);
          ws.pixels[hs + 3] < Qs || (qs[Hs] = Bs, ks[4 * Hs] = ws.pixels[hs] * Ds, ks[4 * Hs + 1] = ws.pixels[hs + 1] * Ds, ks[4 * Hs + 2] = ws.pixels[hs + 2] * Ds, ks[4 * Hs + 3] = 255)
        }
    }
    return Us(ks, Gs, Es), ks
  }
  let os = NaN,
    Zs = new Int32Array(0);

  function Us(ss, ws, Gs) {
    let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ws => 0 !== ss[4 * ws + 3];
    const ns = new Uint8Array(ws * ws);
    for (let Es = 0; Es < ws * ws; Es++) ns[Es] = us(Es) ? 1 : 0;
    const cs = (ss, Gs) => ss >= 0 && Gs >= 0 && ss < ws && Gs < ws && 0 === ns[Gs * ws + ss],
      Ks = new Float32Array(ws * ws).fill(1 / 0),
      bs = function(ss) {
        if (ss !== os) {
          const ws = Math.ceil(ss + 1),
            Gs = [];
          for (let us = -ws; us <= ws; us++)
            for (let ns = -ws; ns <= ws; ns++) {
              const ws = ns * ns + us * us;
              ws > 0 && ws < (ss + 1) ** 2 && Gs.push(ns, us, ws)
            }
          os = ss, Zs = Int32Array.from(Gs)
        }
        return Zs
      }(Gs);
    for (let Es = 0; Es < ws; Es++)
      for (let ss = 0; ss < ws; ss++) {
        if (1 === ns[Es * ws + ss] && (cs(ss - 1, Es) || cs(ss + 1, Es) || cs(ss, Es - 1) || cs(ss, Es + 1)))
          for (let Gs = 0; Gs < bs.length; Gs += 3) {
            const us = ss + bs[Gs],
              ns = Es + bs[Gs + 1];
            if (us >= 0 && ns >= 0 && us < ws && ns < ws) {
              const ss = ns * ws + us;
              Ks[ss] = Math.min(Ks[ss], bs[Gs + 2])
            }
          }
      }
    for (let os = 0; os < ws * ws; os++) 1 !== ns[os] && Ks[os] !== 1 / 0 && (ss.set(Es, 4 * os), ss[4 * os + 3] = Math.round(255 * Math.min(1, Gs + 1 - Math.sqrt(Ks[os]))))
  }
  const Ps = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    xs = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    qs = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const ks = 1e-6;

  function Qs(ss, ws, Gs, us) {
    let {
      origin: ns,
      across: cs,
      down: Es,
      texture: Ks,
      rect: [bs, os, Zs, Us],
      shade: Ps
    } = us;
    const xs = cs.x * Es.y - cs.y * Es.x;
    if (Math.abs(xs) < 1e-9) return;
    const qs = [ns.x, ns.x + cs.x, ns.x + Es.x, ns.x + cs.x + Es.x],
      Qs = [ns.y, ns.y + cs.y, ns.y + Es.y, ns.y + cs.y + Es.y],
      Ms = Math.max(0, Math.floor(Math.min(...qs))),
      ls = Math.min(Gs - 1, Math.ceil(Math.max(...qs))),
      Cs = Math.max(0, Math.floor(Math.min(...Qs))),
      ms = Math.min(Gs - 1, Math.ceil(Math.max(...Qs)));
    for (let gs = Cs; gs <= ms; gs++)
      for (let us = Ms; us <= ls; us++) {
        const qs = us + .5 - ns.x,
          Qs = gs + .5 - ns.y,
          Ms = (qs * Es.y - Qs * Es.x) / xs,
          ls = (cs.x * Qs - cs.y * qs) / xs;
        if (Ms < -ks || Ms > 1 + ks || ls < -ks || ls > 1 + ks) continue;
        const Cs = gs * Gs + us;
        ws[Cs] = 1;
        const ms = bs + Math.min(Math.max(Ms, 0), 1) * (Zs - bs),
          rs = os + Math.min(Math.max(ls, 0), 1) * (Us - os),
          Ds = Math.min(Ks.width - 1, Math.floor(ms * Ks.width)),
          ys = 4 * (Math.min(Ks.height - 1, Math.floor(rs * Ks.height)) * Ks.width + Ds),
          Fs = Ks.pixels[ys + 3] / 255;
        if (0 === Fs) continue;
        const zs = 4 * Cs,
          Os = ss[zs + 3] / 255 * (1 - Fs),
          Is = Fs + Os;
        for (let ws = 0; ws < 3; ws++) ss[zs + ws] = (Ks.pixels[ys + ws] * Ps * Fs + ss[zs + ws] * Os) / Is;
        ss[zs + 3] = 255 * Is
      }
  }

  function Ms(ss, ws, Gs) {
    const us = ss.get(ws);
    if (void 0 === us) throw new Error(`no ${Gs} was sent for ${ws.slice(0,100)}`);
    return us
  }
  const ls = {
      pixelsOf(ss) {
        const ws = new OffscreenCanvas(ss.width, ss.height),
          Gs = ws.getContext("2d");
        if (!Gs) throw new Error("no 2D context");
        return Gs.drawImage(ss, 0, 0), ss.close(), {
          width: ws.width,
          height: ws.height,
          pixels: Gs.getImageData(0, 0, ws.width, ws.height).data
        }
      },
      async encode(ss, ws) {
        const Gs = new OffscreenCanvas(ws, ws),
          us = Gs.getContext("2d");
        if (!us) throw new Error("no 2D context");
        us.putImageData(new ImageData(ss, ws, ws), 0, 0);
        const ns = await Gs.convertToBlob();
        return new Promise(((ss, ws) => {
          const Gs = new FileReader;
          Gs.onload = () => {
            ss(Gs.result)
          }, Gs.onerror = () => {
            var ss;
            ws(null !== (ss = Gs.error) && void 0 !== ss ? ss : new Error("the icon did not encode"))
          }, Gs.readAsDataURL(ns)
        }))
      }
    },
    Cs = globalThis.WorkerGlobalScope;
  void 0 !== Cs && globalThis instanceof Cs && function(us, ns) {
    const Es = new Map,
      os = new Map,
      Zs = (ss, ws, Gs) => {
        (async () => {
          try {
            us.postMessage({
              type: "drawn",
              id: ss,
              url: await ns.encode(Gs(), ws)
            })
          } catch (cs) {
            us.postMessage({
              type: "failed",
              message: String(cs)
            })
          }
        })()
      };
    us.onmessage = us => {
      let {
        data: ks
      } = us;
      if ("texture" === ks.type) Es.set(ks.url, ns.pixelsOf(ks.bitmap));
      else if ("model" === ks.type) os.set(ks.name, {
        geometry: ks.geometry,
        texture: ns.pixelsOf(ks.bitmap)
      });
      else if ("draw" === ks.type) {
        const {
          id: us,
          top: ns,
          left: bs,
          right: os,
          itemType: ls,
          size: Cs,
          outlineWidth: ms
        } = ks;
        Zs(us, Cs, (() => function(us, ns, Es, bs) {
          const os = cs(Es, bs),
            Zs = os * ss,
            Ps = os * ws,
            xs = os * Gs,
            qs = Math.max(...ns.boxes.map((ss => ss[4]))),
            ks = Es / 2,
            Ms = Ps + (Es - Ps - Ps - qs * xs) / 2,
            ls = (ss, ws, Gs) => ({
              x: ks + (ss - Gs) * Zs,
              y: Ms - Ps + (ss + Gs) * Ps + (qs - ws) * xs
            }),
            Cs = (ss, ws, Gs, us, cs, Es) => ({
              origin: ss,
              across: {
                x: ws.x - ss.x,
                y: ws.y - ss.y
              },
              down: {
                x: Gs.x - ss.x,
                y: Gs.y - ss.y
              },
              texture: us,
              rect: ns.cropFaces ? cs : [0, 0, 1, 1],
              shade: Es
            }),
            ms = new Uint8ClampedArray(Es * Es * 4),
            gs = new Uint8Array(Es * Es),
            rs = Ks;
          for (const [ss, ws, Gs, cs, Ks, Us] of ns.boxes) {
            const ns = Cs(ls(cs, Ks, Us), ls(cs, Ks, Gs), ls(cs, ws, Us), us.right, [1 - Us, 1 - Ks, 1 - Gs, 1 - ws], rs.right),
              bs = Cs(ls(ss, Ks, Us), ls(cs, Ks, Us), ls(ss, ws, Us), us.left, [ss, 1 - Ks, cs, 1 - ws], rs.left),
              os = Cs(ls(ss, Ks, Gs), ls(cs, Ks, Gs), ls(ss, Ks, Us), us.top, [ss, Gs, cs, Us], rs.top);
            for (const ss of [ns, bs, os]) Qs(ms, gs, Es, ss)
          }
          return Us(ms, Es, bs, (ss => 1 === gs[ss])), ms
        }({
          top: Ms(Es, ns, "texture"),
          left: Ms(Es, bs, "texture"),
          right: Ms(Es, os, "texture")
        }, function(ss) {
          return "SlabBlock" === ss ? xs : "StairsBlock" === ss ? qs : Ps
        }(ls), Cs, ms)))
      } else {
        const {
          id: ss,
          name: ws,
          size: Gs,
          outlineWidth: us
        } = ks;
        Zs(ss, Gs, (() => {
          const {
            geometry: ss,
            texture: ns
          } = Ms(os, ws, "model");
          return bs(ss, ns, Gs, us)
        }))
      }
    }, us.postMessage({
      type: "started"
    })
  }(globalThis, ls)
})();