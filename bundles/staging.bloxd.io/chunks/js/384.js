export const id = 384;
export const ids = [384];
export const modules = {
  55639: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      _HDRTextureLoader: () => Qe
    });
    var Me = Ne(43110);
    class qe {
      static ConvertPanoramaToCubemap(ee, Pe, Ne, Me) {
        let qe, ye = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ye = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!ee) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (ee.length != Pe * Ne * 3) {
          if (ee.length != Pe * Ne * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          qe = 4
        } else qe = 3;
        return {
          front: this.CreateCubemapTexture(Me, this.FACE_FRONT, ee, Pe, Ne, ye, Ye, qe),
          back: this.CreateCubemapTexture(Me, this.FACE_BACK, ee, Pe, Ne, ye, Ye, qe),
          left: this.CreateCubemapTexture(Me, this.FACE_LEFT, ee, Pe, Ne, ye, Ye, qe),
          right: this.CreateCubemapTexture(Me, this.FACE_RIGHT, ee, Pe, Ne, ye, Ye, qe),
          up: this.CreateCubemapTexture(Me, this.FACE_UP, ee, Pe, Ne, ye, Ye, qe),
          down: this.CreateCubemapTexture(Me, this.FACE_DOWN, ee, Pe, Ne, ye, Ye, qe),
          size: Me,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(ee, Pe, Ne, Me, qe, ye, Ye, te) {
        const le = new ArrayBuffer(ee * ee * 4 * 3),
          se = new Float32Array(le),
          Qe = ye ? Math.max(1, Math.round(Me / 4 / ee)) : 1,
          xe = 1 / Qe,
          Re = xe * xe,
          Le = Pe[1].subtract(Pe[0]).scale(xe / ee),
          me = Pe[3].subtract(Pe[2]).scale(xe / ee),
          he = 1 / ee;
        let ue = 0;
        for (let He = 0; He < ee; He++)
          for (let ye = 0; ye < Qe; ye++) {
            let ye = Pe[0],
              le = Pe[2];
            for (let Pe = 0; Pe < ee; Pe++)
              for (let xe = 0; xe < Qe; xe++) {
                const Qe = le.subtract(ye).scale(ue).add(ye);
                Qe.normalize();
                const xe = this.CalcProjectionSpherical(Qe, Ne, Me, qe, te, Ye);
                se[He * ee * 3 + 3 * Pe + 0] += xe.r * Re, se[He * ee * 3 + 3 * Pe + 1] += xe.g * Re, se[He * ee * 3 + 3 * Pe + 2] += xe.b * Re, ye = ye.add(Le), le = le.add(me)
              }
            ue += he * xe
          }
        return se
      }
      static CalcProjectionSpherical(ee, Pe, Ne, Me, qe, ye) {
        let Ye = Math.atan2(ee.z, ee.x);
        const te = Math.acos(ee.y);
        for (; Ye < -Math.PI;) Ye += 2 * Math.PI;
        for (; Ye > Math.PI;) Ye -= 2 * Math.PI;
        let le = Ye / Math.PI;
        const se = te / Math.PI;
        le = .5 * le + .5;
        let Qe = Math.round(le * Ne);
        Qe < 0 ? Qe = 0 : Qe >= Ne && (Qe = Ne - 1);
        let xe = Math.round(se * Me);
        xe < 0 ? xe = 0 : xe >= Me && (xe = Me - 1);
        const Re = ye ? Me - xe - 1 : xe;
        return {
          r: Pe[Re * Ne * qe + Qe * qe + 0],
          g: Pe[Re * Ne * qe + Qe * qe + 1],
          b: Pe[Re * Ne * qe + Qe * qe + 2]
        }
      }
    }

    function ye(ee, Pe, Ne, Me, qe, ye) {
      qe > 0 ? (qe = function(ee, Pe) {
        return Pe > 1023 ? ee * Math.pow(2, 1023) * Math.pow(2, Pe - 1023) : Pe < -1074 ? ee * Math.pow(2, -1074) * Math.pow(2, Pe + 1074) : ee * Math.pow(2, Pe)
      }(1, qe - 136), ee[ye + 0] = Pe * qe, ee[ye + 1] = Ne * qe, ee[ye + 2] = Me * qe) : (ee[ye + 0] = 0, ee[ye + 1] = 0, ee[ye + 2] = 0)
    }

    function Ye(ee, Pe) {
      let Ne, Me = "";
      for (let qe = Pe; qe < ee.length - Pe && (Ne = String.fromCharCode(ee[qe]), "\n" != Ne); qe++) Me += Ne;
      return Me
    }

    function te(ee) {
      let Pe = Ye(ee, 0);
      if ("#" != Pe[0] || "?" != Pe[1]) throw "Bad HDR Format.";
      let Ne = !1,
        Me = !1,
        qe = 0;
      do {
        qe += Pe.length + 1, Pe = Ye(ee, qe), "FORMAT=32-bit_rle_rgbe" == Pe ? Me = !0 : 0 == Pe.length && (Ne = !0)
      } while (!Ne);
      if (!Me) throw "HDR Bad header format, unsupported FORMAT";
      qe += Pe.length + 1, Pe = Ye(ee, qe);
      const ye = /^-Y (.*) \+X (.*)$/g.exec(Pe);
      if (!ye || ye.length < 3) throw "HDR Bad header format, no size";
      const te = parseInt(ye[2]),
        le = parseInt(ye[1]);
      if (te < 8 || te > 32767) throw "HDR Bad header format, unsupported size";
      return qe += Pe.length + 1, {
        height: le,
        width: te,
        dataPosition: qe
      }
    }

    function le(ee, Pe) {
      return function(ee, Pe) {
        let Ne = Pe.height;
        const Me = Pe.width;
        let qe, Ye, te, le, Qe, xe, Re, Le, me = Pe.dataPosition;
        const he = new ArrayBuffer(4 * Me),
          ue = new Uint8Array(he),
          He = new ArrayBuffer(Pe.width * Pe.height * 4 * 3),
          Xe = new Float32Array(He);
        for (; Ne > 0;) {
          if (qe = ee[me++], Ye = ee[me++], te = ee[me++], le = ee[me++], 2 != qe || 2 != Ye || 128 & te || Pe.width < 8 || Pe.width > 32767) return se(ee, Pe);
          if ((te << 8 | le) != Me) throw "HDR Bad header format, wrong scan line width";
          for (xe = 0, Le = 0; Le < 4; Le++)
            for (Re = (Le + 1) * Me; xe < Re;)
              if (qe = ee[me++], Ye = ee[me++], qe > 128) {
                if (Qe = qe - 128, 0 == Qe || Qe > Re - xe) throw "HDR Bad Format, bad scanline data (run)";
                for (; Qe-- > 0;) ue[xe++] = Ye
              } else {
                if (Qe = qe, 0 == Qe || Qe > Re - xe) throw "HDR Bad Format, bad scanline data (non-run)";
                if (ue[xe++] = Ye, --Qe > 0)
                  for (let Pe = 0; Pe < Qe; Pe++) ue[xe++] = ee[me++]
              } for (Le = 0; Le < Me; Le++) qe = ue[Le], Ye = ue[Le + Me], te = ue[Le + 2 * Me], le = ue[Le + 3 * Me], ye(Xe, qe, Ye, te, le, (Pe.height - Ne) * Me * 3 + 3 * Le);
          Ne--
        }
        return Xe
      }(ee, Pe)
    }

    function se(ee, Pe) {
      let Ne = Pe.height;
      const Me = Pe.width;
      let qe, Ye, te, le, se, Qe = Pe.dataPosition;
      const xe = new ArrayBuffer(Pe.width * Pe.height * 4 * 3),
        Re = new Float32Array(xe);
      for (; Ne > 0;) {
        for (se = 0; se < Pe.width; se++) qe = ee[Qe++], Ye = ee[Qe++], te = ee[Qe++], le = ee[Qe++], ye(Re, qe, Ye, te, le, (Pe.height - Ne) * Me * 3 + 3 * se);
        Ne--
      }
      return Re
    }
    qe.FACE_LEFT = [new Me.q(-1, -1, -1), new Me.q(1, -1, -1), new Me.q(-1, 1, -1), new Me.q(1, 1, -1)], qe.FACE_RIGHT = [new Me.q(1, -1, 1), new Me.q(-1, -1, 1), new Me.q(1, 1, 1), new Me.q(-1, 1, 1)], qe.FACE_FRONT = [new Me.q(1, -1, -1), new Me.q(1, -1, 1), new Me.q(1, 1, -1), new Me.q(1, 1, 1)], qe.FACE_BACK = [new Me.q(-1, -1, 1), new Me.q(-1, -1, -1), new Me.q(-1, 1, 1), new Me.q(-1, 1, -1)], qe.FACE_DOWN = [new Me.q(1, 1, -1), new Me.q(1, 1, 1), new Me.q(-1, 1, -1), new Me.q(-1, 1, 1)], qe.FACE_UP = [new Me.q(-1, -1, -1), new Me.q(-1, -1, 1), new Me.q(1, -1, -1), new Me.q(1, -1, 1)];
    class Qe {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(ee, Pe, Ne) {
        const Me = new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength),
          qe = te(Me),
          ye = le(Me, qe),
          Ye = qe.width * qe.height,
          se = new Float32Array(4 * Ye);
        for (let te = 0; te < Ye; te += 1) se[4 * te] = ye[3 * te], se[4 * te + 1] = ye[3 * te + 1], se[4 * te + 2] = ye[3 * te + 2], se[4 * te + 3] = 1;
        Ne(qe.width, qe.height, Pe.generateMipMaps, !1, (() => {
          const ee = Pe.IH();
          Pe.type = 1, Pe.format = 5, Pe._gammaSpace = !1, ee._uploadDataToTextureDirectly(Pe, se)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);