(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ee = __webpack_require__.u,
        Qe = __webpack_require__.e,
        je = {},
        le = {};
      __webpack_require__.u = function(Qe) {
        return ee(Qe) + (je.hasOwnProperty(Qe) ? "?" + je[Qe] : "")
      }, __webpack_require__.e = function(Me) {
        return Qe(Me).catch((function(Qe) {
          var ae = le.hasOwnProperty(Me) ? le[Me] : 4;
          if (ae < 1) {
            var Re = ee(Me);
            if (Qe.message = "Loading chunk " + Me + " failed after 4 retries.\n(" + Re + ")", Qe.request = Re, je[Me] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete le[Me]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Qe.code) {
              var ne = __webpack_require__.miniCssF(Me);
              Qe.message = Qe.message.replace("Loading chunk", "Loading CSS chunk").replace(Re, ne), Qe.request = ne, "function" === typeof reportError ? reportError(Qe) : console.error(Qe);
              var Ye = [];
              return __webpack_require__.f.j(Me, Ye), Promise.all(Ye)
            }
            throw Qe
          }
          return new Promise((function(ee) {
            var Qe = 4 - ae + 1;
            setTimeout((function() {
              var Qe = "cache-bust=" + Date.now();
              je[Me] = Qe, le[Me] = ae - 1, ee(__webpack_require__.e(Me))
            }), function(ee) {
              return 500 * Math.pow(2, ee)
            }(Qe))
          }))
        }))
      }
    }
  })();
  const ee = Math.SQRT1_2,
    Qe = Math.SQRT1_2 / 2,
    je = Math.sqrt(3) / 2,
    le = 2 * ee,
    Me = 2 * Qe + je;

  function ae(Qe, je) {
    const le = je > 0 ? je + 1 : 0,
      ae = .6 * Qe - je / ee;
    return Math.max(0, Math.min(ae, (Qe - 2 * le) / Me))
  }
  const Re = [15, 15, 15],
    ne = {
      top: 1,
      left: .85,
      right: .7
    };

  function Ye(ee, Qe, je, Re) {
    const {
      vertices: ne,
      uvs: Ye,
      indices: re,
      shades: oe
    } = ee, ie = function(ee, Qe) {
      const je = ae(ee, Qe),
        Re = le * je,
        ne = Me * je;
      return {
        left: (ee - Re) / 2,
        top: (ee - ne) / 2,
        width: Re,
        height: ne
      }
    }(je, Re), Ae = new Float32Array(ne.length);
    for (let le = 0; le < ne.length; le += 3) Ae[le] = ie.left + ne[le] * ie.width, Ae[le + 1] = ie.top + ne[le + 1] * ie.height, Ae[le + 2] = ne[le + 2];
    const we = new Float32Array(je * je).fill(-1 / 0),
      fe = new Uint8ClampedArray(je * je * 4),
      Ne = 255 * ee.alphaCutoff;
    for (let le = 0; le < re.length; le += 3) {
      const [ee, Me, ae] = [re[le], re[le + 1], re[le + 2]], [Re, ne, Ke] = [3 * ee, 3 * Me, 3 * ae], [ie, Pe, me, pe, ce, ve] = [Ae[Re], Ae[Re + 1], Ae[ne], Ae[ne + 1], Ae[Ke], Ae[Ke + 1]], Se = (me - ie) * (ve - Pe) - (ce - ie) * (pe - Pe);
      if (Math.abs(Se) < 1e-9) continue;
      const he = oe[le / 3],
        [Ge, Fe, ge, te, Be, ze] = [Ye[2 * ee], Ye[2 * ee + 1], Ye[2 * Me], Ye[2 * Me + 1], Ye[2 * ae], Ye[2 * ae + 1]],
        Le = Math.max(0, Math.floor(Math.min(ie, me, ce))),
        Te = Math.min(je - 1, Math.ceil(Math.max(ie, me, ce))),
        Ue = Math.max(0, Math.floor(Math.min(Pe, pe, ve))),
        qe = Math.min(je - 1, Math.ceil(Math.max(Pe, pe, ve)));
      for (let le = Ue; le <= qe; le++)
        for (let ee = Le; ee <= Te; ee++) {
          const [Me, ae] = [ee + .5, le + .5], Ye = ((Me - ie) * (ve - Pe) - (ce - ie) * (ae - Pe)) / Se, re = ((me - ie) * (ae - Pe) - (Me - ie) * (pe - Pe)) / Se, oe = 1 - Ye - re;
          if (oe < 0 || Ye < 0 || re < 0) continue;
          const Le = oe * Ae[Re + 2] + Ye * Ae[ne + 2] + re * Ae[Ke + 2],
            Te = le * je + ee;
          if (Le <= we[Te]) continue;
          const Ue = Math.max(0, Math.min(Qe.width - 1, Math.floor((oe * Ge + Ye * ge + re * Be) * Qe.width))),
            qe = 4 * (Math.max(0, Math.min(Qe.height - 1, Math.floor((oe * Fe + Ye * te + re * ze) * Qe.height))) * Qe.width + Ue);
          Qe.pixels[qe + 3] < Ne || (we[Te] = Le, fe[4 * Te] = Qe.pixels[qe] * he, fe[4 * Te + 1] = Qe.pixels[qe + 1] * he, fe[4 * Te + 2] = Qe.pixels[qe + 2] * he, fe[4 * Te + 3] = 255)
        }
    }
    return Ke(fe, je, Re), fe
  }
  let re = NaN,
    oe = new Int32Array(0);

  function Ke(ee, Qe, je) {
    let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qe => 0 !== ee[4 * Qe + 3];
    const Me = new Uint8Array(Qe * Qe);
    for (let Re = 0; Re < Qe * Qe; Re++) Me[Re] = le(Re) ? 1 : 0;
    const ae = (ee, je) => ee >= 0 && je >= 0 && ee < Qe && je < Qe && 0 === Me[je * Qe + ee],
      ne = new Float32Array(Qe * Qe).fill(1 / 0),
      Ye = function(ee) {
        if (ee !== re) {
          const Qe = Math.ceil(ee + 1),
            je = [];
          for (let le = -Qe; le <= Qe; le++)
            for (let Me = -Qe; Me <= Qe; Me++) {
              const Qe = Me * Me + le * le;
              Qe > 0 && Qe < (ee + 1) ** 2 && je.push(Me, le, Qe)
            }
          re = ee, oe = Int32Array.from(je)
        }
        return oe
      }(je);
    for (let Re = 0; Re < Qe; Re++)
      for (let ee = 0; ee < Qe; ee++) {
        if (1 === Me[Re * Qe + ee] && (ae(ee - 1, Re) || ae(ee + 1, Re) || ae(ee, Re - 1) || ae(ee, Re + 1)))
          for (let je = 0; je < Ye.length; je += 3) {
            const le = ee + Ye[je],
              Me = Re + Ye[je + 1];
            if (le >= 0 && Me >= 0 && le < Qe && Me < Qe) {
              const ee = Me * Qe + le;
              ne[ee] = Math.min(ne[ee], Ye[je + 2])
            }
          }
      }
    for (let re = 0; re < Qe * Qe; re++) 1 !== Me[re] && ne[re] !== 1 / 0 && (ee.set(Re, 4 * re), ee[4 * re + 3] = Math.round(255 * Math.min(1, je + 1 - Math.sqrt(ne[re]))))
  }
  const ie = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    Ae = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    we = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const fe = 1e-6;

  function Ne(ee, Qe, je, le) {
    let {
      origin: Me,
      across: ae,
      down: Re,
      texture: ne,
      rect: [Ye, re, oe, Ke],
      shade: ie
    } = le;
    const Ae = ae.x * Re.y - ae.y * Re.x;
    if (Math.abs(Ae) < 1e-9) return;
    const we = [Me.x, Me.x + ae.x, Me.x + Re.x, Me.x + ae.x + Re.x],
      Ne = [Me.y, Me.y + ae.y, Me.y + Re.y, Me.y + ae.y + Re.y],
      Pe = Math.max(0, Math.floor(Math.min(...we))),
      me = Math.min(je - 1, Math.ceil(Math.max(...we))),
      pe = Math.max(0, Math.floor(Math.min(...Ne))),
      ce = Math.min(je - 1, Math.ceil(Math.max(...Ne)));
    for (let ve = pe; ve <= ce; ve++)
      for (let le = Pe; le <= me; le++) {
        const we = le + .5 - Me.x,
          Ne = ve + .5 - Me.y,
          Pe = (we * Re.y - Ne * Re.x) / Ae,
          me = (ae.x * Ne - ae.y * we) / Ae;
        if (Pe < -fe || Pe > 1 + fe || me < -fe || me > 1 + fe) continue;
        const pe = ve * je + le;
        Qe[pe] = 1;
        const ce = Ye + Math.min(Math.max(Pe, 0), 1) * (oe - Ye),
          Se = re + Math.min(Math.max(me, 0), 1) * (Ke - re),
          he = Math.min(ne.width - 1, Math.floor(ce * ne.width)),
          Ge = 4 * (Math.min(ne.height - 1, Math.floor(Se * ne.height)) * ne.width + he),
          Fe = ne.pixels[Ge + 3] / 255;
        if (0 === Fe) continue;
        const ge = 4 * pe,
          te = ee[ge + 3] / 255 * (1 - Fe),
          Be = Fe + te;
        for (let Qe = 0; Qe < 3; Qe++) ee[ge + Qe] = (ne.pixels[Ge + Qe] * ie * Fe + ee[ge + Qe] * te) / Be;
        ee[ge + 3] = 255 * Be
      }
  }

  function Pe(ee, Qe, je) {
    const le = ee.get(Qe);
    if (void 0 === le) throw new Error(`no ${je} was sent for ${Qe.slice(0,100)}`);
    return le
  }
  const me = {
      pixelsOf(ee) {
        const Qe = new OffscreenCanvas(ee.width, ee.height),
          je = Qe.getContext("2d");
        if (!je) throw new Error("no 2D context");
        return je.drawImage(ee, 0, 0), ee.close(), {
          width: Qe.width,
          height: Qe.height,
          pixels: je.getImageData(0, 0, Qe.width, Qe.height).data
        }
      },
      async encode(ee, Qe) {
        const je = new OffscreenCanvas(Qe, Qe),
          le = je.getContext("2d");
        if (!le) throw new Error("no 2D context");
        le.putImageData(new ImageData(ee, Qe, Qe), 0, 0);
        const Me = await je.convertToBlob();
        return new Promise(((ee, Qe) => {
          const je = new FileReader;
          je.onload = () => {
            ee(je.result)
          }, je.onerror = () => {
            var ee;
            Qe(null !== (ee = je.error) && void 0 !== ee ? ee : new Error("the icon did not encode"))
          }, je.readAsDataURL(Me)
        }))
      }
    },
    pe = globalThis.WorkerGlobalScope;
  void 0 !== pe && globalThis instanceof pe && function(le, Me) {
    const Re = new Map,
      re = new Map,
      oe = (ee, Qe, je) => {
        (async () => {
          try {
            le.postMessage({
              type: "drawn",
              id: ee,
              url: await Me.encode(je(), Qe)
            })
          } catch (ae) {
            le.postMessage({
              type: "failed",
              message: String(ae)
            })
          }
        })()
      };
    le.onmessage = le => {
      let {
        data: fe
      } = le;
      if ("texture" === fe.type) Re.set(fe.url, Me.pixelsOf(fe.bitmap));
      else if ("model" === fe.type) re.set(fe.name, {
        geometry: fe.geometry,
        texture: Me.pixelsOf(fe.bitmap)
      });
      else if ("draw" === fe.type) {
        const {
          id: le,
          top: Me,
          left: Ye,
          right: re,
          itemType: me,
          size: pe,
          outlineWidth: ce
        } = fe;
        oe(le, pe, (() => function(le, Me, Re, Ye) {
          const re = ae(Re, Ye),
            oe = re * ee,
            ie = re * Qe,
            Ae = re * je,
            we = Math.max(...Me.boxes.map((ee => ee[4]))),
            fe = Re / 2,
            Pe = ie + (Re - ie - ie - we * Ae) / 2,
            me = (ee, Qe, je) => ({
              x: fe + (ee - je) * oe,
              y: Pe - ie + (ee + je) * ie + (we - Qe) * Ae
            }),
            pe = (ee, Qe, je, le, ae, Re) => ({
              origin: ee,
              across: {
                x: Qe.x - ee.x,
                y: Qe.y - ee.y
              },
              down: {
                x: je.x - ee.x,
                y: je.y - ee.y
              },
              texture: le,
              rect: Me.cropFaces ? ae : [0, 0, 1, 1],
              shade: Re
            }),
            ce = new Uint8ClampedArray(Re * Re * 4),
            ve = new Uint8Array(Re * Re),
            Se = ne;
          for (const [ee, Qe, je, ae, ne, Ke] of Me.boxes) {
            const Me = pe(me(ae, ne, Ke), me(ae, ne, je), me(ae, Qe, Ke), le.right, [1 - Ke, 1 - ne, 1 - je, 1 - Qe], Se.right),
              Ye = pe(me(ee, ne, Ke), me(ae, ne, Ke), me(ee, Qe, Ke), le.left, [ee, 1 - ne, ae, 1 - Qe], Se.left),
              re = pe(me(ee, ne, je), me(ae, ne, je), me(ee, ne, Ke), le.top, [ee, je, ae, Ke], Se.top);
            for (const ee of [Me, Ye, re]) Ne(ce, ve, Re, ee)
          }
          return Ke(ce, Re, Ye, (ee => 1 === ve[ee])), ce
        }({
          top: Pe(Re, Me, "texture"),
          left: Pe(Re, Ye, "texture"),
          right: Pe(Re, re, "texture")
        }, function(ee) {
          return "SlabBlock" === ee ? Ae : "StairsBlock" === ee ? we : ie
        }(me), pe, ce)))
      } else {
        const {
          id: ee,
          name: Qe,
          size: je,
          outlineWidth: le
        } = fe;
        oe(ee, je, (() => {
          const {
            geometry: ee,
            texture: Me
          } = Pe(re, Qe, "model");
          return Ye(ee, Me, je, le)
        }))
      }
    }, le.postMessage({
      type: "started"
    })
  }(globalThis, me)
})();