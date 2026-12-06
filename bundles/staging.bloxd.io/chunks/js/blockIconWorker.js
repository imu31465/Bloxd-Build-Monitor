(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ss = __webpack_require__.u,
        Cs = __webpack_require__.e,
        ts = {},
        ks = {};
      __webpack_require__.u = function(Cs) {
        return ss(Cs) + (ts.hasOwnProperty(Cs) ? "?" + ts[Cs] : "")
      }, __webpack_require__.e = function(os) {
        return Cs(os).catch((function(Cs) {
          var Es = ks.hasOwnProperty(os) ? ks[os] : 4;
          if (Es < 1) {
            var Ps = ss(os);
            if (Cs.message = "Loading chunk " + os + " failed after 4 retries.\n(" + Ps + ")", Cs.request = Ps, ts[os] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete ks[os]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Cs.code) {
              var Os = __webpack_require__.miniCssF(os);
              Cs.message = Cs.message.replace("Loading chunk", "Loading CSS chunk").replace(Ps, Os), Cs.request = Os, "function" === typeof reportError ? reportError(Cs) : console.error(Cs);
              var zs = [];
              return __webpack_require__.f.j(os, zs), Promise.all(zs)
            }
            throw Cs
          }
          return new Promise((function(ss) {
            var Cs = 4 - Es + 1;
            setTimeout((function() {
              var Cs = "cache-bust=" + Date.now();
              ts[os] = Cs, ks[os] = Es - 1, ss(__webpack_require__.e(os))
            }), function(ss) {
              return 500 * Math.pow(2, ss)
            }(Cs))
          }))
        }))
      }
    }
  })();
  const ss = Math.SQRT1_2,
    Cs = Math.SQRT1_2 / 2,
    ts = Math.sqrt(3) / 2,
    ks = 2 * ss,
    os = 2 * Cs + ts;

  function Es(Cs, ts) {
    const ks = ts > 0 ? ts + 1 : 0,
      Es = .6 * Cs - ts / ss;
    return Math.max(0, Math.min(Es, (Cs - 2 * ks) / os))
  }
  const Ps = [15, 15, 15],
    Os = {
      top: 1,
      left: .85,
      right: .7
    };

  function zs(ss, Cs, ts, Ps) {
    const {
      vertices: Os,
      uvs: zs,
      indices: hs,
      shades: ps
    } = ss, Ds = function(ss, Cs) {
      const ts = Es(ss, Cs),
        Ps = ks * ts,
        Os = os * ts;
      return {
        left: (ss - Ps) / 2,
        top: (ss - Os) / 2,
        width: Ps,
        height: Os
      }
    }(ts, Ps), qs = new Float32Array(Os.length);
    for (let ks = 0; ks < Os.length; ks += 3) qs[ks] = Ds.left + Os[ks] * Ds.width, qs[ks + 1] = Ds.top + Os[ks + 1] * Ds.height, qs[ks + 2] = Os[ks + 2];
    const fs = new Float32Array(ts * ts).fill(-1 / 0),
      Hs = new Uint8ClampedArray(ts * ts * 4),
      Ts = 255 * ss.alphaCutoff;
    for (let ks = 0; ks < hs.length; ks += 3) {
      const [ss, os, Es] = [hs[ks], hs[ks + 1], hs[ks + 2]], [Ps, Os, xs] = [3 * ss, 3 * os, 3 * Es], [Ds, Ms, ws, Xs, As, Ss] = [qs[Ps], qs[Ps + 1], qs[Os], qs[Os + 1], qs[xs], qs[xs + 1]], us = (ws - Ds) * (Ss - Ms) - (As - Ds) * (Xs - Ms);
      if (Math.abs(us) < 1e-9) continue;
      const ns = ps[ks / 3],
        [vs, ls, Vs, Gs, as, Fs] = [zs[2 * ss], zs[2 * ss + 1], zs[2 * os], zs[2 * os + 1], zs[2 * Es], zs[2 * Es + 1]],
        Bs = Math.max(0, Math.floor(Math.min(Ds, ws, As))),
        bs = Math.min(ts - 1, Math.ceil(Math.max(Ds, ws, As))),
        cs = Math.max(0, Math.floor(Math.min(Ms, Xs, Ss))),
        Ks = Math.min(ts - 1, Math.ceil(Math.max(Ms, Xs, Ss)));
      for (let ks = cs; ks <= Ks; ks++)
        for (let ss = Bs; ss <= bs; ss++) {
          const [os, Es] = [ss + .5, ks + .5], zs = ((os - Ds) * (Ss - Ms) - (As - Ds) * (Es - Ms)) / us, hs = ((ws - Ds) * (Es - Ms) - (os - Ds) * (Xs - Ms)) / us, ps = 1 - zs - hs;
          if (ps < 0 || zs < 0 || hs < 0) continue;
          const Bs = ps * qs[Ps + 2] + zs * qs[Os + 2] + hs * qs[xs + 2],
            bs = ks * ts + ss;
          if (Bs <= fs[bs]) continue;
          const cs = Math.max(0, Math.min(Cs.width - 1, Math.floor((ps * vs + zs * Vs + hs * as) * Cs.width))),
            Ks = 4 * (Math.max(0, Math.min(Cs.height - 1, Math.floor((ps * ls + zs * Gs + hs * Fs) * Cs.height))) * Cs.width + cs);
          Cs.pixels[Ks + 3] < Ts || (fs[bs] = Bs, Hs[4 * bs] = Cs.pixels[Ks] * ns, Hs[4 * bs + 1] = Cs.pixels[Ks + 1] * ns, Hs[4 * bs + 2] = Cs.pixels[Ks + 2] * ns, Hs[4 * bs + 3] = 255)
        }
    }
    return xs(Hs, ts, Ps), Hs
  }
  let hs = NaN,
    ps = new Int32Array(0);

  function xs(ss, Cs, ts) {
    let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Cs => 0 !== ss[4 * Cs + 3];
    const os = new Uint8Array(Cs * Cs);
    for (let Ps = 0; Ps < Cs * Cs; Ps++) os[Ps] = ks(Ps) ? 1 : 0;
    const Es = (ss, ts) => ss >= 0 && ts >= 0 && ss < Cs && ts < Cs && 0 === os[ts * Cs + ss],
      Os = new Float32Array(Cs * Cs).fill(1 / 0),
      zs = function(ss) {
        if (ss !== hs) {
          const Cs = Math.ceil(ss + 1),
            ts = [];
          for (let ks = -Cs; ks <= Cs; ks++)
            for (let os = -Cs; os <= Cs; os++) {
              const Cs = os * os + ks * ks;
              Cs > 0 && Cs < (ss + 1) ** 2 && ts.push(os, ks, Cs)
            }
          hs = ss, ps = Int32Array.from(ts)
        }
        return ps
      }(ts);
    for (let Ps = 0; Ps < Cs; Ps++)
      for (let ss = 0; ss < Cs; ss++) {
        if (1 === os[Ps * Cs + ss] && (Es(ss - 1, Ps) || Es(ss + 1, Ps) || Es(ss, Ps - 1) || Es(ss, Ps + 1)))
          for (let ts = 0; ts < zs.length; ts += 3) {
            const ks = ss + zs[ts],
              os = Ps + zs[ts + 1];
            if (ks >= 0 && os >= 0 && ks < Cs && os < Cs) {
              const ss = os * Cs + ks;
              Os[ss] = Math.min(Os[ss], zs[ts + 2])
            }
          }
      }
    for (let hs = 0; hs < Cs * Cs; hs++) 1 !== os[hs] && Os[hs] !== 1 / 0 && (ss.set(Ps, 4 * hs), ss[4 * hs + 3] = Math.round(255 * Math.min(1, ts + 1 - Math.sqrt(Os[hs]))))
  }
  const Ds = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    qs = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    fs = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const Hs = 1e-6;

  function Ts(ss, Cs, ts, ks) {
    let {
      origin: os,
      across: Es,
      down: Ps,
      texture: Os,
      rect: [zs, hs, ps, xs],
      shade: Ds
    } = ks;
    const qs = Es.x * Ps.y - Es.y * Ps.x;
    if (Math.abs(qs) < 1e-9) return;
    const fs = [os.x, os.x + Es.x, os.x + Ps.x, os.x + Es.x + Ps.x],
      Ts = [os.y, os.y + Es.y, os.y + Ps.y, os.y + Es.y + Ps.y],
      Ms = Math.max(0, Math.floor(Math.min(...fs))),
      ws = Math.min(ts - 1, Math.ceil(Math.max(...fs))),
      Xs = Math.max(0, Math.floor(Math.min(...Ts))),
      As = Math.min(ts - 1, Math.ceil(Math.max(...Ts)));
    for (let Ss = Xs; Ss <= As; Ss++)
      for (let ks = Ms; ks <= ws; ks++) {
        const fs = ks + .5 - os.x,
          Ts = Ss + .5 - os.y,
          Ms = (fs * Ps.y - Ts * Ps.x) / qs,
          ws = (Es.x * Ts - Es.y * fs) / qs;
        if (Ms < -Hs || Ms > 1 + Hs || ws < -Hs || ws > 1 + Hs) continue;
        const Xs = Ss * ts + ks;
        Cs[Xs] = 1;
        const As = zs + Math.min(Math.max(Ms, 0), 1) * (ps - zs),
          us = hs + Math.min(Math.max(ws, 0), 1) * (xs - hs),
          ns = Math.min(Os.width - 1, Math.floor(As * Os.width)),
          vs = 4 * (Math.min(Os.height - 1, Math.floor(us * Os.height)) * Os.width + ns),
          ls = Os.pixels[vs + 3] / 255;
        if (0 === ls) continue;
        const Vs = 4 * Xs,
          Gs = ss[Vs + 3] / 255 * (1 - ls),
          as = ls + Gs;
        for (let Cs = 0; Cs < 3; Cs++) ss[Vs + Cs] = (Os.pixels[vs + Cs] * Ds * ls + ss[Vs + Cs] * Gs) / as;
        ss[Vs + 3] = 255 * as
      }
  }

  function Ms(ss, Cs, ts) {
    const ks = ss.get(Cs);
    if (void 0 === ks) throw new Error(`no ${ts} was sent for ${Cs.slice(0,100)}`);
    return ks
  }
  const ws = {
      pixelsOf(ss) {
        const Cs = new OffscreenCanvas(ss.width, ss.height),
          ts = Cs.getContext("2d");
        if (!ts) throw new Error("no 2D context");
        return ts.drawImage(ss, 0, 0), ss.close(), {
          width: Cs.width,
          height: Cs.height,
          pixels: ts.getImageData(0, 0, Cs.width, Cs.height).data
        }
      },
      async encode(ss, Cs) {
        const ts = new OffscreenCanvas(Cs, Cs),
          ks = ts.getContext("2d");
        if (!ks) throw new Error("no 2D context");
        ks.putImageData(new ImageData(ss, Cs, Cs), 0, 0);
        const os = await ts.convertToBlob();
        return new Promise(((ss, Cs) => {
          const ts = new FileReader;
          ts.onload = () => {
            ss(ts.result)
          }, ts.onerror = () => {
            var ss;
            Cs(null !== (ss = ts.error) && void 0 !== ss ? ss : new Error("the icon did not encode"))
          }, ts.readAsDataURL(os)
        }))
      }
    },
    Xs = globalThis.WorkerGlobalScope;
  void 0 !== Xs && globalThis instanceof Xs && function(ks, os) {
    const Ps = new Map,
      hs = new Map,
      ps = (ss, Cs, ts) => {
        (async () => {
          try {
            ks.postMessage({
              type: "drawn",
              id: ss,
              url: await os.encode(ts(), Cs)
            })
          } catch (Es) {
            ks.postMessage({
              type: "failed",
              message: String(Es)
            })
          }
        })()
      };
    ks.onmessage = ks => {
      let {
        data: Hs
      } = ks;
      if ("texture" === Hs.type) Ps.set(Hs.url, os.pixelsOf(Hs.bitmap));
      else if ("model" === Hs.type) hs.set(Hs.name, {
        geometry: Hs.geometry,
        texture: os.pixelsOf(Hs.bitmap)
      });
      else if ("draw" === Hs.type) {
        const {
          id: ks,
          top: os,
          left: zs,
          right: hs,
          itemType: ws,
          size: Xs,
          outlineWidth: As
        } = Hs;
        ps(ks, Xs, (() => function(ks, os, Ps, zs) {
          const hs = Es(Ps, zs),
            ps = hs * ss,
            Ds = hs * Cs,
            qs = hs * ts,
            fs = Math.max(...os.boxes.map((ss => ss[4]))),
            Hs = Ps / 2,
            Ms = Ds + (Ps - Ds - Ds - fs * qs) / 2,
            ws = (ss, Cs, ts) => ({
              x: Hs + (ss - ts) * ps,
              y: Ms - Ds + (ss + ts) * Ds + (fs - Cs) * qs
            }),
            Xs = (ss, Cs, ts, ks, Es, Ps) => ({
              origin: ss,
              across: {
                x: Cs.x - ss.x,
                y: Cs.y - ss.y
              },
              down: {
                x: ts.x - ss.x,
                y: ts.y - ss.y
              },
              texture: ks,
              rect: os.cropFaces ? Es : [0, 0, 1, 1],
              shade: Ps
            }),
            As = new Uint8ClampedArray(Ps * Ps * 4),
            Ss = new Uint8Array(Ps * Ps),
            us = Os;
          for (const [ss, Cs, ts, Es, Os, xs] of os.boxes) {
            const os = Xs(ws(Es, Os, xs), ws(Es, Os, ts), ws(Es, Cs, xs), ks.right, [1 - xs, 1 - Os, 1 - ts, 1 - Cs], us.right),
              zs = Xs(ws(ss, Os, xs), ws(Es, Os, xs), ws(ss, Cs, xs), ks.left, [ss, 1 - Os, Es, 1 - Cs], us.left),
              hs = Xs(ws(ss, Os, ts), ws(Es, Os, ts), ws(ss, Os, xs), ks.top, [ss, ts, Es, xs], us.top);
            for (const ss of [os, zs, hs]) Ts(As, Ss, Ps, ss)
          }
          return xs(As, Ps, zs, (ss => 1 === Ss[ss])), As
        }({
          top: Ms(Ps, os, "texture"),
          left: Ms(Ps, zs, "texture"),
          right: Ms(Ps, hs, "texture")
        }, function(ss) {
          return "SlabBlock" === ss ? qs : "StairsBlock" === ss ? fs : Ds
        }(ws), Xs, As)))
      } else {
        const {
          id: ss,
          name: Cs,
          size: ts,
          outlineWidth: ks
        } = Hs;
        ps(ss, ts, (() => {
          const {
            geometry: ss,
            texture: os
          } = Ms(hs, Cs, "model");
          return zs(ss, os, ts, ks)
        }))
      }
    }, ks.postMessage({
      type: "started"
    })
  }(globalThis, ws)
})();