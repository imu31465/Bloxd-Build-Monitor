export const id = 384;
export const ids = [384];
export const modules = {
  55981: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      _HDRTextureLoader: () => Kw
    });
    var Fw = Uw(43082);
    class Dw {
      static ConvertPanoramaToCubemap(ww, Pw, Uw, Fw) {
        let Dw, uw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          jw = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!ww) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (ww.length != Pw * Uw * 3) {
          if (ww.length != Pw * Uw * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          Dw = 4
        } else Dw = 3;
        return {
          front: this.CreateCubemapTexture(Fw, this.FACE_FRONT, ww, Pw, Uw, uw, jw, Dw),
          back: this.CreateCubemapTexture(Fw, this.FACE_BACK, ww, Pw, Uw, uw, jw, Dw),
          left: this.CreateCubemapTexture(Fw, this.FACE_LEFT, ww, Pw, Uw, uw, jw, Dw),
          right: this.CreateCubemapTexture(Fw, this.FACE_RIGHT, ww, Pw, Uw, uw, jw, Dw),
          up: this.CreateCubemapTexture(Fw, this.FACE_UP, ww, Pw, Uw, uw, jw, Dw),
          down: this.CreateCubemapTexture(Fw, this.FACE_DOWN, ww, Pw, Uw, uw, jw, Dw),
          size: Fw,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(ww, Pw, Uw, Fw, Dw, uw, jw, pw) {
        const ow = new ArrayBuffer(ww * ww * 4 * 3),
          Lw = new Float32Array(ow),
          Kw = uw ? Math.max(1, Math.round(Fw / 4 / ww)) : 1,
          tw = 1 / Kw,
          ew = tw * tw,
          Qw = Pw[1].subtract(Pw[0]).scale(tw / ww),
          hw = Pw[3].subtract(Pw[2]).scale(tw / ww),
          Ew = 1 / ww;
        let Zw = 0;
        for (let gw = 0; gw < ww; gw++)
          for (let uw = 0; uw < Kw; uw++) {
            let uw = Pw[0],
              ow = Pw[2];
            for (let Pw = 0; Pw < ww; Pw++)
              for (let tw = 0; tw < Kw; tw++) {
                const Kw = ow.subtract(uw).scale(Zw).add(uw);
                Kw.normalize();
                const tw = this.CalcProjectionSpherical(Kw, Uw, Fw, Dw, pw, jw);
                Lw[gw * ww * 3 + 3 * Pw + 0] += tw.r * ew, Lw[gw * ww * 3 + 3 * Pw + 1] += tw.g * ew, Lw[gw * ww * 3 + 3 * Pw + 2] += tw.b * ew, uw = uw.add(Qw), ow = ow.add(hw)
              }
            Zw += Ew * tw
          }
        return Lw
      }
      static CalcProjectionSpherical(ww, Pw, Uw, Fw, Dw, uw) {
        let jw = Math.atan2(ww.z, ww.x);
        const pw = Math.acos(ww.y);
        for (; jw < -Math.PI;) jw += 2 * Math.PI;
        for (; jw > Math.PI;) jw -= 2 * Math.PI;
        let ow = jw / Math.PI;
        const Lw = pw / Math.PI;
        ow = .5 * ow + .5;
        let Kw = Math.round(ow * Uw);
        Kw < 0 ? Kw = 0 : Kw >= Uw && (Kw = Uw - 1);
        let tw = Math.round(Lw * Fw);
        tw < 0 ? tw = 0 : tw >= Fw && (tw = Fw - 1);
        const ew = uw ? Fw - tw - 1 : tw;
        return {
          r: Pw[ew * Uw * Dw + Kw * Dw + 0],
          g: Pw[ew * Uw * Dw + Kw * Dw + 1],
          b: Pw[ew * Uw * Dw + Kw * Dw + 2]
        }
      }
    }

    function uw(ww, Pw, Uw, Fw, Dw, uw) {
      Dw > 0 ? (Dw = function(ww, Pw) {
        return Pw > 1023 ? ww * Math.pow(2, 1023) * Math.pow(2, Pw - 1023) : Pw < -1074 ? ww * Math.pow(2, -1074) * Math.pow(2, Pw + 1074) : ww * Math.pow(2, Pw)
      }(1, Dw - 136), ww[uw + 0] = Pw * Dw, ww[uw + 1] = Uw * Dw, ww[uw + 2] = Fw * Dw) : (ww[uw + 0] = 0, ww[uw + 1] = 0, ww[uw + 2] = 0)
    }

    function jw(ww, Pw) {
      let Uw, Fw = "";
      for (let Dw = Pw; Dw < ww.length - Pw && (Uw = String.fromCharCode(ww[Dw]), "\n" != Uw); Dw++) Fw += Uw;
      return Fw
    }

    function pw(ww) {
      let Pw = jw(ww, 0);
      if ("#" != Pw[0] || "?" != Pw[1]) throw "Bad HDR Format.";
      let Uw = !1,
        Fw = !1,
        Dw = 0;
      do {
        Dw += Pw.length + 1, Pw = jw(ww, Dw), "FORMAT=32-bit_rle_rgbe" == Pw ? Fw = !0 : 0 == Pw.length && (Uw = !0)
      } while (!Uw);
      if (!Fw) throw "HDR Bad header format, unsupported FORMAT";
      Dw += Pw.length + 1, Pw = jw(ww, Dw);
      const uw = /^-Y (.*) \+X (.*)$/g.exec(Pw);
      if (!uw || uw.length < 3) throw "HDR Bad header format, no size";
      const pw = parseInt(uw[2]),
        ow = parseInt(uw[1]);
      if (pw < 8 || pw > 32767) throw "HDR Bad header format, unsupported size";
      return Dw += Pw.length + 1, {
        height: ow,
        width: pw,
        dataPosition: Dw
      }
    }

    function ow(ww, Pw) {
      return function(ww, Pw) {
        let Uw = Pw.height;
        const Fw = Pw.width;
        let Dw, jw, pw, ow, Kw, tw, ew, Qw, hw = Pw.dataPosition;
        const Ew = new ArrayBuffer(4 * Fw),
          Zw = new Uint8Array(Ew),
          gw = new ArrayBuffer(Pw.width * Pw.height * 4 * 3),
          Ww = new Float32Array(gw);
        for (; Uw > 0;) {
          if (Dw = ww[hw++], jw = ww[hw++], pw = ww[hw++], ow = ww[hw++], 2 != Dw || 2 != jw || 128 & pw || Pw.width < 8 || Pw.width > 32767) return Lw(ww, Pw);
          if ((pw << 8 | ow) != Fw) throw "HDR Bad header format, wrong scan line width";
          for (tw = 0, Qw = 0; Qw < 4; Qw++)
            for (ew = (Qw + 1) * Fw; tw < ew;)
              if (Dw = ww[hw++], jw = ww[hw++], Dw > 128) {
                if (Kw = Dw - 128, 0 == Kw || Kw > ew - tw) throw "HDR Bad Format, bad scanline data (run)";
                for (; Kw-- > 0;) Zw[tw++] = jw
              } else {
                if (Kw = Dw, 0 == Kw || Kw > ew - tw) throw "HDR Bad Format, bad scanline data (non-run)";
                if (Zw[tw++] = jw, --Kw > 0)
                  for (let Pw = 0; Pw < Kw; Pw++) Zw[tw++] = ww[hw++]
              } for (Qw = 0; Qw < Fw; Qw++) Dw = Zw[Qw], jw = Zw[Qw + Fw], pw = Zw[Qw + 2 * Fw], ow = Zw[Qw + 3 * Fw], uw(Ww, Dw, jw, pw, ow, (Pw.height - Uw) * Fw * 3 + 3 * Qw);
          Uw--
        }
        return Ww
      }(ww, Pw)
    }

    function Lw(ww, Pw) {
      let Uw = Pw.height;
      const Fw = Pw.width;
      let Dw, jw, pw, ow, Lw, Kw = Pw.dataPosition;
      const tw = new ArrayBuffer(Pw.width * Pw.height * 4 * 3),
        ew = new Float32Array(tw);
      for (; Uw > 0;) {
        for (Lw = 0; Lw < Pw.width; Lw++) Dw = ww[Kw++], jw = ww[Kw++], pw = ww[Kw++], ow = ww[Kw++], uw(ew, Dw, jw, pw, ow, (Pw.height - Uw) * Fw * 3 + 3 * Lw);
        Uw--
      }
      return ew
    }
    Dw.FACE_LEFT = [new Fw.o(-1, -1, -1), new Fw.o(1, -1, -1), new Fw.o(-1, 1, -1), new Fw.o(1, 1, -1)], Dw.FACE_RIGHT = [new Fw.o(1, -1, 1), new Fw.o(-1, -1, 1), new Fw.o(1, 1, 1), new Fw.o(-1, 1, 1)], Dw.FACE_FRONT = [new Fw.o(1, -1, -1), new Fw.o(1, -1, 1), new Fw.o(1, 1, -1), new Fw.o(1, 1, 1)], Dw.FACE_BACK = [new Fw.o(-1, -1, 1), new Fw.o(-1, -1, -1), new Fw.o(-1, 1, 1), new Fw.o(-1, 1, -1)], Dw.FACE_DOWN = [new Fw.o(1, 1, -1), new Fw.o(1, 1, 1), new Fw.o(-1, 1, -1), new Fw.o(-1, 1, 1)], Dw.FACE_UP = [new Fw.o(-1, -1, -1), new Fw.o(-1, -1, 1), new Fw.o(1, -1, -1), new Fw.o(1, -1, 1)];
    class Kw {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(ww, Pw, Uw) {
        const Fw = new Uint8Array(ww.buffer, ww.byteOffset, ww.byteLength),
          Dw = pw(Fw),
          uw = ow(Fw, Dw),
          jw = Dw.width * Dw.height,
          Lw = new Float32Array(4 * jw);
        for (let pw = 0; pw < jw; pw += 1) Lw[4 * pw] = uw[3 * pw], Lw[4 * pw + 1] = uw[3 * pw + 1], Lw[4 * pw + 2] = uw[3 * pw + 2], Lw[4 * pw + 3] = 1;
        Uw(Dw.width, Dw.height, Pw.generateMipMaps, !1, (() => {
          const ww = Pw.jW();
          Pw.type = 1, Pw.format = 5, Pw._gammaSpace = !1, ww._uploadDataToTextureDirectly(Pw, Lw)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);