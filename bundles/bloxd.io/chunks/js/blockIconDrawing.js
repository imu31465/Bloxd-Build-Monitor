export const id = 2;
export const ids = [2];
export const modules = {
  66056: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      drawBlockIcon: () => nw,
      drawBlockIconUrl: () => sw,
      getDrawnBlockIcon: () => Ww,
      resetBlockIconDrawingForTests: () => Ew
    });
    var Fw = Uw(55807);
    const Dw = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      uw = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      jw = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const pw = 1e-6;

    function ow(ww, Pw, Uw, Fw) {
      let {
        origin: Dw,
        across: uw,
        down: jw,
        texture: ow,
        rect: [Lw, Kw, tw, ew],
        shade: Qw
      } = Fw;
      const hw = uw.x * jw.y - uw.y * jw.x;
      if (Math.abs(hw) < 1e-9) return;
      const Ew = [Dw.x, Dw.x + uw.x, Dw.x + jw.x, Dw.x + uw.x + jw.x],
        Zw = [Dw.y, Dw.y + uw.y, Dw.y + jw.y, Dw.y + uw.y + jw.y],
        gw = Math.max(0, Math.floor(Math.min(...Ew))),
        Ww = Math.min(Uw - 1, Math.ceil(Math.max(...Ew))),
        nw = Math.max(0, Math.floor(Math.min(...Zw))),
        sw = Math.min(Uw - 1, Math.ceil(Math.max(...Zw)));
      for (let aw = nw; aw <= sw; aw++)
        for (let Fw = gw; Fw <= Ww; Fw++) {
          const Ew = Fw + .5 - Dw.x,
            Zw = aw + .5 - Dw.y,
            gw = (Ew * jw.y - Zw * jw.x) / hw,
            Ww = (uw.x * Zw - uw.y * Ew) / hw;
          if (gw < -pw || gw > 1 + pw || Ww < -pw || Ww > 1 + pw) continue;
          const nw = aw * Uw + Fw;
          Pw[nw] = 1;
          const sw = Lw + Math.min(Math.max(gw, 0), 1) * (tw - Lw),
            Aw = Kw + Math.min(Math.max(Ww, 0), 1) * (ew - Kw),
            lw = Math.min(ow.width - 1, Math.floor(sw * ow.width)),
            dw = 4 * (Math.min(ow.height - 1, Math.floor(Aw * ow.height)) * ow.width + lw),
            Hw = ow.pixels[dw + 3] / 255;
          if (0 === Hw) continue;
          const qw = 4 * nw,
            Mw = ww[qw + 3] / 255 * (1 - Hw),
            mw = Hw + Mw;
          for (let Pw = 0; Pw < 3; Pw++) ww[qw + Pw] = (ow.pixels[dw + Pw] * Qw * Hw + ww[qw + Pw] * Mw) / mw;
          ww[qw + 3] = 255 * mw
        }
    }
    var Lw = Uw(44058),
      Kw = Uw(38206);
    const tw = new Map,
      ew = new Map,
      Qw = new Map,
      hw = new Map;

    function Ew() {
      tw.clear(), ew.clear(), Qw.clear(), hw.clear()
    }

    function Zw(ww, Pw, Uw) {
      return `${Pw}|${Uw}|${ww}`
    }

    function gw(ww, Pw, Uw) {
      let Fw = ww.get(Pw);
      return void 0 === Fw && (Fw = Uw().catch((Uw => {
        throw ww.delete(Pw), Uw
      })), ww.set(Pw, Fw)), Fw
    }

    function Ww(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return ew.get(Zw(ww, Pw, Uw))
    }

    function nw(ww, Pw, Uw, Fw) {
      const Dw = Zw(ww, Pw, Uw);
      return gw(tw, Dw, (async () => {
        const uw = await aw(Fw(ww), Pw, Uw);
        return ew.set(Dw, uw), uw
      }))
    }

    function sw(ww, Pw, Uw, Fw) {
      return gw(Qw, Zw(ww, Pw, Uw), (async () => {
        const Dw = Fw(ww),
          uw = await (0, Lw.b)(Dw, Pw, Uw);
        if (null !== uw) return uw;
        const jw = await aw(Dw, Pw, Uw);
        return (0, Kw.n)("encodeMs", (() => jw.toDataURL()))
      }))
    }
    async function aw(ww, Pw, Uw) {
      let {
        top: pw,
        left: Lw,
        right: tw,
        itemType: ew
      } = ww;
      const [Qw, hw, Ew] = await Promise.all([Aw(pw), Aw(Lw), Aw(tw)]);
      return (0, Kw.j)(!1), (0, Kw.n)("rasterMs", (() => {
        const ww = function(ww, Pw, Uw, Dw) {
            const uw = (0, Fw.g)(Uw, Dw),
              jw = uw * Fw.c.across,
              pw = uw * Fw.c.down,
              Lw = uw * Fw.c.up,
              Kw = Math.max(...Pw.boxes.map((ww => ww[4]))),
              tw = Uw / 2,
              ew = pw + (Uw - pw - pw - Kw * Lw) / 2,
              Qw = (ww, Pw, Uw) => ({
                x: tw + (ww - Uw) * jw,
                y: ew - pw + (ww + Uw) * pw + (Kw - Pw) * Lw
              }),
              hw = (ww, Uw, Fw, Dw, uw, jw) => ({
                origin: ww,
                across: {
                  x: Uw.x - ww.x,
                  y: Uw.y - ww.y
                },
                down: {
                  x: Fw.x - ww.x,
                  y: Fw.y - ww.y
                },
                texture: Dw,
                rect: Pw.cropFaces ? uw : [0, 0, 1, 1],
                shade: jw
              }),
              Ew = new Uint8ClampedArray(Uw * Uw * 4),
              Zw = new Uint8Array(Uw * Uw),
              gw = Fw.f;
            for (const [Fw, Ww, nw, sw, aw, Aw] of Pw.boxes) {
              const Pw = hw(Qw(sw, aw, Aw), Qw(sw, aw, nw), Qw(sw, Ww, Aw), ww.right, [1 - Aw, 1 - aw, 1 - nw, 1 - Ww], gw.right),
                Dw = hw(Qw(Fw, aw, Aw), Qw(sw, aw, Aw), Qw(Fw, Ww, Aw), ww.left, [Fw, 1 - aw, sw, 1 - Ww], gw.left),
                uw = hw(Qw(Fw, aw, nw), Qw(sw, aw, nw), Qw(Fw, aw, Aw), ww.top, [Fw, nw, sw, Aw], gw.top);
              for (const ww of [Pw, Dw, uw]) ow(Ew, Zw, Uw, ww)
            }
            return (0, Fw.k)(Ew, Uw, Dw, (ww => 1 === Zw[ww])), Ew
          }({
            top: Qw,
            left: hw,
            right: Ew
          }, function(ww) {
            return "SlabBlock" === ww ? uw : "StairsBlock" === ww ? jw : Dw
          }(ew), Pw, Uw),
          pw = document.createElement("canvas");
        pw.width = Pw, pw.height = Pw;
        const Lw = pw.getContext("2d", {
          willReadFrequently: !0
        });
        if (!Lw) throw new Error("Failed to get 2D context");
        return Lw.putImageData(new ImageData(ww, Pw, Pw), 0, 0), pw
      }))
    }

    function Aw(ww) {
      return gw(hw, ww, (async () => {
        const Pw = await (0, Lw.j)(ww);
        return (0, Kw.n)("textureMs", (() => {
          const ww = document.createElement("canvas");
          ww.width = Pw.width, ww.height = Pw.height;
          const Uw = ww.getContext("2d", {
            willReadFrequently: !0
          });
          if (!Uw) throw new Error("Failed to get 2D context");
          return Uw.drawImage(Pw, 0, 0), {
            width: Pw.width,
            height: Pw.height,
            pixels: Uw.getImageData(0, 0, Pw.width, Pw.height).data
          }
        }))
      }))
    }
  },
  55807: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Fw,
      f: () => ow,
      g: () => jw,
      k: () => ew,
      n: () => Lw
    });
    const Fw = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      Dw = .6,
      uw = {
        width: 2 * Fw.across,
        height: 2 * Fw.down + Fw.up
      };

    function jw(ww, Pw) {
      const Uw = Pw > 0 ? Pw + 1 : 0,
        jw = ww * Dw - Pw / Fw.across;
      return Math.max(0, Math.min(jw, (ww - 2 * Uw) / uw.height))
    }
    const pw = [15, 15, 15],
      ow = {
        top: 1,
        left: .85,
        right: .7
      };

    function Lw(ww, Pw, Uw, Fw) {
      const {
        vertices: Dw,
        uvs: pw,
        indices: ow,
        shades: Lw
      } = ww, Kw = function(ww, Pw) {
        const Uw = jw(ww, Pw),
          Fw = uw.width * Uw,
          Dw = uw.height * Uw;
        return {
          left: (ww - Fw) / 2,
          top: (ww - Dw) / 2,
          width: Fw,
          height: Dw
        }
      }(Uw, Fw), tw = new Float32Array(Dw.length);
      for (let uw = 0; uw < Dw.length; uw += 3) tw[uw] = Kw.left + Dw[uw] * Kw.width, tw[uw + 1] = Kw.top + Dw[uw + 1] * Kw.height, tw[uw + 2] = Dw[uw + 2];
      const Qw = new Float32Array(Uw * Uw).fill(-1 / 0),
        hw = new Uint8ClampedArray(Uw * Uw * 4),
        Ew = 255 * ww.alphaCutoff;
      for (let uw = 0; uw < ow.length; uw += 3) {
        const [ww, Fw, Dw] = [ow[uw], ow[uw + 1], ow[uw + 2]], [jw, Kw, ew] = [3 * ww, 3 * Fw, 3 * Dw], [Zw, gw, Ww, nw, sw, aw] = [tw[jw], tw[jw + 1], tw[Kw], tw[Kw + 1], tw[ew], tw[ew + 1]], Aw = (Ww - Zw) * (aw - gw) - (sw - Zw) * (nw - gw);
        if (Math.abs(Aw) < 1e-9) continue;
        const lw = Lw[uw / 3],
          [dw, Hw, qw, Mw, mw, fw] = [pw[2 * ww], pw[2 * ww + 1], pw[2 * Fw], pw[2 * Fw + 1], pw[2 * Dw], pw[2 * Dw + 1]],
          Bw = Math.max(0, Math.floor(Math.min(Zw, Ww, sw))),
          zw = Math.min(Uw - 1, Math.ceil(Math.max(Zw, Ww, sw))),
          Yw = Math.max(0, Math.floor(Math.min(gw, nw, aw))),
          Sw = Math.min(Uw - 1, Math.ceil(Math.max(gw, nw, aw)));
        for (let uw = Yw; uw <= Sw; uw++)
          for (let ww = Bw; ww <= zw; ww++) {
            const [Fw, Dw] = [ww + .5, uw + .5], pw = ((Fw - Zw) * (aw - gw) - (sw - Zw) * (Dw - gw)) / Aw, ow = ((Ww - Zw) * (Dw - gw) - (Fw - Zw) * (nw - gw)) / Aw, Lw = 1 - pw - ow;
            if (Lw < 0 || pw < 0 || ow < 0) continue;
            const Bw = Lw * tw[jw + 2] + pw * tw[Kw + 2] + ow * tw[ew + 2],
              zw = uw * Uw + ww;
            if (Bw <= Qw[zw]) continue;
            const Yw = Math.max(0, Math.min(Pw.width - 1, Math.floor((Lw * dw + pw * qw + ow * mw) * Pw.width))),
              Sw = 4 * (Math.max(0, Math.min(Pw.height - 1, Math.floor((Lw * Hw + pw * Mw + ow * fw) * Pw.height))) * Pw.width + Yw);
            Pw.pixels[Sw + 3] < Ew || (Qw[zw] = Bw, hw[4 * zw] = Pw.pixels[Sw] * lw, hw[4 * zw + 1] = Pw.pixels[Sw + 1] * lw, hw[4 * zw + 2] = Pw.pixels[Sw + 2] * lw, hw[4 * zw + 3] = 255)
          }
      }
      return ew(hw, Uw, Fw), hw
    }
    let Kw = NaN,
      tw = new Int32Array(0);

    function ew(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Pw => 0 !== ww[4 * Pw + 3];
      const Dw = new Uint8Array(Pw * Pw);
      for (let pw = 0; pw < Pw * Pw; pw++) Dw[pw] = Fw(pw) ? 1 : 0;
      const uw = (ww, Uw) => ww >= 0 && Uw >= 0 && ww < Pw && Uw < Pw && 0 === Dw[Uw * Pw + ww],
        jw = new Float32Array(Pw * Pw).fill(1 / 0),
        ow = function(ww) {
          if (ww !== Kw) {
            const Pw = Math.ceil(ww + 1),
              Uw = [];
            for (let Fw = -Pw; Fw <= Pw; Fw++)
              for (let Dw = -Pw; Dw <= Pw; Dw++) {
                const Pw = Dw * Dw + Fw * Fw;
                Pw > 0 && Pw < (ww + 1) ** 2 && Uw.push(Dw, Fw, Pw)
              }
            Kw = ww, tw = Int32Array.from(Uw)
          }
          return tw
        }(Uw);
      for (let pw = 0; pw < Pw; pw++)
        for (let ww = 0; ww < Pw; ww++) {
          if (1 === Dw[pw * Pw + ww] && (uw(ww - 1, pw) || uw(ww + 1, pw) || uw(ww, pw - 1) || uw(ww, pw + 1)))
            for (let Uw = 0; Uw < ow.length; Uw += 3) {
              const Fw = ww + ow[Uw],
                Dw = pw + ow[Uw + 1];
              if (Fw >= 0 && Dw >= 0 && Fw < Pw && Dw < Pw) {
                const ww = Dw * Pw + Fw;
                jw[ww] = Math.min(jw[ww], ow[Uw + 2])
              }
            }
        }
      for (let Lw = 0; Lw < Pw * Pw; Lw++) 1 !== Dw[Lw] && jw[Lw] !== 1 / 0 && (ww.set(pw, 4 * Lw), ww[4 * Lw + 3] = Math.round(255 * Math.min(1, Uw + 1 - Math.sqrt(jw[Lw]))))
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);