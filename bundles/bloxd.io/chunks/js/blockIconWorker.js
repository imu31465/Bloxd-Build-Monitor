(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ss = __webpack_require__.u,
        Ms = __webpack_require__.e,
        qs = {},
        Ps = {};
      __webpack_require__.u = function(Ms) {
        return ss(Ms) + (qs.hasOwnProperty(Ms) ? "?" + qs[Ms] : "")
      }, __webpack_require__.e = function(as) {
        return Ms(as).catch((function(Ms) {
          var Ys = Ps.hasOwnProperty(as) ? Ps[as] : 4;
          if (Ys < 1) {
            var bs = ss(as);
            if (Ms.message = "Loading chunk " + as + " failed after 4 retries.\n(" + bs + ")", Ms.request = bs, qs[as] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Ps[as]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Ms.code) {
              var gs = __webpack_require__.miniCssF(as);
              Ms.message = Ms.message.replace("Loading chunk", "Loading CSS chunk").replace(bs, gs), Ms.request = gs, "function" === typeof reportError ? reportError(Ms) : console.error(Ms);
              var vs = [];
              return __webpack_require__.f.j(as, vs), Promise.all(vs)
            }
            throw Ms
          }
          return new Promise((function(ss) {
            var Ms = 4 - Ys + 1;
            setTimeout((function() {
              var Ms = "cache-bust=" + Date.now();
              qs[as] = Ms, Ps[as] = Ys - 1, ss(__webpack_require__.e(as))
            }), function(ss) {
              return 500 * Math.pow(2, ss)
            }(Ms))
          }))
        }))
      }
    }
  })();
  const ss = Math.SQRT1_2,
    Ms = Math.SQRT1_2 / 2,
    qs = Math.sqrt(3) / 2,
    Ps = 2 * ss,
    as = 2 * Ms + qs;

  function Ys(Ms, qs) {
    const Ps = qs > 0 ? qs + 1 : 0,
      Ys = .6 * Ms - qs / ss;
    return Math.max(0, Math.min(Ys, (Ms - 2 * Ps) / as))
  }
  const bs = [15, 15, 15],
    gs = {
      top: 1,
      left: .85,
      right: .7
    };

  function vs(ss, Ms, qs, bs) {
    const {
      vertices: gs,
      uvs: vs,
      indices: Fs,
      shades: zs
    } = ss, ds = function(ss, Ms) {
      const qs = Ys(ss, Ms),
        bs = Ps * qs,
        gs = as * qs;
      return {
        left: (ss - bs) / 2,
        top: (ss - gs) / 2,
        width: bs,
        height: gs
      }
    }(qs, bs), os = new Float32Array(gs.length);
    for (let Ps = 0; Ps < gs.length; Ps += 3) os[Ps] = ds.left + gs[Ps] * ds.width, os[Ps + 1] = ds.top + gs[Ps + 1] * ds.height, os[Ps + 2] = gs[Ps + 2];
    const Bs = new Float32Array(qs * qs).fill(-1 / 0),
      Os = new Uint8ClampedArray(qs * qs * 4),
      is = 255 * ss.alphaCutoff;
    for (let Ps = 0; Ps < Fs.length; Ps += 3) {
      const [ss, as, Ys] = [Fs[Ps], Fs[Ps + 1], Fs[Ps + 2]], [bs, gs, Xs] = [3 * ss, 3 * as, 3 * Ys], [ds, Ds, ts, Gs, Zs, Us] = [os[bs], os[bs + 1], os[gs], os[gs + 1], os[Xs], os[Xs + 1]], Qs = (ts - ds) * (Us - Ds) - (Zs - ds) * (Gs - Ds);
      if (Math.abs(Qs) < 1e-9) continue;
      const Ws = zs[Ps / 3],
        [Es, cs, Ss, ps, Hs, Ks] = [vs[2 * ss], vs[2 * ss + 1], vs[2 * as], vs[2 * as + 1], vs[2 * Ys], vs[2 * Ys + 1]],
        ns = Math.max(0, Math.floor(Math.min(ds, ts, Zs))),
        Is = Math.min(qs - 1, Math.ceil(Math.max(ds, ts, Zs))),
        ks = Math.max(0, Math.floor(Math.min(Ds, Gs, Us))),
        xs = Math.min(qs - 1, Math.ceil(Math.max(Ds, Gs, Us)));
      for (let Ps = ks; Ps <= xs; Ps++)
        for (let ss = ns; ss <= Is; ss++) {
          const [as, Ys] = [ss + .5, Ps + .5], vs = ((as - ds) * (Us - Ds) - (Zs - ds) * (Ys - Ds)) / Qs, Fs = ((ts - ds) * (Ys - Ds) - (as - ds) * (Gs - Ds)) / Qs, zs = 1 - vs - Fs;
          if (zs < 0 || vs < 0 || Fs < 0) continue;
          const ns = zs * os[bs + 2] + vs * os[gs + 2] + Fs * os[Xs + 2],
            Is = Ps * qs + ss;
          if (ns <= Bs[Is]) continue;
          const ks = Math.max(0, Math.min(Ms.width - 1, Math.floor((zs * Es + vs * Ss + Fs * Hs) * Ms.width))),
            xs = 4 * (Math.max(0, Math.min(Ms.height - 1, Math.floor((zs * cs + vs * ps + Fs * Ks) * Ms.height))) * Ms.width + ks);
          Ms.pixels[xs + 3] < is || (Bs[Is] = ns, Os[4 * Is] = Ms.pixels[xs] * Ws, Os[4 * Is + 1] = Ms.pixels[xs + 1] * Ws, Os[4 * Is + 2] = Ms.pixels[xs + 2] * Ws, Os[4 * Is + 3] = 255)
        }
    }
    return Xs(Os, qs, bs), Os
  }
  let Fs = NaN,
    zs = new Int32Array(0);

  function Xs(ss, Ms, qs) {
    let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ms => 0 !== ss[4 * Ms + 3];
    const as = new Uint8Array(Ms * Ms);
    for (let bs = 0; bs < Ms * Ms; bs++) as[bs] = Ps(bs) ? 1 : 0;
    const Ys = (ss, qs) => ss >= 0 && qs >= 0 && ss < Ms && qs < Ms && 0 === as[qs * Ms + ss],
      gs = new Float32Array(Ms * Ms).fill(1 / 0),
      vs = function(ss) {
        if (ss !== Fs) {
          const Ms = Math.ceil(ss + 1),
            qs = [];
          for (let Ps = -Ms; Ps <= Ms; Ps++)
            for (let as = -Ms; as <= Ms; as++) {
              const Ms = as * as + Ps * Ps;
              Ms > 0 && Ms < (ss + 1) ** 2 && qs.push(as, Ps, Ms)
            }
          Fs = ss, zs = Int32Array.from(qs)
        }
        return zs
      }(qs);
    for (let bs = 0; bs < Ms; bs++)
      for (let ss = 0; ss < Ms; ss++) {
        if (1 === as[bs * Ms + ss] && (Ys(ss - 1, bs) || Ys(ss + 1, bs) || Ys(ss, bs - 1) || Ys(ss, bs + 1)))
          for (let qs = 0; qs < vs.length; qs += 3) {
            const Ps = ss + vs[qs],
              as = bs + vs[qs + 1];
            if (Ps >= 0 && as >= 0 && Ps < Ms && as < Ms) {
              const ss = as * Ms + Ps;
              gs[ss] = Math.min(gs[ss], vs[qs + 2])
            }
          }
      }
    for (let Fs = 0; Fs < Ms * Ms; Fs++) 1 !== as[Fs] && gs[Fs] !== 1 / 0 && (ss.set(bs, 4 * Fs), ss[4 * Fs + 3] = Math.round(255 * Math.min(1, qs + 1 - Math.sqrt(gs[Fs]))))
  }
  const ds = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    os = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    Bs = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const Os = 1e-6;

  function is(ss, Ms, qs, Ps) {
    let {
      origin: as,
      across: Ys,
      down: bs,
      texture: gs,
      rect: [vs, Fs, zs, Xs],
      shade: ds
    } = Ps;
    const os = Ys.x * bs.y - Ys.y * bs.x;
    if (Math.abs(os) < 1e-9) return;
    const Bs = [as.x, as.x + Ys.x, as.x + bs.x, as.x + Ys.x + bs.x],
      is = [as.y, as.y + Ys.y, as.y + bs.y, as.y + Ys.y + bs.y],
      Ds = Math.max(0, Math.floor(Math.min(...Bs))),
      ts = Math.min(qs - 1, Math.ceil(Math.max(...Bs))),
      Gs = Math.max(0, Math.floor(Math.min(...is))),
      Zs = Math.min(qs - 1, Math.ceil(Math.max(...is)));
    for (let Us = Gs; Us <= Zs; Us++)
      for (let Ps = Ds; Ps <= ts; Ps++) {
        const Bs = Ps + .5 - as.x,
          is = Us + .5 - as.y,
          Ds = (Bs * bs.y - is * bs.x) / os,
          ts = (Ys.x * is - Ys.y * Bs) / os;
        if (Ds < -Os || Ds > 1 + Os || ts < -Os || ts > 1 + Os) continue;
        const Gs = Us * qs + Ps;
        Ms[Gs] = 1;
        const Zs = vs + Math.min(Math.max(Ds, 0), 1) * (zs - vs),
          Qs = Fs + Math.min(Math.max(ts, 0), 1) * (Xs - Fs),
          Ws = Math.min(gs.width - 1, Math.floor(Zs * gs.width)),
          Es = 4 * (Math.min(gs.height - 1, Math.floor(Qs * gs.height)) * gs.width + Ws),
          cs = gs.pixels[Es + 3] / 255;
        if (0 === cs) continue;
        const Ss = 4 * Gs,
          ps = ss[Ss + 3] / 255 * (1 - cs),
          Hs = cs + ps;
        for (let Ms = 0; Ms < 3; Ms++) ss[Ss + Ms] = (gs.pixels[Es + Ms] * ds * cs + ss[Ss + Ms] * ps) / Hs;
        ss[Ss + 3] = 255 * Hs
      }
  }

  function Ds(ss, Ms, qs) {
    const Ps = ss.get(Ms);
    if (void 0 === Ps) throw new Error(`no ${qs} was sent for ${Ms.slice(0,100)}`);
    return Ps
  }
  const ts = {
      pixelsOf(ss) {
        const Ms = new OffscreenCanvas(ss.width, ss.height),
          qs = Ms.getContext("2d");
        if (!qs) throw new Error("no 2D context");
        return qs.drawImage(ss, 0, 0), ss.close(), {
          width: Ms.width,
          height: Ms.height,
          pixels: qs.getImageData(0, 0, Ms.width, Ms.height).data
        }
      },
      async encode(ss, Ms) {
        const qs = new OffscreenCanvas(Ms, Ms),
          Ps = qs.getContext("2d");
        if (!Ps) throw new Error("no 2D context");
        Ps.putImageData(new ImageData(ss, Ms, Ms), 0, 0);
        const as = await qs.convertToBlob();
        return new Promise(((ss, Ms) => {
          const qs = new FileReader;
          qs.onload = () => {
            ss(qs.result)
          }, qs.onerror = () => {
            var ss;
            Ms(null !== (ss = qs.error) && void 0 !== ss ? ss : new Error("the icon did not encode"))
          }, qs.readAsDataURL(as)
        }))
      }
    },
    Gs = globalThis.WorkerGlobalScope;
  void 0 !== Gs && globalThis instanceof Gs && function(Ps, as) {
    const bs = new Map,
      Fs = new Map,
      zs = (ss, Ms, qs) => {
        (async () => {
          try {
            Ps.postMessage({
              type: "drawn",
              id: ss,
              url: await as.encode(qs(), Ms)
            })
          } catch (Ys) {
            Ps.postMessage({
              type: "failed",
              message: String(Ys)
            })
          }
        })()
      };
    Ps.onmessage = Ps => {
      let {
        data: Os
      } = Ps;
      if ("texture" === Os.type) bs.set(Os.url, as.pixelsOf(Os.bitmap));
      else if ("model" === Os.type) Fs.set(Os.name, {
        geometry: Os.geometry,
        texture: as.pixelsOf(Os.bitmap)
      });
      else if ("draw" === Os.type) {
        const {
          id: Ps,
          top: as,
          left: vs,
          right: Fs,
          itemType: ts,
          size: Gs,
          outlineWidth: Zs
        } = Os;
        zs(Ps, Gs, (() => function(Ps, as, bs, vs) {
          const Fs = Ys(bs, vs),
            zs = Fs * ss,
            ds = Fs * Ms,
            os = Fs * qs,
            Bs = Math.max(...as.boxes.map((ss => ss[4]))),
            Os = bs / 2,
            Ds = ds + (bs - ds - ds - Bs * os) / 2,
            ts = (ss, Ms, qs) => ({
              x: Os + (ss - qs) * zs,
              y: Ds - ds + (ss + qs) * ds + (Bs - Ms) * os
            }),
            Gs = (ss, Ms, qs, Ps, Ys, bs) => ({
              origin: ss,
              across: {
                x: Ms.x - ss.x,
                y: Ms.y - ss.y
              },
              down: {
                x: qs.x - ss.x,
                y: qs.y - ss.y
              },
              texture: Ps,
              rect: as.cropFaces ? Ys : [0, 0, 1, 1],
              shade: bs
            }),
            Zs = new Uint8ClampedArray(bs * bs * 4),
            Us = new Uint8Array(bs * bs),
            Qs = gs;
          for (const [ss, Ms, qs, Ys, gs, Xs] of as.boxes) {
            const as = Gs(ts(Ys, gs, Xs), ts(Ys, gs, qs), ts(Ys, Ms, Xs), Ps.right, [1 - Xs, 1 - gs, 1 - qs, 1 - Ms], Qs.right),
              vs = Gs(ts(ss, gs, Xs), ts(Ys, gs, Xs), ts(ss, Ms, Xs), Ps.left, [ss, 1 - gs, Ys, 1 - Ms], Qs.left),
              Fs = Gs(ts(ss, gs, qs), ts(Ys, gs, qs), ts(ss, gs, Xs), Ps.top, [ss, qs, Ys, Xs], Qs.top);
            for (const ss of [as, vs, Fs]) is(Zs, Us, bs, ss)
          }
          return Xs(Zs, bs, vs, (ss => 1 === Us[ss])), Zs
        }({
          top: Ds(bs, as, "texture"),
          left: Ds(bs, vs, "texture"),
          right: Ds(bs, Fs, "texture")
        }, function(ss) {
          return "SlabBlock" === ss ? os : "StairsBlock" === ss ? Bs : ds
        }(ts), Gs, Zs)))
      } else {
        const {
          id: ss,
          name: Ms,
          size: qs,
          outlineWidth: Ps
        } = Os;
        zs(ss, qs, (() => {
          const {
            geometry: ss,
            texture: as
          } = Ds(Fs, Ms, "model");
          return vs(ss, as, qs, Ps)
        }))
      }
    }, Ps.postMessage({
      type: "started"
    })
  }(globalThis, ts)
})();