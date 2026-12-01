(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ee = __webpack_require__.u,
        Me = __webpack_require__.e,
        Pe = {},
        Be = {};
      __webpack_require__.u = function(Me) {
        return ee(Me) + (Pe.hasOwnProperty(Me) ? "?" + Pe[Me] : "")
      }, __webpack_require__.e = function(fe) {
        return Me(fe).catch((function(Me) {
          var Ee = Be.hasOwnProperty(fe) ? Be[fe] : 4;
          if (Ee < 1) {
            var Ne = ee(fe);
            if (Me.message = "Loading chunk " + fe + " failed after 4 retries.\n(" + Ne + ")", Me.request = Ne, Pe[fe] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Be[fe]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Me.code) {
              var Qe = __webpack_require__.miniCssF(fe);
              Me.message = Me.message.replace("Loading chunk", "Loading CSS chunk").replace(Ne, Qe), Me.request = Qe
            }
            throw Me
          }
          return new Promise((function(ee) {
            var Me = 4 - Ee + 1;
            setTimeout((function() {
              var Me = "cache-bust=" + Date.now();
              Pe[fe] = Me, Be[fe] = Ee - 1, ee(__webpack_require__.e(fe))
            }), function(ee) {
              return 500 * Math.pow(2, ee)
            }(Me))
          }))
        }))
      }
    }
  })();
  const ee = Math.SQRT1_2,
    Me = Math.SQRT1_2 / 2,
    Pe = Math.sqrt(3) / 2,
    Be = 2 * ee,
    fe = 2 * Me + Pe;

  function Ee(Me, Pe) {
    const Be = Pe > 0 ? Pe + 1 : 0,
      Ee = .6 * Me - Pe / ee;
    return Math.max(0, Math.min(Ee, (Me - 2 * Be) / fe))
  }
  const Ne = [15, 15, 15],
    Qe = {
      top: 1,
      left: .85,
      right: .7
    };

  function Fe(ee, Me, Pe, Ne) {
    const {
      vertices: Qe,
      uvs: Fe,
      indices: ge,
      shades: Ue
    } = ee, ke = function(ee, Me) {
      const Pe = Ee(ee, Me),
        Ne = Be * Pe,
        Qe = fe * Pe;
      return {
        left: (ee - Ne) / 2,
        top: (ee - Qe) / 2,
        width: Ne,
        height: Qe
      }
    }(Pe, Ne), ie = new Float32Array(Qe.length);
    for (let Be = 0; Be < Qe.length; Be += 3) ie[Be] = ke.left + Qe[Be] * ke.width, ie[Be + 1] = ke.top + Qe[Be + 1] * ke.height, ie[Be + 2] = Qe[Be + 2];
    const de = new Float32Array(Pe * Pe).fill(-1 / 0),
      me = new Uint8ClampedArray(Pe * Pe * 4),
      Oe = 255 * ee.alphaCutoff;
    for (let Be = 0; Be < ge.length; Be += 3) {
      const [ee, fe, Ee] = [ge[Be], ge[Be + 1], ge[Be + 2]], [Ne, Qe, Ke] = [3 * ee, 3 * fe, 3 * Ee], [ke, Re, ue, Ze, Se, re] = [ie[Ne], ie[Ne + 1], ie[Qe], ie[Qe + 1], ie[Ke], ie[Ke + 1]], Ie = (ue - ke) * (re - Re) - (Se - ke) * (Ze - Re);
      if (Math.abs(Ie) < 1e-9) continue;
      const De = Ue[Be / 3],
        [be, ve, ne, Ae, ae, oe] = [Fe[2 * ee], Fe[2 * ee + 1], Fe[2 * fe], Fe[2 * fe + 1], Fe[2 * Ee], Fe[2 * Ee + 1]],
        we = Math.max(0, Math.floor(Math.min(ke, ue, Se))),
        Je = Math.min(Pe - 1, Math.ceil(Math.max(ke, ue, Se))),
        Xe = Math.max(0, Math.floor(Math.min(Re, Ze, re))),
        le = Math.min(Pe - 1, Math.ceil(Math.max(Re, Ze, re)));
      for (let Be = Xe; Be <= le; Be++)
        for (let ee = we; ee <= Je; ee++) {
          const [fe, Ee] = [ee + .5, Be + .5], Fe = ((fe - ke) * (re - Re) - (Se - ke) * (Ee - Re)) / Ie, ge = ((ue - ke) * (Ee - Re) - (fe - ke) * (Ze - Re)) / Ie, Ue = 1 - Fe - ge;
          if (Ue < 0 || Fe < 0 || ge < 0) continue;
          const we = Ue * ie[Ne + 2] + Fe * ie[Qe + 2] + ge * ie[Ke + 2],
            Je = Be * Pe + ee;
          if (we <= de[Je]) continue;
          const Xe = Math.max(0, Math.min(Me.width - 1, Math.floor((Ue * be + Fe * ne + ge * ae) * Me.width))),
            le = 4 * (Math.max(0, Math.min(Me.height - 1, Math.floor((Ue * ve + Fe * Ae + ge * oe) * Me.height))) * Me.width + Xe);
          Me.pixels[le + 3] < Oe || (de[Je] = we, me[4 * Je] = Me.pixels[le] * De, me[4 * Je + 1] = Me.pixels[le + 1] * De, me[4 * Je + 2] = Me.pixels[le + 2] * De, me[4 * Je + 3] = 255)
        }
    }
    return Ke(me, Pe, Ne), me
  }
  let ge = NaN,
    Ue = new Int32Array(0);

  function Ke(ee, Me, Pe) {
    let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Me => 0 !== ee[4 * Me + 3];
    const fe = new Uint8Array(Me * Me);
    for (let Ne = 0; Ne < Me * Me; Ne++) fe[Ne] = Be(Ne) ? 1 : 0;
    const Ee = (ee, Pe) => ee >= 0 && Pe >= 0 && ee < Me && Pe < Me && 0 === fe[Pe * Me + ee],
      Qe = new Float32Array(Me * Me).fill(1 / 0),
      Fe = function(ee) {
        if (ee !== ge) {
          const Me = Math.ceil(ee + 1),
            Pe = [];
          for (let Be = -Me; Be <= Me; Be++)
            for (let fe = -Me; fe <= Me; fe++) {
              const Me = fe * fe + Be * Be;
              Me > 0 && Me < (ee + 1) ** 2 && Pe.push(fe, Be, Me)
            }
          ge = ee, Ue = Int32Array.from(Pe)
        }
        return Ue
      }(Pe);
    for (let Ne = 0; Ne < Me; Ne++)
      for (let ee = 0; ee < Me; ee++) {
        if (1 === fe[Ne * Me + ee] && (Ee(ee - 1, Ne) || Ee(ee + 1, Ne) || Ee(ee, Ne - 1) || Ee(ee, Ne + 1)))
          for (let Pe = 0; Pe < Fe.length; Pe += 3) {
            const Be = ee + Fe[Pe],
              fe = Ne + Fe[Pe + 1];
            if (Be >= 0 && fe >= 0 && Be < Me && fe < Me) {
              const ee = fe * Me + Be;
              Qe[ee] = Math.min(Qe[ee], Fe[Pe + 2])
            }
          }
      }
    for (let ge = 0; ge < Me * Me; ge++) 1 !== fe[ge] && Qe[ge] !== 1 / 0 && (ee.set(Ne, 4 * ge), ee[4 * ge + 3] = Math.round(255 * Math.min(1, Pe + 1 - Math.sqrt(Qe[ge]))))
  }
  const ke = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    ie = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    de = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const me = 1e-6;

  function Oe(ee, Me, Pe, Be) {
    let {
      origin: fe,
      across: Ee,
      down: Ne,
      texture: Qe,
      rect: [Fe, ge, Ue, Ke],
      shade: ke
    } = Be;
    const ie = Ee.x * Ne.y - Ee.y * Ne.x;
    if (Math.abs(ie) < 1e-9) return;
    const de = [fe.x, fe.x + Ee.x, fe.x + Ne.x, fe.x + Ee.x + Ne.x],
      Oe = [fe.y, fe.y + Ee.y, fe.y + Ne.y, fe.y + Ee.y + Ne.y],
      Re = Math.max(0, Math.floor(Math.min(...de))),
      ue = Math.min(Pe - 1, Math.ceil(Math.max(...de))),
      Ze = Math.max(0, Math.floor(Math.min(...Oe))),
      Se = Math.min(Pe - 1, Math.ceil(Math.max(...Oe)));
    for (let re = Ze; re <= Se; re++)
      for (let Be = Re; Be <= ue; Be++) {
        const de = Be + .5 - fe.x,
          Oe = re + .5 - fe.y,
          Re = (de * Ne.y - Oe * Ne.x) / ie,
          ue = (Ee.x * Oe - Ee.y * de) / ie;
        if (Re < -me || Re > 1 + me || ue < -me || ue > 1 + me) continue;
        const Ze = re * Pe + Be;
        Me[Ze] = 1;
        const Se = Fe + Math.min(Math.max(Re, 0), 1) * (Ue - Fe),
          Ie = ge + Math.min(Math.max(ue, 0), 1) * (Ke - ge),
          De = Math.min(Qe.width - 1, Math.floor(Se * Qe.width)),
          be = 4 * (Math.min(Qe.height - 1, Math.floor(Ie * Qe.height)) * Qe.width + De),
          ve = Qe.pixels[be + 3] / 255;
        if (0 === ve) continue;
        const ne = 4 * Ze,
          Ae = ee[ne + 3] / 255 * (1 - ve),
          ae = ve + Ae;
        for (let Me = 0; Me < 3; Me++) ee[ne + Me] = (Qe.pixels[be + Me] * ke * ve + ee[ne + Me] * Ae) / ae;
        ee[ne + 3] = 255 * ae
      }
  }

  function Re(ee, Me, Pe) {
    const Be = ee.get(Me);
    if (void 0 === Be) throw new Error(`no ${Pe} was sent for ${Me.slice(0,100)}`);
    return Be
  }
  const ue = {
      pixelsOf(ee) {
        const Me = new OffscreenCanvas(ee.width, ee.height),
          Pe = Me.getContext("2d");
        if (!Pe) throw new Error("no 2D context");
        return Pe.drawImage(ee, 0, 0), ee.close(), {
          width: Me.width,
          height: Me.height,
          pixels: Pe.getImageData(0, 0, Me.width, Me.height).data
        }
      },
      async encode(ee, Me) {
        const Pe = new OffscreenCanvas(Me, Me),
          Be = Pe.getContext("2d");
        if (!Be) throw new Error("no 2D context");
        Be.putImageData(new ImageData(ee, Me, Me), 0, 0);
        const fe = await Pe.convertToBlob();
        return new Promise(((ee, Me) => {
          const Pe = new FileReader;
          Pe.onload = () => {
            ee(Pe.result)
          }, Pe.onerror = () => {
            var ee;
            Me(null !== (ee = Pe.error) && void 0 !== ee ? ee : new Error("the icon did not encode"))
          }, Pe.readAsDataURL(fe)
        }))
      }
    },
    Ze = globalThis.WorkerGlobalScope;
  void 0 !== Ze && globalThis instanceof Ze && function(Be, fe) {
    const Ne = new Map,
      ge = new Map,
      Ue = (ee, Me, Pe) => {
        (async () => {
          try {
            Be.postMessage({
              type: "drawn",
              id: ee,
              url: await fe.encode(Pe(), Me)
            })
          } catch (Ee) {
            Be.postMessage({
              type: "failed",
              message: String(Ee)
            })
          }
        })()
      };
    Be.onmessage = Be => {
      let {
        data: me
      } = Be;
      if ("texture" === me.type) Ne.set(me.url, fe.pixelsOf(me.bitmap));
      else if ("model" === me.type) ge.set(me.name, {
        geometry: me.geometry,
        texture: fe.pixelsOf(me.bitmap)
      });
      else if ("draw" === me.type) {
        const {
          id: Be,
          top: fe,
          left: Fe,
          right: ge,
          itemType: ue,
          size: Ze,
          outlineWidth: Se
        } = me;
        Ue(Be, Ze, (() => function(Be, fe, Ne, Fe) {
          const ge = Ee(Ne, Fe),
            Ue = ge * ee,
            ke = ge * Me,
            ie = ge * Pe,
            de = Math.max(...fe.boxes.map((ee => ee[4]))),
            me = Ne / 2,
            Re = ke + (Ne - ke - ke - de * ie) / 2,
            ue = (ee, Me, Pe) => ({
              x: me + (ee - Pe) * Ue,
              y: Re - ke + (ee + Pe) * ke + (de - Me) * ie
            }),
            Ze = (ee, Me, Pe, Be, Ee, Ne) => ({
              origin: ee,
              across: {
                x: Me.x - ee.x,
                y: Me.y - ee.y
              },
              down: {
                x: Pe.x - ee.x,
                y: Pe.y - ee.y
              },
              texture: Be,
              rect: fe.cropFaces ? Ee : [0, 0, 1, 1],
              shade: Ne
            }),
            Se = new Uint8ClampedArray(Ne * Ne * 4),
            re = new Uint8Array(Ne * Ne),
            Ie = Qe;
          for (const [ee, Me, Pe, Ee, Qe, Ke] of fe.boxes) {
            const fe = Ze(ue(Ee, Qe, Ke), ue(Ee, Qe, Pe), ue(Ee, Me, Ke), Be.right, [1 - Ke, 1 - Qe, 1 - Pe, 1 - Me], Ie.right),
              Fe = Ze(ue(ee, Qe, Ke), ue(Ee, Qe, Ke), ue(ee, Me, Ke), Be.left, [ee, 1 - Qe, Ee, 1 - Me], Ie.left),
              ge = Ze(ue(ee, Qe, Pe), ue(Ee, Qe, Pe), ue(ee, Qe, Ke), Be.top, [ee, Pe, Ee, Ke], Ie.top);
            for (const ee of [fe, Fe, ge]) Oe(Se, re, Ne, ee)
          }
          return Ke(Se, Ne, Fe, (ee => 1 === re[ee])), Se
        }({
          top: Re(Ne, fe, "texture"),
          left: Re(Ne, Fe, "texture"),
          right: Re(Ne, ge, "texture")
        }, function(ee) {
          return "SlabBlock" === ee ? ie : "StairsBlock" === ee ? de : ke
        }(ue), Ze, Se)))
      } else {
        const {
          id: ee,
          name: Me,
          size: Pe,
          outlineWidth: Be
        } = me;
        Ue(ee, Pe, (() => {
          const {
            geometry: ee,
            texture: fe
          } = Re(ge, Me, "model");
          return Fe(ee, fe, Pe, Be)
        }))
      }
    }, Be.postMessage({
      type: "started"
    })
  }(globalThis, ue)
})();