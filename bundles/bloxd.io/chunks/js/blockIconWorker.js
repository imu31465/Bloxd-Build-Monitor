(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ss = __webpack_require__.u,
        ds = __webpack_require__.e,
        xs = {},
        fs = {};
      __webpack_require__.u = function(ds) {
        return ss(ds) + (xs.hasOwnProperty(ds) ? "?" + xs[ds] : "")
      }, __webpack_require__.e = function(Bs) {
        return ds(Bs).catch((function(ds) {
          var Gs = fs.hasOwnProperty(Bs) ? fs[Bs] : 4;
          if (Gs < 1) {
            var Ys = ss(Bs);
            if (ds.message = "Loading chunk " + Bs + " failed after 4 retries.\n(" + Ys + ")", ds.request = Ys, xs[Bs] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete fs[Bs]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === ds.code) {
              var Xs = __webpack_require__.miniCssF(Bs);
              ds.message = ds.message.replace("Loading chunk", "Loading CSS chunk").replace(Ys, Xs), ds.request = Xs, "function" === typeof reportError ? reportError(ds) : console.error(ds);
              var rs = [];
              return __webpack_require__.f.j(Bs, rs), Promise.all(rs)
            }
            throw ds
          }
          return new Promise((function(ss) {
            var ds = 4 - Gs + 1;
            setTimeout((function() {
              var ds = "cache-bust=" + Date.now();
              xs[Bs] = ds, fs[Bs] = Gs - 1, ss(__webpack_require__.e(Bs))
            }), function(ss) {
              return 500 * Math.pow(2, ss)
            }(ds))
          }))
        }))
      }
    }
  })();
  const ss = Math.SQRT1_2,
    ds = Math.SQRT1_2 / 2,
    xs = Math.sqrt(3) / 2,
    fs = 2 * ss,
    Bs = 2 * ds + xs;

  function Gs(ds, xs) {
    const fs = xs > 0 ? xs + 1 : 0,
      Gs = .6 * ds - xs / ss;
    return Math.max(0, Math.min(Gs, (ds - 2 * fs) / Bs))
  }
  const Ys = [15, 15, 15],
    Xs = {
      top: 1,
      left: .85,
      right: .7
    };

  function rs(ss, ds, xs, Ys) {
    const {
      vertices: Xs,
      uvs: rs,
      indices: Es,
      shades: qs
    } = ss, Ks = function(ss, ds) {
      const xs = Gs(ss, ds),
        Ys = fs * xs,
        Xs = Bs * xs;
      return {
        left: (ss - Ys) / 2,
        top: (ss - Xs) / 2,
        width: Ys,
        height: Xs
      }
    }(xs, Ys), ws = new Float32Array(Xs.length);
    for (let fs = 0; fs < Xs.length; fs += 3) ws[fs] = Ks.left + Xs[fs] * Ks.width, ws[fs + 1] = Ks.top + Xs[fs + 1] * Ks.height, ws[fs + 2] = Xs[fs + 2];
    const Ls = new Float32Array(xs * xs).fill(-1 / 0),
      Vs = new Uint8ClampedArray(xs * xs * 4),
      Fs = 255 * ss.alphaCutoff;
    for (let fs = 0; fs < Es.length; fs += 3) {
      const [ss, Bs, Gs] = [Es[fs], Es[fs + 1], Es[fs + 2]], [Ys, Xs, Ns] = [3 * ss, 3 * Bs, 3 * Gs], [Ks, is, Os, ps, us, gs] = [ws[Ys], ws[Ys + 1], ws[Xs], ws[Xs + 1], ws[Ns], ws[Ns + 1]], es = (Os - Ks) * (gs - is) - (us - Ks) * (ps - is);
      if (Math.abs(es) < 1e-9) continue;
      const Rs = qs[fs / 3],
        [Ss, bs, Ws, cs, Hs, vs] = [rs[2 * ss], rs[2 * ss + 1], rs[2 * Bs], rs[2 * Bs + 1], rs[2 * Gs], rs[2 * Gs + 1]],
        Us = Math.max(0, Math.floor(Math.min(Ks, Os, us))),
        Ts = Math.min(xs - 1, Math.ceil(Math.max(Ks, Os, us))),
        ys = Math.max(0, Math.floor(Math.min(is, ps, gs))),
        Zs = Math.min(xs - 1, Math.ceil(Math.max(is, ps, gs)));
      for (let fs = ys; fs <= Zs; fs++)
        for (let ss = Us; ss <= Ts; ss++) {
          const [Bs, Gs] = [ss + .5, fs + .5], rs = ((Bs - Ks) * (gs - is) - (us - Ks) * (Gs - is)) / es, Es = ((Os - Ks) * (Gs - is) - (Bs - Ks) * (ps - is)) / es, qs = 1 - rs - Es;
          if (qs < 0 || rs < 0 || Es < 0) continue;
          const Us = qs * ws[Ys + 2] + rs * ws[Xs + 2] + Es * ws[Ns + 2],
            Ts = fs * xs + ss;
          if (Us <= Ls[Ts]) continue;
          const ys = Math.max(0, Math.min(ds.width - 1, Math.floor((qs * Ss + rs * Ws + Es * Hs) * ds.width))),
            Zs = 4 * (Math.max(0, Math.min(ds.height - 1, Math.floor((qs * bs + rs * cs + Es * vs) * ds.height))) * ds.width + ys);
          ds.pixels[Zs + 3] < Fs || (Ls[Ts] = Us, Vs[4 * Ts] = ds.pixels[Zs] * Rs, Vs[4 * Ts + 1] = ds.pixels[Zs + 1] * Rs, Vs[4 * Ts + 2] = ds.pixels[Zs + 2] * Rs, Vs[4 * Ts + 3] = 255)
        }
    }
    return Ns(Vs, xs, Ys), Vs
  }
  let Es = NaN,
    qs = new Int32Array(0);

  function Ns(ss, ds, xs) {
    let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ds => 0 !== ss[4 * ds + 3];
    const Bs = new Uint8Array(ds * ds);
    for (let Ys = 0; Ys < ds * ds; Ys++) Bs[Ys] = fs(Ys) ? 1 : 0;
    const Gs = (ss, xs) => ss >= 0 && xs >= 0 && ss < ds && xs < ds && 0 === Bs[xs * ds + ss],
      Xs = new Float32Array(ds * ds).fill(1 / 0),
      rs = function(ss) {
        if (ss !== Es) {
          const ds = Math.ceil(ss + 1),
            xs = [];
          for (let fs = -ds; fs <= ds; fs++)
            for (let Bs = -ds; Bs <= ds; Bs++) {
              const ds = Bs * Bs + fs * fs;
              ds > 0 && ds < (ss + 1) ** 2 && xs.push(Bs, fs, ds)
            }
          Es = ss, qs = Int32Array.from(xs)
        }
        return qs
      }(xs);
    for (let Ys = 0; Ys < ds; Ys++)
      for (let ss = 0; ss < ds; ss++) {
        if (1 === Bs[Ys * ds + ss] && (Gs(ss - 1, Ys) || Gs(ss + 1, Ys) || Gs(ss, Ys - 1) || Gs(ss, Ys + 1)))
          for (let xs = 0; xs < rs.length; xs += 3) {
            const fs = ss + rs[xs],
              Bs = Ys + rs[xs + 1];
            if (fs >= 0 && Bs >= 0 && fs < ds && Bs < ds) {
              const ss = Bs * ds + fs;
              Xs[ss] = Math.min(Xs[ss], rs[xs + 2])
            }
          }
      }
    for (let Es = 0; Es < ds * ds; Es++) 1 !== Bs[Es] && Xs[Es] !== 1 / 0 && (ss.set(Ys, 4 * Es), ss[4 * Es + 3] = Math.round(255 * Math.min(1, xs + 1 - Math.sqrt(Xs[Es]))))
  }
  const Ks = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    ws = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    Ls = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const Vs = 1e-6;

  function Fs(ss, ds, xs, fs) {
    let {
      origin: Bs,
      across: Gs,
      down: Ys,
      texture: Xs,
      rect: [rs, Es, qs, Ns],
      shade: Ks
    } = fs;
    const ws = Gs.x * Ys.y - Gs.y * Ys.x;
    if (Math.abs(ws) < 1e-9) return;
    const Ls = [Bs.x, Bs.x + Gs.x, Bs.x + Ys.x, Bs.x + Gs.x + Ys.x],
      Fs = [Bs.y, Bs.y + Gs.y, Bs.y + Ys.y, Bs.y + Gs.y + Ys.y],
      is = Math.max(0, Math.floor(Math.min(...Ls))),
      Os = Math.min(xs - 1, Math.ceil(Math.max(...Ls))),
      ps = Math.max(0, Math.floor(Math.min(...Fs))),
      us = Math.min(xs - 1, Math.ceil(Math.max(...Fs)));
    for (let gs = ps; gs <= us; gs++)
      for (let fs = is; fs <= Os; fs++) {
        const Ls = fs + .5 - Bs.x,
          Fs = gs + .5 - Bs.y,
          is = (Ls * Ys.y - Fs * Ys.x) / ws,
          Os = (Gs.x * Fs - Gs.y * Ls) / ws;
        if (is < -Vs || is > 1 + Vs || Os < -Vs || Os > 1 + Vs) continue;
        const ps = gs * xs + fs;
        ds[ps] = 1;
        const us = rs + Math.min(Math.max(is, 0), 1) * (qs - rs),
          es = Es + Math.min(Math.max(Os, 0), 1) * (Ns - Es),
          Rs = Math.min(Xs.width - 1, Math.floor(us * Xs.width)),
          Ss = 4 * (Math.min(Xs.height - 1, Math.floor(es * Xs.height)) * Xs.width + Rs),
          bs = Xs.pixels[Ss + 3] / 255;
        if (0 === bs) continue;
        const Ws = 4 * ps,
          cs = ss[Ws + 3] / 255 * (1 - bs),
          Hs = bs + cs;
        for (let ds = 0; ds < 3; ds++) ss[Ws + ds] = (Xs.pixels[Ss + ds] * Ks * bs + ss[Ws + ds] * cs) / Hs;
        ss[Ws + 3] = 255 * Hs
      }
  }

  function is(ss, ds, xs) {
    const fs = ss.get(ds);
    if (void 0 === fs) throw new Error(`no ${xs} was sent for ${ds.slice(0,100)}`);
    return fs
  }
  const Os = {
      pixelsOf(ss) {
        const ds = new OffscreenCanvas(ss.width, ss.height),
          xs = ds.getContext("2d");
        if (!xs) throw new Error("no 2D context");
        return xs.drawImage(ss, 0, 0), ss.close(), {
          width: ds.width,
          height: ds.height,
          pixels: xs.getImageData(0, 0, ds.width, ds.height).data
        }
      },
      async encode(ss, ds) {
        const xs = new OffscreenCanvas(ds, ds),
          fs = xs.getContext("2d");
        if (!fs) throw new Error("no 2D context");
        fs.putImageData(new ImageData(ss, ds, ds), 0, 0);
        const Bs = await xs.convertToBlob();
        return new Promise(((ss, ds) => {
          const xs = new FileReader;
          xs.onload = () => {
            ss(xs.result)
          }, xs.onerror = () => {
            var ss;
            ds(null !== (ss = xs.error) && void 0 !== ss ? ss : new Error("the icon did not encode"))
          }, xs.readAsDataURL(Bs)
        }))
      }
    },
    ps = globalThis.WorkerGlobalScope;
  void 0 !== ps && globalThis instanceof ps && function(fs, Bs) {
    const Ys = new Map,
      Es = new Map,
      qs = (ss, ds, xs) => {
        (async () => {
          try {
            fs.postMessage({
              type: "drawn",
              id: ss,
              url: await Bs.encode(xs(), ds)
            })
          } catch (Gs) {
            fs.postMessage({
              type: "failed",
              message: String(Gs)
            })
          }
        })()
      };
    fs.onmessage = fs => {
      let {
        data: Vs
      } = fs;
      if ("texture" === Vs.type) Ys.set(Vs.url, Bs.pixelsOf(Vs.bitmap));
      else if ("model" === Vs.type) Es.set(Vs.name, {
        geometry: Vs.geometry,
        texture: Bs.pixelsOf(Vs.bitmap)
      });
      else if ("draw" === Vs.type) {
        const {
          id: fs,
          top: Bs,
          left: rs,
          right: Es,
          itemType: Os,
          size: ps,
          outlineWidth: us
        } = Vs;
        qs(fs, ps, (() => function(fs, Bs, Ys, rs) {
          const Es = Gs(Ys, rs),
            qs = Es * ss,
            Ks = Es * ds,
            ws = Es * xs,
            Ls = Math.max(...Bs.boxes.map((ss => ss[4]))),
            Vs = Ys / 2,
            is = Ks + (Ys - Ks - Ks - Ls * ws) / 2,
            Os = (ss, ds, xs) => ({
              x: Vs + (ss - xs) * qs,
              y: is - Ks + (ss + xs) * Ks + (Ls - ds) * ws
            }),
            ps = (ss, ds, xs, fs, Gs, Ys) => ({
              origin: ss,
              across: {
                x: ds.x - ss.x,
                y: ds.y - ss.y
              },
              down: {
                x: xs.x - ss.x,
                y: xs.y - ss.y
              },
              texture: fs,
              rect: Bs.cropFaces ? Gs : [0, 0, 1, 1],
              shade: Ys
            }),
            us = new Uint8ClampedArray(Ys * Ys * 4),
            gs = new Uint8Array(Ys * Ys),
            es = Xs;
          for (const [ss, ds, xs, Gs, Xs, Ns] of Bs.boxes) {
            const Bs = ps(Os(Gs, Xs, Ns), Os(Gs, Xs, xs), Os(Gs, ds, Ns), fs.right, [1 - Ns, 1 - Xs, 1 - xs, 1 - ds], es.right),
              rs = ps(Os(ss, Xs, Ns), Os(Gs, Xs, Ns), Os(ss, ds, Ns), fs.left, [ss, 1 - Xs, Gs, 1 - ds], es.left),
              Es = ps(Os(ss, Xs, xs), Os(Gs, Xs, xs), Os(ss, Xs, Ns), fs.top, [ss, xs, Gs, Ns], es.top);
            for (const ss of [Bs, rs, Es]) Fs(us, gs, Ys, ss)
          }
          return Ns(us, Ys, rs, (ss => 1 === gs[ss])), us
        }({
          top: is(Ys, Bs, "texture"),
          left: is(Ys, rs, "texture"),
          right: is(Ys, Es, "texture")
        }, function(ss) {
          return "SlabBlock" === ss ? ws : "StairsBlock" === ss ? Ls : Ks
        }(Os), ps, us)))
      } else {
        const {
          id: ss,
          name: ds,
          size: xs,
          outlineWidth: fs
        } = Vs;
        qs(ss, xs, (() => {
          const {
            geometry: ss,
            texture: Bs
          } = is(Es, ds, "model");
          return rs(ss, Bs, xs, fs)
        }))
      }
    }, fs.postMessage({
      type: "started"
    })
  }(globalThis, Os)
})();