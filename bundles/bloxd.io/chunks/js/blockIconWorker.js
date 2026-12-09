(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var tt = __webpack_require__.u,
        pt = __webpack_require__.e,
        ht = {},
        Lt = {};
      __webpack_require__.u = function(pt) {
        return tt(pt) + (ht.hasOwnProperty(pt) ? "?" + ht[pt] : "")
      }, __webpack_require__.e = function(Rt) {
        return pt(Rt).catch((function(pt) {
          var At = Lt.hasOwnProperty(Rt) ? Lt[Rt] : 4;
          if (At < 1) {
            var bt = tt(Rt);
            if (pt.message = "Loading chunk " + Rt + " failed after 4 retries.\n(" + bt + ")", pt.request = bt, ht[Rt] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Lt[Rt]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === pt.code) {
              var Ut = __webpack_require__.miniCssF(Rt);
              pt.message = pt.message.replace("Loading chunk", "Loading CSS chunk").replace(bt, Ut), pt.request = Ut, "function" === typeof reportError ? reportError(pt) : console.error(pt);
              var Gt = [];
              return __webpack_require__.f.j(Rt, Gt), Promise.all(Gt)
            }
            throw pt
          }
          return new Promise((function(tt) {
            var pt = 4 - At + 1;
            setTimeout((function() {
              var pt = "cache-bust=" + Date.now();
              ht[Rt] = pt, Lt[Rt] = At - 1, tt(__webpack_require__.e(Rt))
            }), function(tt) {
              return 500 * Math.pow(2, tt)
            }(pt))
          }))
        }))
      }
    }
  })();
  const tt = Math.SQRT1_2,
    pt = Math.SQRT1_2 / 2,
    ht = Math.sqrt(3) / 2,
    Lt = 2 * tt,
    Rt = 2 * pt + ht;

  function At(pt, ht) {
    const Lt = ht > 0 ? ht + 1 : 0,
      At = .6 * pt - ht / tt;
    return Math.max(0, Math.min(At, (pt - 2 * Lt) / Rt))
  }
  const bt = [15, 15, 15],
    Ut = {
      top: 1,
      left: .85,
      right: .7
    };

  function Gt(tt, pt, ht, bt) {
    const {
      vertices: Ut,
      uvs: Gt,
      indices: et,
      shades: kt
    } = tt, Tt = function(tt, pt) {
      const ht = At(tt, pt),
        bt = Lt * ht,
        Ut = Rt * ht;
      return {
        left: (tt - bt) / 2,
        top: (tt - Ut) / 2,
        width: bt,
        height: Ut
      }
    }(ht, bt), Ot = new Float32Array(Ut.length);
    for (let Lt = 0; Lt < Ut.length; Lt += 3) Ot[Lt] = Tt.left + Ut[Lt] * Tt.width, Ot[Lt + 1] = Tt.top + Ut[Lt + 1] * Tt.height, Ot[Lt + 2] = Ut[Lt + 2];
    const rt = new Float32Array(ht * ht).fill(-1 / 0),
      ft = new Uint8ClampedArray(ht * ht * 4),
      Kt = 255 * tt.alphaCutoff;
    for (let Lt = 0; Lt < et.length; Lt += 3) {
      const [tt, Rt, At] = [et[Lt], et[Lt + 1], et[Lt + 2]], [bt, Ut, mt] = [3 * tt, 3 * Rt, 3 * At], [Tt, it, qt, ot, It, Qt] = [Ot[bt], Ot[bt + 1], Ot[Ut], Ot[Ut + 1], Ot[mt], Ot[mt + 1]], Yt = (qt - Tt) * (Qt - it) - (It - Tt) * (ot - it);
      if (Math.abs(Yt) < 1e-9) continue;
      const Bt = kt[Lt / 3],
        [Dt, Mt, Ct, jt, lt, Xt] = [Gt[2 * tt], Gt[2 * tt + 1], Gt[2 * Rt], Gt[2 * Rt + 1], Gt[2 * At], Gt[2 * At + 1]],
        st = Math.max(0, Math.floor(Math.min(Tt, qt, It))),
        dt = Math.min(ht - 1, Math.ceil(Math.max(Tt, qt, It))),
        Wt = Math.max(0, Math.floor(Math.min(it, ot, Qt))),
        ut = Math.min(ht - 1, Math.ceil(Math.max(it, ot, Qt)));
      for (let Lt = Wt; Lt <= ut; Lt++)
        for (let tt = st; tt <= dt; tt++) {
          const [Rt, At] = [tt + .5, Lt + .5], Gt = ((Rt - Tt) * (Qt - it) - (It - Tt) * (At - it)) / Yt, et = ((qt - Tt) * (At - it) - (Rt - Tt) * (ot - it)) / Yt, kt = 1 - Gt - et;
          if (kt < 0 || Gt < 0 || et < 0) continue;
          const st = kt * Ot[bt + 2] + Gt * Ot[Ut + 2] + et * Ot[mt + 2],
            dt = Lt * ht + tt;
          if (st <= rt[dt]) continue;
          const Wt = Math.max(0, Math.min(pt.width - 1, Math.floor((kt * Dt + Gt * Ct + et * lt) * pt.width))),
            ut = 4 * (Math.max(0, Math.min(pt.height - 1, Math.floor((kt * Mt + Gt * jt + et * Xt) * pt.height))) * pt.width + Wt);
          pt.pixels[ut + 3] < Kt || (rt[dt] = st, ft[4 * dt] = pt.pixels[ut] * Bt, ft[4 * dt + 1] = pt.pixels[ut + 1] * Bt, ft[4 * dt + 2] = pt.pixels[ut + 2] * Bt, ft[4 * dt + 3] = 255)
        }
    }
    return mt(ft, ht, bt), ft
  }
  let et = NaN,
    kt = new Int32Array(0);

  function mt(tt, pt, ht) {
    let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pt => 0 !== tt[4 * pt + 3];
    const Rt = new Uint8Array(pt * pt);
    for (let bt = 0; bt < pt * pt; bt++) Rt[bt] = Lt(bt) ? 1 : 0;
    const At = (tt, ht) => tt >= 0 && ht >= 0 && tt < pt && ht < pt && 0 === Rt[ht * pt + tt],
      Ut = new Float32Array(pt * pt).fill(1 / 0),
      Gt = function(tt) {
        if (tt !== et) {
          const pt = Math.ceil(tt + 1),
            ht = [];
          for (let Lt = -pt; Lt <= pt; Lt++)
            for (let Rt = -pt; Rt <= pt; Rt++) {
              const pt = Rt * Rt + Lt * Lt;
              pt > 0 && pt < (tt + 1) ** 2 && ht.push(Rt, Lt, pt)
            }
          et = tt, kt = Int32Array.from(ht)
        }
        return kt
      }(ht);
    for (let bt = 0; bt < pt; bt++)
      for (let tt = 0; tt < pt; tt++) {
        if (1 === Rt[bt * pt + tt] && (At(tt - 1, bt) || At(tt + 1, bt) || At(tt, bt - 1) || At(tt, bt + 1)))
          for (let ht = 0; ht < Gt.length; ht += 3) {
            const Lt = tt + Gt[ht],
              Rt = bt + Gt[ht + 1];
            if (Lt >= 0 && Rt >= 0 && Lt < pt && Rt < pt) {
              const tt = Rt * pt + Lt;
              Ut[tt] = Math.min(Ut[tt], Gt[ht + 2])
            }
          }
      }
    for (let et = 0; et < pt * pt; et++) 1 !== Rt[et] && Ut[et] !== 1 / 0 && (tt.set(bt, 4 * et), tt[4 * et + 3] = Math.round(255 * Math.min(1, ht + 1 - Math.sqrt(Ut[et]))))
  }
  const Tt = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    Ot = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    rt = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const ft = 1e-6;

  function Kt(tt, pt, ht, Lt) {
    let {
      origin: Rt,
      across: At,
      down: bt,
      texture: Ut,
      rect: [Gt, et, kt, mt],
      shade: Tt
    } = Lt;
    const Ot = At.x * bt.y - At.y * bt.x;
    if (Math.abs(Ot) < 1e-9) return;
    const rt = [Rt.x, Rt.x + At.x, Rt.x + bt.x, Rt.x + At.x + bt.x],
      Kt = [Rt.y, Rt.y + At.y, Rt.y + bt.y, Rt.y + At.y + bt.y],
      it = Math.max(0, Math.floor(Math.min(...rt))),
      qt = Math.min(ht - 1, Math.ceil(Math.max(...rt))),
      ot = Math.max(0, Math.floor(Math.min(...Kt))),
      It = Math.min(ht - 1, Math.ceil(Math.max(...Kt)));
    for (let Qt = ot; Qt <= It; Qt++)
      for (let Lt = it; Lt <= qt; Lt++) {
        const rt = Lt + .5 - Rt.x,
          Kt = Qt + .5 - Rt.y,
          it = (rt * bt.y - Kt * bt.x) / Ot,
          qt = (At.x * Kt - At.y * rt) / Ot;
        if (it < -ft || it > 1 + ft || qt < -ft || qt > 1 + ft) continue;
        const ot = Qt * ht + Lt;
        pt[ot] = 1;
        const It = Gt + Math.min(Math.max(it, 0), 1) * (kt - Gt),
          Yt = et + Math.min(Math.max(qt, 0), 1) * (mt - et),
          Bt = Math.min(Ut.width - 1, Math.floor(It * Ut.width)),
          Dt = 4 * (Math.min(Ut.height - 1, Math.floor(Yt * Ut.height)) * Ut.width + Bt),
          Mt = Ut.pixels[Dt + 3] / 255;
        if (0 === Mt) continue;
        const Ct = 4 * ot,
          jt = tt[Ct + 3] / 255 * (1 - Mt),
          lt = Mt + jt;
        for (let pt = 0; pt < 3; pt++) tt[Ct + pt] = (Ut.pixels[Dt + pt] * Tt * Mt + tt[Ct + pt] * jt) / lt;
        tt[Ct + 3] = 255 * lt
      }
  }

  function it(tt, pt, ht) {
    const Lt = tt.get(pt);
    if (void 0 === Lt) throw new Error(`no ${ht} was sent for ${pt.slice(0,100)}`);
    return Lt
  }
  const qt = {
      pixelsOf(tt) {
        const pt = new OffscreenCanvas(tt.width, tt.height),
          ht = pt.getContext("2d");
        if (!ht) throw new Error("no 2D context");
        return ht.drawImage(tt, 0, 0), tt.close(), {
          width: pt.width,
          height: pt.height,
          pixels: ht.getImageData(0, 0, pt.width, pt.height).data
        }
      },
      async encode(tt, pt) {
        const ht = new OffscreenCanvas(pt, pt),
          Lt = ht.getContext("2d");
        if (!Lt) throw new Error("no 2D context");
        Lt.putImageData(new ImageData(tt, pt, pt), 0, 0);
        const Rt = await ht.convertToBlob();
        return new Promise(((tt, pt) => {
          const ht = new FileReader;
          ht.onload = () => {
            tt(ht.result)
          }, ht.onerror = () => {
            var tt;
            pt(null !== (tt = ht.error) && void 0 !== tt ? tt : new Error("the icon did not encode"))
          }, ht.readAsDataURL(Rt)
        }))
      }
    },
    ot = globalThis.WorkerGlobalScope;
  void 0 !== ot && globalThis instanceof ot && function(Lt, Rt) {
    const bt = new Map,
      et = new Map,
      kt = (tt, pt, ht) => {
        (async () => {
          try {
            Lt.postMessage({
              type: "drawn",
              id: tt,
              url: await Rt.encode(ht(), pt)
            })
          } catch (At) {
            Lt.postMessage({
              type: "failed",
              message: String(At)
            })
          }
        })()
      };
    Lt.onmessage = Lt => {
      let {
        data: ft
      } = Lt;
      if ("texture" === ft.type) bt.set(ft.url, Rt.pixelsOf(ft.bitmap));
      else if ("model" === ft.type) et.set(ft.name, {
        geometry: ft.geometry,
        texture: Rt.pixelsOf(ft.bitmap)
      });
      else if ("draw" === ft.type) {
        const {
          id: Lt,
          top: Rt,
          left: Gt,
          right: et,
          itemType: qt,
          size: ot,
          outlineWidth: It
        } = ft;
        kt(Lt, ot, (() => function(Lt, Rt, bt, Gt) {
          const et = At(bt, Gt),
            kt = et * tt,
            Tt = et * pt,
            Ot = et * ht,
            rt = Math.max(...Rt.boxes.map((tt => tt[4]))),
            ft = bt / 2,
            it = Tt + (bt - Tt - Tt - rt * Ot) / 2,
            qt = (tt, pt, ht) => ({
              x: ft + (tt - ht) * kt,
              y: it - Tt + (tt + ht) * Tt + (rt - pt) * Ot
            }),
            ot = (tt, pt, ht, Lt, At, bt) => ({
              origin: tt,
              across: {
                x: pt.x - tt.x,
                y: pt.y - tt.y
              },
              down: {
                x: ht.x - tt.x,
                y: ht.y - tt.y
              },
              texture: Lt,
              rect: Rt.cropFaces ? At : [0, 0, 1, 1],
              shade: bt
            }),
            It = new Uint8ClampedArray(bt * bt * 4),
            Qt = new Uint8Array(bt * bt),
            Yt = Ut;
          for (const [tt, pt, ht, At, Ut, mt] of Rt.boxes) {
            const Rt = ot(qt(At, Ut, mt), qt(At, Ut, ht), qt(At, pt, mt), Lt.right, [1 - mt, 1 - Ut, 1 - ht, 1 - pt], Yt.right),
              Gt = ot(qt(tt, Ut, mt), qt(At, Ut, mt), qt(tt, pt, mt), Lt.left, [tt, 1 - Ut, At, 1 - pt], Yt.left),
              et = ot(qt(tt, Ut, ht), qt(At, Ut, ht), qt(tt, Ut, mt), Lt.top, [tt, ht, At, mt], Yt.top);
            for (const tt of [Rt, Gt, et]) Kt(It, Qt, bt, tt)
          }
          return mt(It, bt, Gt, (tt => 1 === Qt[tt])), It
        }({
          top: it(bt, Rt, "texture"),
          left: it(bt, Gt, "texture"),
          right: it(bt, et, "texture")
        }, function(tt) {
          return "SlabBlock" === tt ? Ot : "StairsBlock" === tt ? rt : Tt
        }(qt), ot, It)))
      } else {
        const {
          id: tt,
          name: pt,
          size: ht,
          outlineWidth: Lt
        } = ft;
        kt(tt, ht, (() => {
          const {
            geometry: tt,
            texture: Rt
          } = it(et, pt, "model");
          return Gt(tt, Rt, ht, Lt)
        }))
      }
    }, Lt.postMessage({
      type: "started"
    })
  }(globalThis, qt)
})();