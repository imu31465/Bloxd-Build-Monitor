export const id = 646;
export const ids = [646];
export const modules = {
  55507: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      _HDRTextureLoader: () => Ue
    });
    var Be = Pe(39549);
    class fe {
      static ConvertPanoramaToCubemap(ee, Me, Pe, Be) {
        let fe, Ee = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ne = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!ee) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (ee.length != Me * Pe * 3) {
          if (ee.length != Me * Pe * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          fe = 4
        } else fe = 3;
        return {
          front: this.CreateCubemapTexture(Be, this.FACE_FRONT, ee, Me, Pe, Ee, Ne, fe),
          back: this.CreateCubemapTexture(Be, this.FACE_BACK, ee, Me, Pe, Ee, Ne, fe),
          left: this.CreateCubemapTexture(Be, this.FACE_LEFT, ee, Me, Pe, Ee, Ne, fe),
          right: this.CreateCubemapTexture(Be, this.FACE_RIGHT, ee, Me, Pe, Ee, Ne, fe),
          up: this.CreateCubemapTexture(Be, this.FACE_UP, ee, Me, Pe, Ee, Ne, fe),
          down: this.CreateCubemapTexture(Be, this.FACE_DOWN, ee, Me, Pe, Ee, Ne, fe),
          size: Be,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
        const Fe = new ArrayBuffer(ee * ee * 4 * 3),
          ge = new Float32Array(Fe),
          Ue = Ee ? Math.max(1, Math.round(Be / 4 / ee)) : 1,
          Ke = 1 / Ue,
          ke = Ke * Ke,
          ie = Me[1].subtract(Me[0]).scale(Ke / ee),
          de = Me[3].subtract(Me[2]).scale(Ke / ee),
          me = 1 / ee;
        let Oe = 0;
        for (let Re = 0; Re < ee; Re++)
          for (let Ee = 0; Ee < Ue; Ee++) {
            let Ee = Me[0],
              Fe = Me[2];
            for (let Me = 0; Me < ee; Me++)
              for (let Ke = 0; Ke < Ue; Ke++) {
                const Ue = Fe.subtract(Ee).scale(Oe).add(Ee);
                Ue.normalize();
                const Ke = this.CalcProjectionSpherical(Ue, Pe, Be, fe, Qe, Ne);
                ge[Re * ee * 3 + 3 * Me + 0] += Ke.r * ke, ge[Re * ee * 3 + 3 * Me + 1] += Ke.g * ke, ge[Re * ee * 3 + 3 * Me + 2] += Ke.b * ke, Ee = Ee.add(ie), Fe = Fe.add(de)
              }
            Oe += me * Ke
          }
        return ge
      }
      static CalcProjectionSpherical(ee, Me, Pe, Be, fe, Ee) {
        let Ne = Math.atan2(ee.z, ee.x);
        const Qe = Math.acos(ee.y);
        for (; Ne < -Math.PI;) Ne += 2 * Math.PI;
        for (; Ne > Math.PI;) Ne -= 2 * Math.PI;
        let Fe = Ne / Math.PI;
        const ge = Qe / Math.PI;
        Fe = .5 * Fe + .5;
        let Ue = Math.round(Fe * Pe);
        Ue < 0 ? Ue = 0 : Ue >= Pe && (Ue = Pe - 1);
        let Ke = Math.round(ge * Be);
        Ke < 0 ? Ke = 0 : Ke >= Be && (Ke = Be - 1);
        const ke = Ee ? Be - Ke - 1 : Ke;
        return {
          r: Me[ke * Pe * fe + Ue * fe + 0],
          g: Me[ke * Pe * fe + Ue * fe + 1],
          b: Me[ke * Pe * fe + Ue * fe + 2]
        }
      }
    }

    function Ee(ee, Me, Pe, Be, fe, Ee) {
      fe > 0 ? (fe = function(ee, Me) {
        return Me > 1023 ? ee * Math.pow(2, 1023) * Math.pow(2, Me - 1023) : Me < -1074 ? ee * Math.pow(2, -1074) * Math.pow(2, Me + 1074) : ee * Math.pow(2, Me)
      }(1, fe - 136), ee[Ee + 0] = Me * fe, ee[Ee + 1] = Pe * fe, ee[Ee + 2] = Be * fe) : (ee[Ee + 0] = 0, ee[Ee + 1] = 0, ee[Ee + 2] = 0)
    }

    function Ne(ee, Me) {
      let Pe, Be = "";
      for (let fe = Me; fe < ee.length - Me && (Pe = String.fromCharCode(ee[fe]), "\n" != Pe); fe++) Be += Pe;
      return Be
    }

    function Qe(ee) {
      let Me = Ne(ee, 0);
      if ("#" != Me[0] || "?" != Me[1]) throw "Bad HDR Format.";
      let Pe = !1,
        Be = !1,
        fe = 0;
      do {
        fe += Me.length + 1, Me = Ne(ee, fe), "FORMAT=32-bit_rle_rgbe" == Me ? Be = !0 : 0 == Me.length && (Pe = !0)
      } while (!Pe);
      if (!Be) throw "HDR Bad header format, unsupported FORMAT";
      fe += Me.length + 1, Me = Ne(ee, fe);
      const Ee = /^-Y (.*) \+X (.*)$/g.exec(Me);
      if (!Ee || Ee.length < 3) throw "HDR Bad header format, no size";
      const Qe = parseInt(Ee[2]),
        Fe = parseInt(Ee[1]);
      if (Qe < 8 || Qe > 32767) throw "HDR Bad header format, unsupported size";
      return fe += Me.length + 1, {
        height: Fe,
        width: Qe,
        dataPosition: fe
      }
    }

    function Fe(ee, Me) {
      return function(ee, Me) {
        let Pe = Me.height;
        const Be = Me.width;
        let fe, Ne, Qe, Fe, Ue, Ke, ke, ie, de = Me.dataPosition;
        const me = new ArrayBuffer(4 * Be),
          Oe = new Uint8Array(me),
          Re = new ArrayBuffer(Me.width * Me.height * 4 * 3),
          ue = new Float32Array(Re);
        for (; Pe > 0;) {
          if (fe = ee[de++], Ne = ee[de++], Qe = ee[de++], Fe = ee[de++], 2 != fe || 2 != Ne || 128 & Qe || Me.width < 8 || Me.width > 32767) return ge(ee, Me);
          if ((Qe << 8 | Fe) != Be) throw "HDR Bad header format, wrong scan line width";
          for (Ke = 0, ie = 0; ie < 4; ie++)
            for (ke = (ie + 1) * Be; Ke < ke;)
              if (fe = ee[de++], Ne = ee[de++], fe > 128) {
                if (Ue = fe - 128, 0 == Ue || Ue > ke - Ke) throw "HDR Bad Format, bad scanline data (run)";
                for (; Ue-- > 0;) Oe[Ke++] = Ne
              } else {
                if (Ue = fe, 0 == Ue || Ue > ke - Ke) throw "HDR Bad Format, bad scanline data (non-run)";
                if (Oe[Ke++] = Ne, --Ue > 0)
                  for (let Me = 0; Me < Ue; Me++) Oe[Ke++] = ee[de++]
              } for (ie = 0; ie < Be; ie++) fe = Oe[ie], Ne = Oe[ie + Be], Qe = Oe[ie + 2 * Be], Fe = Oe[ie + 3 * Be], Ee(ue, fe, Ne, Qe, Fe, (Me.height - Pe) * Be * 3 + 3 * ie);
          Pe--
        }
        return ue
      }(ee, Me)
    }

    function ge(ee, Me) {
      let Pe = Me.height;
      const Be = Me.width;
      let fe, Ne, Qe, Fe, ge, Ue = Me.dataPosition;
      const Ke = new ArrayBuffer(Me.width * Me.height * 4 * 3),
        ke = new Float32Array(Ke);
      for (; Pe > 0;) {
        for (ge = 0; ge < Me.width; ge++) fe = ee[Ue++], Ne = ee[Ue++], Qe = ee[Ue++], Fe = ee[Ue++], Ee(ke, fe, Ne, Qe, Fe, (Me.height - Pe) * Be * 3 + 3 * ge);
        Pe--
      }
      return ke
    }
    fe.FACE_LEFT = [new Be.v(-1, -1, -1), new Be.v(1, -1, -1), new Be.v(-1, 1, -1), new Be.v(1, 1, -1)], fe.FACE_RIGHT = [new Be.v(1, -1, 1), new Be.v(-1, -1, 1), new Be.v(1, 1, 1), new Be.v(-1, 1, 1)], fe.FACE_FRONT = [new Be.v(1, -1, -1), new Be.v(1, -1, 1), new Be.v(1, 1, -1), new Be.v(1, 1, 1)], fe.FACE_BACK = [new Be.v(-1, -1, 1), new Be.v(-1, -1, -1), new Be.v(-1, 1, 1), new Be.v(-1, 1, -1)], fe.FACE_DOWN = [new Be.v(1, 1, -1), new Be.v(1, 1, 1), new Be.v(-1, 1, -1), new Be.v(-1, 1, 1)], fe.FACE_UP = [new Be.v(-1, -1, -1), new Be.v(-1, -1, 1), new Be.v(1, -1, -1), new Be.v(1, -1, 1)];
    class Ue {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(ee, Me, Pe) {
        const Be = new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength),
          fe = Qe(Be),
          Ee = Fe(Be, fe),
          Ne = fe.width * fe.height,
          ge = new Float32Array(4 * Ne);
        for (let Qe = 0; Qe < Ne; Qe += 1) ge[4 * Qe] = Ee[3 * Qe], ge[4 * Qe + 1] = Ee[3 * Qe + 1], ge[4 * Qe + 2] = Ee[3 * Qe + 2], ge[4 * Qe + 3] = 1;
        Pe(fe.width, fe.height, Me.generateMipMaps, !1, (() => {
          const ee = Me.xd();
          Me.type = 1, Me.format = 5, Me._gammaSpace = !1, ee._uploadDataToTextureDirectly(Me, ge)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);