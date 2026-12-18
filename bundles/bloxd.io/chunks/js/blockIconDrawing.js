export const id = 2;
export const ids = [2];
export const modules = {
  65731: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      drawBlockIcon: () => de,
      drawBlockIconUrl: () => Ve,
      getDrawnBlockIcon: () => Xe,
      resetBlockIconDrawingForTests: () => he
    });
    var Me = Ne(55461);
    const qe = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      ye = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      Ye = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const te = 1e-6;

    function le(ee, Pe, Ne, Me) {
      let {
        origin: qe,
        across: ye,
        down: Ye,
        texture: le,
        rect: [se, Qe, xe, Re],
        shade: Le
      } = Me;
      const me = ye.x * Ye.y - ye.y * Ye.x;
      if (Math.abs(me) < 1e-9) return;
      const he = [qe.x, qe.x + ye.x, qe.x + Ye.x, qe.x + ye.x + Ye.x],
        ue = [qe.y, qe.y + ye.y, qe.y + Ye.y, qe.y + ye.y + Ye.y],
        He = Math.max(0, Math.floor(Math.min(...he))),
        Xe = Math.min(Ne - 1, Math.ceil(Math.max(...he))),
        de = Math.max(0, Math.floor(Math.min(...ue))),
        Ve = Math.min(Ne - 1, Math.ceil(Math.max(...ue)));
      for (let Fe = de; Fe <= Ve; Fe++)
        for (let Me = He; Me <= Xe; Me++) {
          const he = Me + .5 - qe.x,
            ue = Fe + .5 - qe.y,
            He = (he * Ye.y - ue * Ye.x) / me,
            Xe = (ye.x * ue - ye.y * he) / me;
          if (He < -te || He > 1 + te || Xe < -te || Xe > 1 + te) continue;
          const de = Fe * Ne + Me;
          Pe[de] = 1;
          const Ve = se + Math.min(Math.max(He, 0), 1) * (xe - se),
            Se = Qe + Math.min(Math.max(Xe, 0), 1) * (Re - Qe),
            Ze = Math.min(le.width - 1, Math.floor(Ve * le.width)),
            je = 4 * (Math.min(le.height - 1, Math.floor(Se * le.height)) * le.width + Ze),
            Ke = le.pixels[je + 3] / 255;
          if (0 === Ke) continue;
          const ze = 4 * de,
            We = ee[ze + 3] / 255 * (1 - Ke),
            ke = Ke + We;
          for (let Pe = 0; Pe < 3; Pe++) ee[ze + Pe] = (le.pixels[je + Pe] * Le * Ke + ee[ze + Pe] * We) / ke;
          ee[ze + 3] = 255 * ke
        }
    }
    var se = Ne(44077),
      Qe = Ne(38609);
    const xe = new Map,
      Re = new Map,
      Le = new Map,
      me = new Map;

    function he() {
      xe.clear(), Re.clear(), Le.clear(), me.clear()
    }

    function ue(ee, Pe, Ne) {
      return `${Pe}|${Ne}|${ee}`
    }

    function He(ee, Pe, Ne) {
      let Me = ee.get(Pe);
      return void 0 === Me && (Me = Ne().catch((Ne => {
        throw ee.delete(Pe), Ne
      })), ee.set(Pe, Me)), Me
    }

    function Xe(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Re.get(ue(ee, Pe, Ne))
    }

    function de(ee, Pe, Ne, Me) {
      const qe = ue(ee, Pe, Ne);
      return He(xe, qe, (async () => {
        const ye = await Fe(Me(ee), Pe, Ne);
        return Re.set(qe, ye), ye
      }))
    }

    function Ve(ee, Pe, Ne, Me) {
      return He(Le, ue(ee, Pe, Ne), (async () => {
        const qe = Me(ee),
          ye = await (0, se.b)(qe, Pe, Ne);
        if (null !== ye) return ye;
        const Ye = await Fe(qe, Pe, Ne);
        return (0, Qe.z)("encodeMs", (() => Ye.toDataURL()))
      }))
    }
    async function Fe(ee, Pe, Ne) {
      let {
        top: te,
        left: se,
        right: xe,
        itemType: Re
      } = ee;
      const [Le, me, he] = await Promise.all([Se(te), Se(se), Se(xe)]);
      return (0, Qe.t)(!1), (0, Qe.z)("rasterMs", (() => {
        const ee = function(ee, Pe, Ne, qe) {
            const ye = (0, Me.k)(Ne, qe),
              Ye = ye * Me.c.across,
              te = ye * Me.c.down,
              se = ye * Me.c.up,
              Qe = Math.max(...Pe.boxes.map((ee => ee[4]))),
              xe = Ne / 2,
              Re = te + (Ne - te - te - Qe * se) / 2,
              Le = (ee, Pe, Ne) => ({
                x: xe + (ee - Ne) * Ye,
                y: Re - te + (ee + Ne) * te + (Qe - Pe) * se
              }),
              me = (ee, Ne, Me, qe, ye, Ye) => ({
                origin: ee,
                across: {
                  x: Ne.x - ee.x,
                  y: Ne.y - ee.y
                },
                down: {
                  x: Me.x - ee.x,
                  y: Me.y - ee.y
                },
                texture: qe,
                rect: Pe.cropFaces ? ye : [0, 0, 1, 1],
                shade: Ye
              }),
              he = new Uint8ClampedArray(Ne * Ne * 4),
              ue = new Uint8Array(Ne * Ne),
              He = Me.g;
            for (const [Me, Xe, de, Ve, Fe, Se] of Pe.boxes) {
              const Pe = me(Le(Ve, Fe, Se), Le(Ve, Fe, de), Le(Ve, Xe, Se), ee.right, [1 - Se, 1 - Fe, 1 - de, 1 - Xe], He.right),
                qe = me(Le(Me, Fe, Se), Le(Ve, Fe, Se), Le(Me, Xe, Se), ee.left, [Me, 1 - Fe, Ve, 1 - Xe], He.left),
                ye = me(Le(Me, Fe, de), Le(Ve, Fe, de), Le(Me, Fe, Se), ee.top, [Me, de, Ve, Se], He.top);
              for (const ee of [Pe, qe, ye]) le(he, ue, Ne, ee)
            }
            return (0, Me.m)(he, Ne, qe, (ee => 1 === ue[ee])), he
          }({
            top: Le,
            left: me,
            right: he
          }, function(ee) {
            return "SlabBlock" === ee ? ye : "StairsBlock" === ee ? Ye : qe
          }(Re), Pe, Ne),
          te = document.createElement("canvas");
        te.width = Pe, te.height = Pe;
        const se = te.getContext("2d", {
          willReadFrequently: !0
        });
        if (!se) throw new Error("Failed to get 2D context");
        return se.putImageData(new ImageData(ee, Pe, Pe), 0, 0), te
      }))
    }

    function Se(ee) {
      return He(me, ee, (async () => {
        const Pe = await (0, se.i)(ee);
        return (0, Qe.z)("textureMs", (() => {
          const ee = document.createElement("canvas");
          ee.width = Pe.width, ee.height = Pe.height;
          const Ne = ee.getContext("2d", {
            willReadFrequently: !0
          });
          if (!Ne) throw new Error("Failed to get 2D context");
          return Ne.drawImage(Pe, 0, 0), {
            width: Pe.width,
            height: Pe.height,
            pixels: Ne.getImageData(0, 0, Pe.width, Pe.height).data
          }
        }))
      }))
    }
  },
  55461: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Me,
      g: () => le,
      k: () => Ye,
      m: () => Re,
      q: () => se
    });
    const Me = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      qe = .6,
      ye = {
        width: 2 * Me.across,
        height: 2 * Me.down + Me.up
      };

    function Ye(ee, Pe) {
      const Ne = Pe > 0 ? Pe + 1 : 0,
        Ye = ee * qe - Pe / Me.across;
      return Math.max(0, Math.min(Ye, (ee - 2 * Ne) / ye.height))
    }
    const te = [15, 15, 15],
      le = {
        top: 1,
        left: .85,
        right: .7
      };

    function se(ee, Pe, Ne, Me) {
      const {
        vertices: qe,
        uvs: te,
        indices: le,
        shades: se
      } = ee, Qe = function(ee, Pe) {
        const Ne = Ye(ee, Pe),
          Me = ye.width * Ne,
          qe = ye.height * Ne;
        return {
          left: (ee - Me) / 2,
          top: (ee - qe) / 2,
          width: Me,
          height: qe
        }
      }(Ne, Me), xe = new Float32Array(qe.length);
      for (let ye = 0; ye < qe.length; ye += 3) xe[ye] = Qe.left + qe[ye] * Qe.width, xe[ye + 1] = Qe.top + qe[ye + 1] * Qe.height, xe[ye + 2] = qe[ye + 2];
      const Le = new Float32Array(Ne * Ne).fill(-1 / 0),
        me = new Uint8ClampedArray(Ne * Ne * 4),
        he = 255 * ee.alphaCutoff;
      for (let ye = 0; ye < le.length; ye += 3) {
        const [ee, Me, qe] = [le[ye], le[ye + 1], le[ye + 2]], [Ye, Qe, Re] = [3 * ee, 3 * Me, 3 * qe], [ue, He, Xe, de, Ve, Fe] = [xe[Ye], xe[Ye + 1], xe[Qe], xe[Qe + 1], xe[Re], xe[Re + 1]], Se = (Xe - ue) * (Fe - He) - (Ve - ue) * (de - He);
        if (Math.abs(Se) < 1e-9) continue;
        const Ze = se[ye / 3],
          [je, Ke, ze, We, ke, De] = [te[2 * ee], te[2 * ee + 1], te[2 * Me], te[2 * Me + 1], te[2 * qe], te[2 * qe + 1]],
          Je = Math.max(0, Math.floor(Math.min(ue, Xe, Ve))),
          ve = Math.min(Ne - 1, Math.ceil(Math.max(ue, Xe, Ve))),
          pe = Math.max(0, Math.floor(Math.min(He, de, Fe))),
          Ae = Math.min(Ne - 1, Math.ceil(Math.max(He, de, Fe)));
        for (let ye = pe; ye <= Ae; ye++)
          for (let ee = Je; ee <= ve; ee++) {
            const [Me, qe] = [ee + .5, ye + .5], te = ((Me - ue) * (Fe - He) - (Ve - ue) * (qe - He)) / Se, le = ((Xe - ue) * (qe - He) - (Me - ue) * (de - He)) / Se, se = 1 - te - le;
            if (se < 0 || te < 0 || le < 0) continue;
            const Je = se * xe[Ye + 2] + te * xe[Qe + 2] + le * xe[Re + 2],
              ve = ye * Ne + ee;
            if (Je <= Le[ve]) continue;
            const pe = Math.max(0, Math.min(Pe.width - 1, Math.floor((se * je + te * ze + le * ke) * Pe.width))),
              Ae = 4 * (Math.max(0, Math.min(Pe.height - 1, Math.floor((se * Ke + te * We + le * De) * Pe.height))) * Pe.width + pe);
            Pe.pixels[Ae + 3] < he || (Le[ve] = Je, me[4 * ve] = Pe.pixels[Ae] * Ze, me[4 * ve + 1] = Pe.pixels[Ae + 1] * Ze, me[4 * ve + 2] = Pe.pixels[Ae + 2] * Ze, me[4 * ve + 3] = 255)
          }
      }
      return Re(me, Ne, Me), me
    }
    let Qe = NaN,
      xe = new Int32Array(0);

    function Re(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Pe => 0 !== ee[4 * Pe + 3];
      const qe = new Uint8Array(Pe * Pe);
      for (let te = 0; te < Pe * Pe; te++) qe[te] = Me(te) ? 1 : 0;
      const ye = (ee, Ne) => ee >= 0 && Ne >= 0 && ee < Pe && Ne < Pe && 0 === qe[Ne * Pe + ee],
        Ye = new Float32Array(Pe * Pe).fill(1 / 0),
        le = function(ee) {
          if (ee !== Qe) {
            const Pe = Math.ceil(ee + 1),
              Ne = [];
            for (let Me = -Pe; Me <= Pe; Me++)
              for (let qe = -Pe; qe <= Pe; qe++) {
                const Pe = qe * qe + Me * Me;
                Pe > 0 && Pe < (ee + 1) ** 2 && Ne.push(qe, Me, Pe)
              }
            Qe = ee, xe = Int32Array.from(Ne)
          }
          return xe
        }(Ne);
      for (let te = 0; te < Pe; te++)
        for (let ee = 0; ee < Pe; ee++) {
          if (1 === qe[te * Pe + ee] && (ye(ee - 1, te) || ye(ee + 1, te) || ye(ee, te - 1) || ye(ee, te + 1)))
            for (let Ne = 0; Ne < le.length; Ne += 3) {
              const Me = ee + le[Ne],
                qe = te + le[Ne + 1];
              if (Me >= 0 && qe >= 0 && Me < Pe && qe < Pe) {
                const ee = qe * Pe + Me;
                Ye[ee] = Math.min(Ye[ee], le[Ne + 2])
              }
            }
        }
      for (let se = 0; se < Pe * Pe; se++) 1 !== qe[se] && Ye[se] !== 1 / 0 && (ee.set(te, 4 * se), ee[4 * se + 3] = Math.round(255 * Math.min(1, Ne + 1 - Math.sqrt(Ye[se]))))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);