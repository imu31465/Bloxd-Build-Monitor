export const id = 674;
export const ids = [674];
export const modules = {
  57645: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      _HDRTextureLoader: () => oe
    });
    var le = je(40916);
    class Me {
      static ConvertPanoramaToCubemap(ee, Qe, je, le) {
        let Me, ae = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Re = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!ee) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (ee.length != Qe * je * 3) {
          if (ee.length != Qe * je * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          Me = 4
        } else Me = 3;
        return {
          front: this.CreateCubemapTexture(le, this.FACE_FRONT, ee, Qe, je, ae, Re, Me),
          back: this.CreateCubemapTexture(le, this.FACE_BACK, ee, Qe, je, ae, Re, Me),
          left: this.CreateCubemapTexture(le, this.FACE_LEFT, ee, Qe, je, ae, Re, Me),
          right: this.CreateCubemapTexture(le, this.FACE_RIGHT, ee, Qe, je, ae, Re, Me),
          up: this.CreateCubemapTexture(le, this.FACE_UP, ee, Qe, je, ae, Re, Me),
          down: this.CreateCubemapTexture(le, this.FACE_DOWN, ee, Qe, je, ae, Re, Me),
          size: le,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(ee, Qe, je, le, Me, ae, Re, ne) {
        const Ye = new ArrayBuffer(ee * ee * 4 * 3),
          re = new Float32Array(Ye),
          oe = ae ? Math.max(1, Math.round(le / 4 / ee)) : 1,
          Ke = 1 / oe,
          ie = Ke * Ke,
          Ae = Qe[1].subtract(Qe[0]).scale(Ke / ee),
          we = Qe[3].subtract(Qe[2]).scale(Ke / ee),
          fe = 1 / ee;
        let Ne = 0;
        for (let Pe = 0; Pe < ee; Pe++)
          for (let ae = 0; ae < oe; ae++) {
            let ae = Qe[0],
              Ye = Qe[2];
            for (let Qe = 0; Qe < ee; Qe++)
              for (let Ke = 0; Ke < oe; Ke++) {
                const oe = Ye.subtract(ae).scale(Ne).add(ae);
                oe.normalize();
                const Ke = this.CalcProjectionSpherical(oe, je, le, Me, ne, Re);
                re[Pe * ee * 3 + 3 * Qe + 0] += Ke.r * ie, re[Pe * ee * 3 + 3 * Qe + 1] += Ke.g * ie, re[Pe * ee * 3 + 3 * Qe + 2] += Ke.b * ie, ae = ae.add(Ae), Ye = Ye.add(we)
              }
            Ne += fe * Ke
          }
        return re
      }
      static CalcProjectionSpherical(ee, Qe, je, le, Me, ae) {
        let Re = Math.atan2(ee.z, ee.x);
        const ne = Math.acos(ee.y);
        for (; Re < -Math.PI;) Re += 2 * Math.PI;
        for (; Re > Math.PI;) Re -= 2 * Math.PI;
        let Ye = Re / Math.PI;
        const re = ne / Math.PI;
        Ye = .5 * Ye + .5;
        let oe = Math.round(Ye * je);
        oe < 0 ? oe = 0 : oe >= je && (oe = je - 1);
        let Ke = Math.round(re * le);
        Ke < 0 ? Ke = 0 : Ke >= le && (Ke = le - 1);
        const ie = ae ? le - Ke - 1 : Ke;
        return {
          r: Qe[ie * je * Me + oe * Me + 0],
          g: Qe[ie * je * Me + oe * Me + 1],
          b: Qe[ie * je * Me + oe * Me + 2]
        }
      }
    }

    function ae(ee, Qe, je, le, Me, ae) {
      Me > 0 ? (Me = function(ee, Qe) {
        return Qe > 1023 ? ee * Math.pow(2, 1023) * Math.pow(2, Qe - 1023) : Qe < -1074 ? ee * Math.pow(2, -1074) * Math.pow(2, Qe + 1074) : ee * Math.pow(2, Qe)
      }(1, Me - 136), ee[ae + 0] = Qe * Me, ee[ae + 1] = je * Me, ee[ae + 2] = le * Me) : (ee[ae + 0] = 0, ee[ae + 1] = 0, ee[ae + 2] = 0)
    }

    function Re(ee, Qe) {
      let je, le = "";
      for (let Me = Qe; Me < ee.length - Qe && (je = String.fromCharCode(ee[Me]), "\n" != je); Me++) le += je;
      return le
    }

    function ne(ee) {
      let Qe = Re(ee, 0);
      if ("#" != Qe[0] || "?" != Qe[1]) throw "Bad HDR Format.";
      let je = !1,
        le = !1,
        Me = 0;
      do {
        Me += Qe.length + 1, Qe = Re(ee, Me), "FORMAT=32-bit_rle_rgbe" == Qe ? le = !0 : 0 == Qe.length && (je = !0)
      } while (!je);
      if (!le) throw "HDR Bad header format, unsupported FORMAT";
      Me += Qe.length + 1, Qe = Re(ee, Me);
      const ae = /^-Y (.*) \+X (.*)$/g.exec(Qe);
      if (!ae || ae.length < 3) throw "HDR Bad header format, no size";
      const ne = parseInt(ae[2]),
        Ye = parseInt(ae[1]);
      if (ne < 8 || ne > 32767) throw "HDR Bad header format, unsupported size";
      return Me += Qe.length + 1, {
        height: Ye,
        width: ne,
        dataPosition: Me
      }
    }

    function Ye(ee, Qe) {
      return function(ee, Qe) {
        let je = Qe.height;
        const le = Qe.width;
        let Me, Re, ne, Ye, oe, Ke, ie, Ae, we = Qe.dataPosition;
        const fe = new ArrayBuffer(4 * le),
          Ne = new Uint8Array(fe),
          Pe = new ArrayBuffer(Qe.width * Qe.height * 4 * 3),
          me = new Float32Array(Pe);
        for (; je > 0;) {
          if (Me = ee[we++], Re = ee[we++], ne = ee[we++], Ye = ee[we++], 2 != Me || 2 != Re || 128 & ne || Qe.width < 8 || Qe.width > 32767) return re(ee, Qe);
          if ((ne << 8 | Ye) != le) throw "HDR Bad header format, wrong scan line width";
          for (Ke = 0, Ae = 0; Ae < 4; Ae++)
            for (ie = (Ae + 1) * le; Ke < ie;)
              if (Me = ee[we++], Re = ee[we++], Me > 128) {
                if (oe = Me - 128, 0 == oe || oe > ie - Ke) throw "HDR Bad Format, bad scanline data (run)";
                for (; oe-- > 0;) Ne[Ke++] = Re
              } else {
                if (oe = Me, 0 == oe || oe > ie - Ke) throw "HDR Bad Format, bad scanline data (non-run)";
                if (Ne[Ke++] = Re, --oe > 0)
                  for (let Qe = 0; Qe < oe; Qe++) Ne[Ke++] = ee[we++]
              } for (Ae = 0; Ae < le; Ae++) Me = Ne[Ae], Re = Ne[Ae + le], ne = Ne[Ae + 2 * le], Ye = Ne[Ae + 3 * le], ae(me, Me, Re, ne, Ye, (Qe.height - je) * le * 3 + 3 * Ae);
          je--
        }
        return me
      }(ee, Qe)
    }

    function re(ee, Qe) {
      let je = Qe.height;
      const le = Qe.width;
      let Me, Re, ne, Ye, re, oe = Qe.dataPosition;
      const Ke = new ArrayBuffer(Qe.width * Qe.height * 4 * 3),
        ie = new Float32Array(Ke);
      for (; je > 0;) {
        for (re = 0; re < Qe.width; re++) Me = ee[oe++], Re = ee[oe++], ne = ee[oe++], Ye = ee[oe++], ae(ie, Me, Re, ne, Ye, (Qe.height - je) * le * 3 + 3 * re);
        je--
      }
      return ie
    }
    Me.FACE_LEFT = [new le.q(-1, -1, -1), new le.q(1, -1, -1), new le.q(-1, 1, -1), new le.q(1, 1, -1)], Me.FACE_RIGHT = [new le.q(1, -1, 1), new le.q(-1, -1, 1), new le.q(1, 1, 1), new le.q(-1, 1, 1)], Me.FACE_FRONT = [new le.q(1, -1, -1), new le.q(1, -1, 1), new le.q(1, 1, -1), new le.q(1, 1, 1)], Me.FACE_BACK = [new le.q(-1, -1, 1), new le.q(-1, -1, -1), new le.q(-1, 1, 1), new le.q(-1, 1, -1)], Me.FACE_DOWN = [new le.q(1, 1, -1), new le.q(1, 1, 1), new le.q(-1, 1, -1), new le.q(-1, 1, 1)], Me.FACE_UP = [new le.q(-1, -1, -1), new le.q(-1, -1, 1), new le.q(1, -1, -1), new le.q(1, -1, 1)];
    class oe {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(ee, Qe, je) {
        const le = new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength),
          Me = ne(le),
          ae = Ye(le, Me),
          Re = Me.width * Me.height,
          re = new Float32Array(4 * Re);
        for (let ne = 0; ne < Re; ne += 1) re[4 * ne] = ae[3 * ne], re[4 * ne + 1] = ae[3 * ne + 1], re[4 * ne + 2] = ae[3 * ne + 2], re[4 * ne + 3] = 1;
        je(Me.width, Me.height, Qe.generateMipMaps, !1, (() => {
          const ee = Qe.Dw();
          Qe.type = 1, Qe.format = 5, Qe._gammaSpace = !1, ee._uploadDataToTextureDirectly(Qe, re)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);