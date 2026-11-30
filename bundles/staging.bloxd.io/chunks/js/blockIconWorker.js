(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ss = __webpack_require__.u,
        Qs = __webpack_require__.e,
        fs = {},
        Ts = {};
      __webpack_require__.u = function(Qs) {
        return ss(Qs) + (fs.hasOwnProperty(Qs) ? "?" + fs[Qs] : "")
      }, __webpack_require__.e = function(ws) {
        return Qs(ws).catch((function(Qs) {
          var Ds = Ts.hasOwnProperty(ws) ? Ts[ws] : 4;
          if (Ds < 1) {
            var Ks = ss(ws);
            if (Qs.message = "Loading chunk " + ws + " failed after 4 retries.\n(" + Ks + ")", Qs.request = Ks, fs[ws] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Ts[ws]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Qs.code) {
              var ls = __webpack_require__.miniCssF(ws);
              Qs.message = Qs.message.replace("Loading chunk", "Loading CSS chunk").replace(Ks, ls), Qs.request = ls
            }
            throw Qs
          }
          return new Promise((function(ss) {
            var Qs = 4 - Ds + 1;
            setTimeout((function() {
              var Qs = "cache-bust=" + Date.now();
              fs[ws] = Qs, Ts[ws] = Ds - 1, ss(__webpack_require__.e(ws))
            }), function(ss) {
              return 500 * Math.pow(2, ss)
            }(Qs))
          }))
        }))
      }
    }
  })();
  const ss = Math.SQRT1_2,
    Qs = Math.SQRT1_2 / 2,
    fs = Math.sqrt(3) / 2,
    Ts = 2 * ss,
    ws = 2 * Qs + fs;

  function Ds(Qs, fs) {
    const Ts = fs > 0 ? fs + 1 : 0,
      Ds = .6 * Qs - fs / ss;
    return Math.max(0, Math.min(Ds, (Qs - 2 * Ts) / ws))
  }
  const Ks = [15, 15, 15],
    ls = {
      top: 1,
      left: .85,
      right: .7
    };

  function Fs(ss, Qs, fs, Ks) {
    const {
      vertices: ls,
      uvs: Fs,
      indices: vs,
      shades: Us
    } = ss, as = function(ss, Qs) {
      const fs = Ds(ss, Qs),
        Ks = Ts * fs,
        ls = ws * fs;
      return {
        left: (ss - Ks) / 2,
        top: (ss - ls) / 2,
        width: Ks,
        height: ls
      }
    }(fs, Ks), Bs = new Float32Array(ls.length);
    for (let Ts = 0; Ts < ls.length; Ts += 3) Bs[Ts] = as.left + ls[Ts] * as.width, Bs[Ts + 1] = as.top + ls[Ts + 1] * as.height, Bs[Ts + 2] = ls[Ts + 2];
    const Os = new Float32Array(fs * fs).fill(-1 / 0),
      As = new Uint8ClampedArray(fs * fs * 4),
      Ms = 255 * ss.alphaCutoff;
    for (let Ts = 0; Ts < vs.length; Ts += 3) {
      const [ss, ws, Ds] = [vs[Ts], vs[Ts + 1], vs[Ts + 2]], [Ks, ls, Hs] = [3 * ss, 3 * ws, 3 * Ds], [as, ys, es, ns, Ns, cs] = [Bs[Ks], Bs[Ks + 1], Bs[ls], Bs[ls + 1], Bs[Hs], Bs[Hs + 1]], Gs = (es - as) * (cs - ys) - (Ns - as) * (ns - ys);
      if (Math.abs(Gs) < 1e-9) continue;
      const Cs = Us[Ts / 3],
        [ks, hs, Zs, Ls, ds, ts] = [Fs[2 * ss], Fs[2 * ss + 1], Fs[2 * ws], Fs[2 * ws + 1], Fs[2 * Ds], Fs[2 * Ds + 1]],
        rs = Math.max(0, Math.floor(Math.min(as, es, Ns))),
        us = Math.min(fs - 1, Math.ceil(Math.max(as, es, Ns))),
        Is = Math.max(0, Math.floor(Math.min(ys, ns, cs))),
        ps = Math.min(fs - 1, Math.ceil(Math.max(ys, ns, cs)));
      for (let Ts = Is; Ts <= ps; Ts++)
        for (let ss = rs; ss <= us; ss++) {
          const [ws, Ds] = [ss + .5, Ts + .5], Fs = ((ws - as) * (cs - ys) - (Ns - as) * (Ds - ys)) / Gs, vs = ((es - as) * (Ds - ys) - (ws - as) * (ns - ys)) / Gs, Us = 1 - Fs - vs;
          if (Us < 0 || Fs < 0 || vs < 0) continue;
          const rs = Us * Bs[Ks + 2] + Fs * Bs[ls + 2] + vs * Bs[Hs + 2],
            us = Ts * fs + ss;
          if (rs <= Os[us]) continue;
          const Is = Math.max(0, Math.min(Qs.width - 1, Math.floor((Us * ks + Fs * Zs + vs * ds) * Qs.width))),
            ps = 4 * (Math.max(0, Math.min(Qs.height - 1, Math.floor((Us * hs + Fs * Ls + vs * ts) * Qs.height))) * Qs.width + Is);
          Qs.pixels[ps + 3] < Ms || (Os[us] = rs, As[4 * us] = Qs.pixels[ps] * Cs, As[4 * us + 1] = Qs.pixels[ps + 1] * Cs, As[4 * us + 2] = Qs.pixels[ps + 2] * Cs, As[4 * us + 3] = 255)
        }
    }
    return Hs(As, fs, Ks), As
  }
  let vs = NaN,
    Us = new Int32Array(0);

  function Hs(ss, Qs, fs) {
    let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qs => 0 !== ss[4 * Qs + 3];
    const ws = new Uint8Array(Qs * Qs);
    for (let Ks = 0; Ks < Qs * Qs; Ks++) ws[Ks] = Ts(Ks) ? 1 : 0;
    const Ds = (ss, fs) => ss >= 0 && fs >= 0 && ss < Qs && fs < Qs && 0 === ws[fs * Qs + ss],
      ls = new Float32Array(Qs * Qs).fill(1 / 0),
      Fs = function(ss) {
        if (ss !== vs) {
          const Qs = Math.ceil(ss + 1),
            fs = [];
          for (let Ts = -Qs; Ts <= Qs; Ts++)
            for (let ws = -Qs; ws <= Qs; ws++) {
              const Qs = ws * ws + Ts * Ts;
              Qs > 0 && Qs < (ss + 1) ** 2 && fs.push(ws, Ts, Qs)
            }
          vs = ss, Us = Int32Array.from(fs)
        }
        return Us
      }(fs);
    for (let Ks = 0; Ks < Qs; Ks++)
      for (let ss = 0; ss < Qs; ss++) {
        if (1 === ws[Ks * Qs + ss] && (Ds(ss - 1, Ks) || Ds(ss + 1, Ks) || Ds(ss, Ks - 1) || Ds(ss, Ks + 1)))
          for (let fs = 0; fs < Fs.length; fs += 3) {
            const Ts = ss + Fs[fs],
              ws = Ks + Fs[fs + 1];
            if (Ts >= 0 && ws >= 0 && Ts < Qs && ws < Qs) {
              const ss = ws * Qs + Ts;
              ls[ss] = Math.min(ls[ss], Fs[fs + 2])
            }
          }
      }
    for (let vs = 0; vs < Qs * Qs; vs++) 1 !== ws[vs] && ls[vs] !== 1 / 0 && (ss.set(Ks, 4 * vs), ss[4 * vs + 3] = Math.round(255 * Math.min(1, fs + 1 - Math.sqrt(ls[vs]))))
  }
  const as = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    Bs = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    Os = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const As = 1e-6;

  function Ms(ss, Qs, fs, Ts) {
    let {
      origin: ws,
      across: Ds,
      down: Ks,
      texture: ls,
      rect: [Fs, vs, Us, Hs],
      shade: as
    } = Ts;
    const Bs = Ds.x * Ks.y - Ds.y * Ks.x;
    if (Math.abs(Bs) < 1e-9) return;
    const Os = [ws.x, ws.x + Ds.x, ws.x + Ks.x, ws.x + Ds.x + Ks.x],
      Ms = [ws.y, ws.y + Ds.y, ws.y + Ks.y, ws.y + Ds.y + Ks.y],
      ys = Math.max(0, Math.floor(Math.min(...Os))),
      es = Math.min(fs - 1, Math.ceil(Math.max(...Os))),
      ns = Math.max(0, Math.floor(Math.min(...Ms))),
      Ns = Math.min(fs - 1, Math.ceil(Math.max(...Ms)));
    for (let cs = ns; cs <= Ns; cs++)
      for (let Ts = ys; Ts <= es; Ts++) {
        const Os = Ts + .5 - ws.x,
          Ms = cs + .5 - ws.y,
          ys = (Os * Ks.y - Ms * Ks.x) / Bs,
          es = (Ds.x * Ms - Ds.y * Os) / Bs;
        if (ys < -As || ys > 1 + As || es < -As || es > 1 + As) continue;
        const ns = cs * fs + Ts;
        Qs[ns] = 1;
        const Ns = Fs + Math.min(Math.max(ys, 0), 1) * (Us - Fs),
          Gs = vs + Math.min(Math.max(es, 0), 1) * (Hs - vs),
          Cs = Math.min(ls.width - 1, Math.floor(Ns * ls.width)),
          ks = 4 * (Math.min(ls.height - 1, Math.floor(Gs * ls.height)) * ls.width + Cs),
          hs = ls.pixels[ks + 3] / 255;
        if (0 === hs) continue;
        const Zs = 4 * ns,
          Ls = ss[Zs + 3] / 255 * (1 - hs),
          ds = hs + Ls;
        for (let Qs = 0; Qs < 3; Qs++) ss[Zs + Qs] = (ls.pixels[ks + Qs] * as * hs + ss[Zs + Qs] * Ls) / ds;
        ss[Zs + 3] = 255 * ds
      }
  }

  function ys(ss, Qs, fs) {
    const Ts = ss.get(Qs);
    if (void 0 === Ts) throw new Error(`no ${fs} was sent for ${Qs.slice(0,100)}`);
    return Ts
  }
  const es = {
      pixelsOf(ss) {
        const Qs = new OffscreenCanvas(ss.width, ss.height),
          fs = Qs.getContext("2d");
        if (!fs) throw new Error("no 2D context");
        return fs.drawImage(ss, 0, 0), ss.close(), {
          width: Qs.width,
          height: Qs.height,
          pixels: fs.getImageData(0, 0, Qs.width, Qs.height).data
        }
      },
      async encode(ss, Qs) {
        const fs = new OffscreenCanvas(Qs, Qs),
          Ts = fs.getContext("2d");
        if (!Ts) throw new Error("no 2D context");
        Ts.putImageData(new ImageData(ss, Qs, Qs), 0, 0);
        const ws = await fs.convertToBlob();
        return new Promise(((ss, Qs) => {
          const fs = new FileReader;
          fs.onload = () => {
            ss(fs.result)
          }, fs.onerror = () => {
            var ss;
            Qs(null !== (ss = fs.error) && void 0 !== ss ? ss : new Error("the icon did not encode"))
          }, fs.readAsDataURL(ws)
        }))
      }
    },
    ns = globalThis.WorkerGlobalScope;
  void 0 !== ns && globalThis instanceof ns && function(Ts, ws) {
    const Ks = new Map,
      vs = new Map,
      Us = (ss, Qs, fs) => {
        (async () => {
          try {
            Ts.postMessage({
              type: "drawn",
              id: ss,
              url: await ws.encode(fs(), Qs)
            })
          } catch (Ds) {
            Ts.postMessage({
              type: "failed",
              message: String(Ds)
            })
          }
        })()
      };
    Ts.onmessage = Ts => {
      let {
        data: As
      } = Ts;
      if ("texture" === As.type) Ks.set(As.url, ws.pixelsOf(As.bitmap));
      else if ("model" === As.type) vs.set(As.name, {
        geometry: As.geometry,
        texture: ws.pixelsOf(As.bitmap)
      });
      else if ("draw" === As.type) {
        const {
          id: Ts,
          top: ws,
          left: Fs,
          right: vs,
          itemType: es,
          size: ns,
          outlineWidth: Ns
        } = As;
        Us(Ts, ns, (() => function(Ts, ws, Ks, Fs) {
          const vs = Ds(Ks, Fs),
            Us = vs * ss,
            as = vs * Qs,
            Bs = vs * fs,
            Os = Math.max(...ws.boxes.map((ss => ss[4]))),
            As = Ks / 2,
            ys = as + (Ks - as - as - Os * Bs) / 2,
            es = (ss, Qs, fs) => ({
              x: As + (ss - fs) * Us,
              y: ys - as + (ss + fs) * as + (Os - Qs) * Bs
            }),
            ns = (ss, Qs, fs, Ts, Ds, Ks) => ({
              origin: ss,
              across: {
                x: Qs.x - ss.x,
                y: Qs.y - ss.y
              },
              down: {
                x: fs.x - ss.x,
                y: fs.y - ss.y
              },
              texture: Ts,
              rect: ws.cropFaces ? Ds : [0, 0, 1, 1],
              shade: Ks
            }),
            Ns = new Uint8ClampedArray(Ks * Ks * 4),
            cs = new Uint8Array(Ks * Ks),
            Gs = ls;
          for (const [ss, Qs, fs, Ds, ls, Hs] of ws.boxes) {
            const ws = ns(es(Ds, ls, Hs), es(Ds, ls, fs), es(Ds, Qs, Hs), Ts.right, [1 - Hs, 1 - ls, 1 - fs, 1 - Qs], Gs.right),
              Fs = ns(es(ss, ls, Hs), es(Ds, ls, Hs), es(ss, Qs, Hs), Ts.left, [ss, 1 - ls, Ds, 1 - Qs], Gs.left),
              vs = ns(es(ss, ls, fs), es(Ds, ls, fs), es(ss, ls, Hs), Ts.top, [ss, fs, Ds, Hs], Gs.top);
            for (const ss of [ws, Fs, vs]) Ms(Ns, cs, Ks, ss)
          }
          return Hs(Ns, Ks, Fs, (ss => 1 === cs[ss])), Ns
        }({
          top: ys(Ks, ws, "texture"),
          left: ys(Ks, Fs, "texture"),
          right: ys(Ks, vs, "texture")
        }, function(ss) {
          return "SlabBlock" === ss ? Bs : "StairsBlock" === ss ? Os : as
        }(es), ns, Ns)))
      } else {
        const {
          id: ss,
          name: Qs,
          size: fs,
          outlineWidth: Ts
        } = As;
        Us(ss, fs, (() => {
          const {
            geometry: ss,
            texture: ws
          } = ys(vs, Qs, "model");
          return Fs(ss, ws, fs, Ts)
        }))
      }
    }, Ts.postMessage({
      type: "started"
    })
  }(globalThis, es)
})();