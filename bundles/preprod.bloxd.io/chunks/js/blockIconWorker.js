(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ee = __webpack_require__.u,
        Pe = __webpack_require__.e,
        Ne = {},
        Me = {};
      __webpack_require__.u = function(Pe) {
        return ee(Pe) + (Ne.hasOwnProperty(Pe) ? "?" + Ne[Pe] : "")
      }, __webpack_require__.e = function(qe) {
        return Pe(qe).catch((function(Pe) {
          var ye = Me.hasOwnProperty(qe) ? Me[qe] : 4;
          if (ye < 1) {
            var Ye = ee(qe);
            if (Pe.message = "Loading chunk " + qe + " failed after 4 retries.\n(" + Ye + ")", Pe.request = Ye, Ne[qe] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Me[qe]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Pe.code) {
              var te = __webpack_require__.miniCssF(qe);
              Pe.message = Pe.message.replace("Loading chunk", "Loading CSS chunk").replace(Ye, te), Pe.request = te, "function" === typeof reportError ? reportError(Pe) : console.error(Pe);
              var le = [];
              return __webpack_require__.f.j(qe, le), Promise.all(le)
            }
            throw Pe
          }
          return new Promise((function(ee) {
            var Pe = 4 - ye + 1;
            setTimeout((function() {
              var Pe = "cache-bust=" + Date.now();
              Ne[qe] = Pe, Me[qe] = ye - 1, ee(__webpack_require__.e(qe))
            }), function(ee) {
              return 500 * Math.pow(2, ee)
            }(Pe))
          }))
        }))
      }
    }
  })();
  const ee = Math.SQRT1_2,
    Pe = Math.SQRT1_2 / 2,
    Ne = Math.sqrt(3) / 2,
    Me = 2 * ee,
    qe = 2 * Pe + Ne;

  function ye(Pe, Ne) {
    const Me = Ne > 0 ? Ne + 1 : 0,
      ye = .6 * Pe - Ne / ee;
    return Math.max(0, Math.min(ye, (Pe - 2 * Me) / qe))
  }
  const Ye = [15, 15, 15],
    te = {
      top: 1,
      left: .85,
      right: .7
    };

  function le(ee, Pe, Ne, Ye) {
    const {
      vertices: te,
      uvs: le,
      indices: se,
      shades: Qe
    } = ee, Re = function(ee, Pe) {
      const Ne = ye(ee, Pe),
        Ye = Me * Ne,
        te = qe * Ne;
      return {
        left: (ee - Ye) / 2,
        top: (ee - te) / 2,
        width: Ye,
        height: te
      }
    }(Ne, Ye), Le = new Float32Array(te.length);
    for (let Me = 0; Me < te.length; Me += 3) Le[Me] = Re.left + te[Me] * Re.width, Le[Me + 1] = Re.top + te[Me + 1] * Re.height, Le[Me + 2] = te[Me + 2];
    const me = new Float32Array(Ne * Ne).fill(-1 / 0),
      he = new Uint8ClampedArray(Ne * Ne * 4),
      ue = 255 * ee.alphaCutoff;
    for (let Me = 0; Me < se.length; Me += 3) {
      const [ee, qe, ye] = [se[Me], se[Me + 1], se[Me + 2]], [Ye, te, xe] = [3 * ee, 3 * qe, 3 * ye], [Re, He, Xe, de, Ve, Fe] = [Le[Ye], Le[Ye + 1], Le[te], Le[te + 1], Le[xe], Le[xe + 1]], Se = (Xe - Re) * (Fe - He) - (Ve - Re) * (de - He);
      if (Math.abs(Se) < 1e-9) continue;
      const Ze = Qe[Me / 3],
        [je, Ke, ze, We, ke, De] = [le[2 * ee], le[2 * ee + 1], le[2 * qe], le[2 * qe + 1], le[2 * ye], le[2 * ye + 1]],
        Je = Math.max(0, Math.floor(Math.min(Re, Xe, Ve))),
        ve = Math.min(Ne - 1, Math.ceil(Math.max(Re, Xe, Ve))),
        pe = Math.max(0, Math.floor(Math.min(He, de, Fe))),
        Ae = Math.min(Ne - 1, Math.ceil(Math.max(He, de, Fe)));
      for (let Me = pe; Me <= Ae; Me++)
        for (let ee = Je; ee <= ve; ee++) {
          const [qe, ye] = [ee + .5, Me + .5], le = ((qe - Re) * (Fe - He) - (Ve - Re) * (ye - He)) / Se, se = ((Xe - Re) * (ye - He) - (qe - Re) * (de - He)) / Se, Qe = 1 - le - se;
          if (Qe < 0 || le < 0 || se < 0) continue;
          const Je = Qe * Le[Ye + 2] + le * Le[te + 2] + se * Le[xe + 2],
            ve = Me * Ne + ee;
          if (Je <= me[ve]) continue;
          const pe = Math.max(0, Math.min(Pe.width - 1, Math.floor((Qe * je + le * ze + se * ke) * Pe.width))),
            Ae = 4 * (Math.max(0, Math.min(Pe.height - 1, Math.floor((Qe * Ke + le * We + se * De) * Pe.height))) * Pe.width + pe);
          Pe.pixels[Ae + 3] < ue || (me[ve] = Je, he[4 * ve] = Pe.pixels[Ae] * Ze, he[4 * ve + 1] = Pe.pixels[Ae + 1] * Ze, he[4 * ve + 2] = Pe.pixels[Ae + 2] * Ze, he[4 * ve + 3] = 255)
        }
    }
    return xe(he, Ne, Ye), he
  }
  let se = NaN,
    Qe = new Int32Array(0);

  function xe(ee, Pe, Ne) {
    let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Pe => 0 !== ee[4 * Pe + 3];
    const qe = new Uint8Array(Pe * Pe);
    for (let Ye = 0; Ye < Pe * Pe; Ye++) qe[Ye] = Me(Ye) ? 1 : 0;
    const ye = (ee, Ne) => ee >= 0 && Ne >= 0 && ee < Pe && Ne < Pe && 0 === qe[Ne * Pe + ee],
      te = new Float32Array(Pe * Pe).fill(1 / 0),
      le = function(ee) {
        if (ee !== se) {
          const Pe = Math.ceil(ee + 1),
            Ne = [];
          for (let Me = -Pe; Me <= Pe; Me++)
            for (let qe = -Pe; qe <= Pe; qe++) {
              const Pe = qe * qe + Me * Me;
              Pe > 0 && Pe < (ee + 1) ** 2 && Ne.push(qe, Me, Pe)
            }
          se = ee, Qe = Int32Array.from(Ne)
        }
        return Qe
      }(Ne);
    for (let Ye = 0; Ye < Pe; Ye++)
      for (let ee = 0; ee < Pe; ee++) {
        if (1 === qe[Ye * Pe + ee] && (ye(ee - 1, Ye) || ye(ee + 1, Ye) || ye(ee, Ye - 1) || ye(ee, Ye + 1)))
          for (let Ne = 0; Ne < le.length; Ne += 3) {
            const Me = ee + le[Ne],
              qe = Ye + le[Ne + 1];
            if (Me >= 0 && qe >= 0 && Me < Pe && qe < Pe) {
              const ee = qe * Pe + Me;
              te[ee] = Math.min(te[ee], le[Ne + 2])
            }
          }
      }
    for (let se = 0; se < Pe * Pe; se++) 1 !== qe[se] && te[se] !== 1 / 0 && (ee.set(Ye, 4 * se), ee[4 * se + 3] = Math.round(255 * Math.min(1, Ne + 1 - Math.sqrt(te[se]))))
  }
  const Re = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    Le = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    me = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const he = 1e-6;

  function ue(ee, Pe, Ne, Me) {
    let {
      origin: qe,
      across: ye,
      down: Ye,
      texture: te,
      rect: [le, se, Qe, xe],
      shade: Re
    } = Me;
    const Le = ye.x * Ye.y - ye.y * Ye.x;
    if (Math.abs(Le) < 1e-9) return;
    const me = [qe.x, qe.x + ye.x, qe.x + Ye.x, qe.x + ye.x + Ye.x],
      ue = [qe.y, qe.y + ye.y, qe.y + Ye.y, qe.y + ye.y + Ye.y],
      He = Math.max(0, Math.floor(Math.min(...me))),
      Xe = Math.min(Ne - 1, Math.ceil(Math.max(...me))),
      de = Math.max(0, Math.floor(Math.min(...ue))),
      Ve = Math.min(Ne - 1, Math.ceil(Math.max(...ue)));
    for (let Fe = de; Fe <= Ve; Fe++)
      for (let Me = He; Me <= Xe; Me++) {
        const me = Me + .5 - qe.x,
          ue = Fe + .5 - qe.y,
          He = (me * Ye.y - ue * Ye.x) / Le,
          Xe = (ye.x * ue - ye.y * me) / Le;
        if (He < -he || He > 1 + he || Xe < -he || Xe > 1 + he) continue;
        const de = Fe * Ne + Me;
        Pe[de] = 1;
        const Ve = le + Math.min(Math.max(He, 0), 1) * (Qe - le),
          Se = se + Math.min(Math.max(Xe, 0), 1) * (xe - se),
          Ze = Math.min(te.width - 1, Math.floor(Ve * te.width)),
          je = 4 * (Math.min(te.height - 1, Math.floor(Se * te.height)) * te.width + Ze),
          Ke = te.pixels[je + 3] / 255;
        if (0 === Ke) continue;
        const ze = 4 * de,
          We = ee[ze + 3] / 255 * (1 - Ke),
          ke = Ke + We;
        for (let Pe = 0; Pe < 3; Pe++) ee[ze + Pe] = (te.pixels[je + Pe] * Re * Ke + ee[ze + Pe] * We) / ke;
        ee[ze + 3] = 255 * ke
      }
  }

  function He(ee, Pe, Ne) {
    const Me = ee.get(Pe);
    if (void 0 === Me) throw new Error(`no ${Ne} was sent for ${Pe.slice(0,100)}`);
    return Me
  }
  const Xe = {
      pixelsOf(ee) {
        const Pe = new OffscreenCanvas(ee.width, ee.height),
          Ne = Pe.getContext("2d");
        if (!Ne) throw new Error("no 2D context");
        return Ne.drawImage(ee, 0, 0), ee.close(), {
          width: Pe.width,
          height: Pe.height,
          pixels: Ne.getImageData(0, 0, Pe.width, Pe.height).data
        }
      },
      async encode(ee, Pe) {
        const Ne = new OffscreenCanvas(Pe, Pe),
          Me = Ne.getContext("2d");
        if (!Me) throw new Error("no 2D context");
        Me.putImageData(new ImageData(ee, Pe, Pe), 0, 0);
        const qe = await Ne.convertToBlob();
        return new Promise(((ee, Pe) => {
          const Ne = new FileReader;
          Ne.onload = () => {
            ee(Ne.result)
          }, Ne.onerror = () => {
            var ee;
            Pe(null !== (ee = Ne.error) && void 0 !== ee ? ee : new Error("the icon did not encode"))
          }, Ne.readAsDataURL(qe)
        }))
      }
    },
    de = globalThis.WorkerGlobalScope;
  void 0 !== de && globalThis instanceof de && function(Me, qe) {
    const Ye = new Map,
      se = new Map,
      Qe = (ee, Pe, Ne) => {
        (async () => {
          try {
            Me.postMessage({
              type: "drawn",
              id: ee,
              url: await qe.encode(Ne(), Pe)
            })
          } catch (ye) {
            Me.postMessage({
              type: "failed",
              message: String(ye)
            })
          }
        })()
      };
    Me.onmessage = Me => {
      let {
        data: he
      } = Me;
      if ("texture" === he.type) Ye.set(he.url, qe.pixelsOf(he.bitmap));
      else if ("model" === he.type) se.set(he.name, {
        geometry: he.geometry,
        texture: qe.pixelsOf(he.bitmap)
      });
      else if ("draw" === he.type) {
        const {
          id: Me,
          top: qe,
          left: le,
          right: se,
          itemType: Xe,
          size: de,
          outlineWidth: Ve
        } = he;
        Qe(Me, de, (() => function(Me, qe, Ye, le) {
          const se = ye(Ye, le),
            Qe = se * ee,
            Re = se * Pe,
            Le = se * Ne,
            me = Math.max(...qe.boxes.map((ee => ee[4]))),
            he = Ye / 2,
            He = Re + (Ye - Re - Re - me * Le) / 2,
            Xe = (ee, Pe, Ne) => ({
              x: he + (ee - Ne) * Qe,
              y: He - Re + (ee + Ne) * Re + (me - Pe) * Le
            }),
            de = (ee, Pe, Ne, Me, ye, Ye) => ({
              origin: ee,
              across: {
                x: Pe.x - ee.x,
                y: Pe.y - ee.y
              },
              down: {
                x: Ne.x - ee.x,
                y: Ne.y - ee.y
              },
              texture: Me,
              rect: qe.cropFaces ? ye : [0, 0, 1, 1],
              shade: Ye
            }),
            Ve = new Uint8ClampedArray(Ye * Ye * 4),
            Fe = new Uint8Array(Ye * Ye),
            Se = te;
          for (const [ee, Pe, Ne, ye, te, xe] of qe.boxes) {
            const qe = de(Xe(ye, te, xe), Xe(ye, te, Ne), Xe(ye, Pe, xe), Me.right, [1 - xe, 1 - te, 1 - Ne, 1 - Pe], Se.right),
              le = de(Xe(ee, te, xe), Xe(ye, te, xe), Xe(ee, Pe, xe), Me.left, [ee, 1 - te, ye, 1 - Pe], Se.left),
              se = de(Xe(ee, te, Ne), Xe(ye, te, Ne), Xe(ee, te, xe), Me.top, [ee, Ne, ye, xe], Se.top);
            for (const ee of [qe, le, se]) ue(Ve, Fe, Ye, ee)
          }
          return xe(Ve, Ye, le, (ee => 1 === Fe[ee])), Ve
        }({
          top: He(Ye, qe, "texture"),
          left: He(Ye, le, "texture"),
          right: He(Ye, se, "texture")
        }, function(ee) {
          return "SlabBlock" === ee ? Le : "StairsBlock" === ee ? me : Re
        }(Xe), de, Ve)))
      } else {
        const {
          id: ee,
          name: Pe,
          size: Ne,
          outlineWidth: Me
        } = he;
        Qe(ee, Ne, (() => {
          const {
            geometry: ee,
            texture: qe
          } = He(se, Pe, "model");
          return le(ee, qe, Ne, Me)
        }))
      }
    }, Me.postMessage({
      type: "started"
    })
  }(globalThis, Xe)
})();