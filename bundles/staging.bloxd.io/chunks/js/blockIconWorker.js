(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var tt = __webpack_require__.u,
        jt = __webpack_require__.e,
        bt = {},
        dt = {};
      __webpack_require__.u = function(jt) {
        return tt(jt) + (bt.hasOwnProperty(jt) ? "?" + bt[jt] : "")
      }, __webpack_require__.e = function(qt) {
        return jt(qt).catch((function(jt) {
          var Kt = dt.hasOwnProperty(qt) ? dt[qt] : 4;
          if (Kt < 1) {
            var Wt = tt(qt);
            if (jt.message = "Loading chunk " + qt + " failed after 4 retries.\n(" + Wt + ")", jt.request = Wt, bt[qt] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete dt[qt]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === jt.code) {
              var Dt = __webpack_require__.miniCssF(qt);
              jt.message = jt.message.replace("Loading chunk", "Loading CSS chunk").replace(Wt, Dt), jt.request = Dt
            }
            throw jt
          }
          return new Promise((function(tt) {
            var jt = 4 - Kt + 1;
            setTimeout((function() {
              var jt = "cache-bust=" + Date.now();
              bt[qt] = jt, dt[qt] = Kt - 1, tt(__webpack_require__.e(qt))
            }), function(tt) {
              return 500 * Math.pow(2, tt)
            }(jt))
          }))
        }))
      }
    }
  })();
  const tt = Math.SQRT1_2,
    jt = Math.SQRT1_2 / 2,
    bt = Math.sqrt(3) / 2,
    dt = 2 * tt,
    qt = 2 * jt + bt;

  function Kt(jt, bt) {
    const dt = bt > 0 ? bt + 1 : 0,
      Kt = .6 * jt - bt / tt;
    return Math.max(0, Math.min(Kt, (jt - 2 * dt) / qt))
  }
  const Wt = [15, 15, 15],
    Dt = {
      top: 1,
      left: .85,
      right: .7
    };

  function Qt(tt, jt, bt, Wt) {
    const {
      vertices: Dt,
      uvs: Qt,
      indices: Ct,
      shades: Jt
    } = tt, pt = function(tt, jt) {
      const bt = Kt(tt, jt),
        Wt = dt * bt,
        Dt = qt * bt;
      return {
        left: (tt - Wt) / 2,
        top: (tt - Dt) / 2,
        width: Wt,
        height: Dt
      }
    }(bt, Wt), It = new Float32Array(Dt.length);
    for (let dt = 0; dt < Dt.length; dt += 3) It[dt] = pt.left + Dt[dt] * pt.width, It[dt + 1] = pt.top + Dt[dt + 1] * pt.height, It[dt + 2] = Dt[dt + 2];
    const Tt = new Float32Array(bt * bt).fill(-1 / 0),
      nt = new Uint8ClampedArray(bt * bt * 4),
      ot = 255 * tt.alphaCutoff;
    for (let dt = 0; dt < Ct.length; dt += 3) {
      const [tt, qt, Kt] = [Ct[dt], Ct[dt + 1], Ct[dt + 2]], [Wt, Dt, Vt] = [3 * tt, 3 * qt, 3 * Kt], [pt, rt, it, Rt, zt, lt] = [It[Wt], It[Wt + 1], It[Dt], It[Dt + 1], It[Vt], It[Vt + 1]], Bt = (it - pt) * (lt - rt) - (zt - pt) * (Rt - rt);
      if (Math.abs(Bt) < 1e-9) continue;
      const Yt = Jt[dt / 3],
        [Nt, vt, Ot, St, Mt, Ht] = [Qt[2 * tt], Qt[2 * tt + 1], Qt[2 * qt], Qt[2 * qt + 1], Qt[2 * Kt], Qt[2 * Kt + 1]],
        ct = Math.max(0, Math.floor(Math.min(pt, it, zt))),
        st = Math.min(bt - 1, Math.ceil(Math.max(pt, it, zt))),
        mt = Math.max(0, Math.floor(Math.min(rt, Rt, lt))),
        et = Math.min(bt - 1, Math.ceil(Math.max(rt, Rt, lt)));
      for (let dt = mt; dt <= et; dt++)
        for (let tt = ct; tt <= st; tt++) {
          const [qt, Kt] = [tt + .5, dt + .5], Qt = ((qt - pt) * (lt - rt) - (zt - pt) * (Kt - rt)) / Bt, Ct = ((it - pt) * (Kt - rt) - (qt - pt) * (Rt - rt)) / Bt, Jt = 1 - Qt - Ct;
          if (Jt < 0 || Qt < 0 || Ct < 0) continue;
          const ct = Jt * It[Wt + 2] + Qt * It[Dt + 2] + Ct * It[Vt + 2],
            st = dt * bt + tt;
          if (ct <= Tt[st]) continue;
          const mt = Math.max(0, Math.min(jt.width - 1, Math.floor((Jt * Nt + Qt * Ot + Ct * Mt) * jt.width))),
            et = 4 * (Math.max(0, Math.min(jt.height - 1, Math.floor((Jt * vt + Qt * St + Ct * Ht) * jt.height))) * jt.width + mt);
          jt.pixels[et + 3] < ot || (Tt[st] = ct, nt[4 * st] = jt.pixels[et] * Yt, nt[4 * st + 1] = jt.pixels[et + 1] * Yt, nt[4 * st + 2] = jt.pixels[et + 2] * Yt, nt[4 * st + 3] = 255)
        }
    }
    return Vt(nt, bt, Wt), nt
  }
  let Ct = NaN,
    Jt = new Int32Array(0);

  function Vt(tt, jt, bt) {
    let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jt => 0 !== tt[4 * jt + 3];
    const qt = new Uint8Array(jt * jt);
    for (let Wt = 0; Wt < jt * jt; Wt++) qt[Wt] = dt(Wt) ? 1 : 0;
    const Kt = (tt, bt) => tt >= 0 && bt >= 0 && tt < jt && bt < jt && 0 === qt[bt * jt + tt],
      Dt = new Float32Array(jt * jt).fill(1 / 0),
      Qt = function(tt) {
        if (tt !== Ct) {
          const jt = Math.ceil(tt + 1),
            bt = [];
          for (let dt = -jt; dt <= jt; dt++)
            for (let qt = -jt; qt <= jt; qt++) {
              const jt = qt * qt + dt * dt;
              jt > 0 && jt < (tt + 1) ** 2 && bt.push(qt, dt, jt)
            }
          Ct = tt, Jt = Int32Array.from(bt)
        }
        return Jt
      }(bt);
    for (let Wt = 0; Wt < jt; Wt++)
      for (let tt = 0; tt < jt; tt++) {
        if (1 === qt[Wt * jt + tt] && (Kt(tt - 1, Wt) || Kt(tt + 1, Wt) || Kt(tt, Wt - 1) || Kt(tt, Wt + 1)))
          for (let bt = 0; bt < Qt.length; bt += 3) {
            const dt = tt + Qt[bt],
              qt = Wt + Qt[bt + 1];
            if (dt >= 0 && qt >= 0 && dt < jt && qt < jt) {
              const tt = qt * jt + dt;
              Dt[tt] = Math.min(Dt[tt], Qt[bt + 2])
            }
          }
      }
    for (let Ct = 0; Ct < jt * jt; Ct++) 1 !== qt[Ct] && Dt[Ct] !== 1 / 0 && (tt.set(Wt, 4 * Ct), tt[4 * Ct + 3] = Math.round(255 * Math.min(1, bt + 1 - Math.sqrt(Dt[Ct]))))
  }
  const pt = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    It = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    Tt = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const nt = 1e-6;

  function ot(tt, jt, bt, dt) {
    let {
      origin: qt,
      across: Kt,
      down: Wt,
      texture: Dt,
      rect: [Qt, Ct, Jt, Vt],
      shade: pt
    } = dt;
    const It = Kt.x * Wt.y - Kt.y * Wt.x;
    if (Math.abs(It) < 1e-9) return;
    const Tt = [qt.x, qt.x + Kt.x, qt.x + Wt.x, qt.x + Kt.x + Wt.x],
      ot = [qt.y, qt.y + Kt.y, qt.y + Wt.y, qt.y + Kt.y + Wt.y],
      rt = Math.max(0, Math.floor(Math.min(...Tt))),
      it = Math.min(bt - 1, Math.ceil(Math.max(...Tt))),
      Rt = Math.max(0, Math.floor(Math.min(...ot))),
      zt = Math.min(bt - 1, Math.ceil(Math.max(...ot)));
    for (let lt = Rt; lt <= zt; lt++)
      for (let dt = rt; dt <= it; dt++) {
        const Tt = dt + .5 - qt.x,
          ot = lt + .5 - qt.y,
          rt = (Tt * Wt.y - ot * Wt.x) / It,
          it = (Kt.x * ot - Kt.y * Tt) / It;
        if (rt < -nt || rt > 1 + nt || it < -nt || it > 1 + nt) continue;
        const Rt = lt * bt + dt;
        jt[Rt] = 1;
        const zt = Qt + Math.min(Math.max(rt, 0), 1) * (Jt - Qt),
          Bt = Ct + Math.min(Math.max(it, 0), 1) * (Vt - Ct),
          Yt = Math.min(Dt.width - 1, Math.floor(zt * Dt.width)),
          Nt = 4 * (Math.min(Dt.height - 1, Math.floor(Bt * Dt.height)) * Dt.width + Yt),
          vt = Dt.pixels[Nt + 3] / 255;
        if (0 === vt) continue;
        const Ot = 4 * Rt,
          St = tt[Ot + 3] / 255 * (1 - vt),
          Mt = vt + St;
        for (let jt = 0; jt < 3; jt++) tt[Ot + jt] = (Dt.pixels[Nt + jt] * pt * vt + tt[Ot + jt] * St) / Mt;
        tt[Ot + 3] = 255 * Mt
      }
  }

  function rt(tt, jt, bt) {
    const dt = tt.get(jt);
    if (void 0 === dt) throw new Error(`no ${bt} was sent for ${jt.slice(0,100)}`);
    return dt
  }
  const it = {
      pixelsOf(tt) {
        const jt = new OffscreenCanvas(tt.width, tt.height),
          bt = jt.getContext("2d");
        if (!bt) throw new Error("no 2D context");
        return bt.drawImage(tt, 0, 0), tt.close(), {
          width: jt.width,
          height: jt.height,
          pixels: bt.getImageData(0, 0, jt.width, jt.height).data
        }
      },
      async encode(tt, jt) {
        const bt = new OffscreenCanvas(jt, jt),
          dt = bt.getContext("2d");
        if (!dt) throw new Error("no 2D context");
        dt.putImageData(new ImageData(tt, jt, jt), 0, 0);
        const qt = await bt.convertToBlob();
        return new Promise(((tt, jt) => {
          const bt = new FileReader;
          bt.onload = () => {
            tt(bt.result)
          }, bt.onerror = () => {
            var tt;
            jt(null !== (tt = bt.error) && void 0 !== tt ? tt : new Error("the icon did not encode"))
          }, bt.readAsDataURL(qt)
        }))
      }
    },
    Rt = globalThis.WorkerGlobalScope;
  void 0 !== Rt && globalThis instanceof Rt && function(dt, qt) {
    const Wt = new Map,
      Ct = new Map,
      Jt = (tt, jt, bt) => {
        (async () => {
          try {
            dt.postMessage({
              type: "drawn",
              id: tt,
              url: await qt.encode(bt(), jt)
            })
          } catch (Kt) {
            dt.postMessage({
              type: "failed",
              message: String(Kt)
            })
          }
        })()
      };
    dt.onmessage = dt => {
      let {
        data: nt
      } = dt;
      if ("texture" === nt.type) Wt.set(nt.url, qt.pixelsOf(nt.bitmap));
      else if ("model" === nt.type) Ct.set(nt.name, {
        geometry: nt.geometry,
        texture: qt.pixelsOf(nt.bitmap)
      });
      else if ("draw" === nt.type) {
        const {
          id: dt,
          top: qt,
          left: Qt,
          right: Ct,
          itemType: it,
          size: Rt,
          outlineWidth: zt
        } = nt;
        Jt(dt, Rt, (() => function(dt, qt, Wt, Qt) {
          const Ct = Kt(Wt, Qt),
            Jt = Ct * tt,
            pt = Ct * jt,
            It = Ct * bt,
            Tt = Math.max(...qt.boxes.map((tt => tt[4]))),
            nt = Wt / 2,
            rt = pt + (Wt - pt - pt - Tt * It) / 2,
            it = (tt, jt, bt) => ({
              x: nt + (tt - bt) * Jt,
              y: rt - pt + (tt + bt) * pt + (Tt - jt) * It
            }),
            Rt = (tt, jt, bt, dt, Kt, Wt) => ({
              origin: tt,
              across: {
                x: jt.x - tt.x,
                y: jt.y - tt.y
              },
              down: {
                x: bt.x - tt.x,
                y: bt.y - tt.y
              },
              texture: dt,
              rect: qt.cropFaces ? Kt : [0, 0, 1, 1],
              shade: Wt
            }),
            zt = new Uint8ClampedArray(Wt * Wt * 4),
            lt = new Uint8Array(Wt * Wt),
            Bt = Dt;
          for (const [tt, jt, bt, Kt, Dt, Vt] of qt.boxes) {
            const qt = Rt(it(Kt, Dt, Vt), it(Kt, Dt, bt), it(Kt, jt, Vt), dt.right, [1 - Vt, 1 - Dt, 1 - bt, 1 - jt], Bt.right),
              Qt = Rt(it(tt, Dt, Vt), it(Kt, Dt, Vt), it(tt, jt, Vt), dt.left, [tt, 1 - Dt, Kt, 1 - jt], Bt.left),
              Ct = Rt(it(tt, Dt, bt), it(Kt, Dt, bt), it(tt, Dt, Vt), dt.top, [tt, bt, Kt, Vt], Bt.top);
            for (const tt of [qt, Qt, Ct]) ot(zt, lt, Wt, tt)
          }
          return Vt(zt, Wt, Qt, (tt => 1 === lt[tt])), zt
        }({
          top: rt(Wt, qt, "texture"),
          left: rt(Wt, Qt, "texture"),
          right: rt(Wt, Ct, "texture")
        }, function(tt) {
          return "SlabBlock" === tt ? It : "StairsBlock" === tt ? Tt : pt
        }(it), Rt, zt)))
      } else {
        const {
          id: tt,
          name: jt,
          size: bt,
          outlineWidth: dt
        } = nt;
        Jt(tt, bt, (() => {
          const {
            geometry: tt,
            texture: qt
          } = rt(Ct, jt, "model");
          return Qt(tt, qt, bt, dt)
        }))
      }
    }, dt.postMessage({
      type: "started"
    })
  }(globalThis, it)
})();