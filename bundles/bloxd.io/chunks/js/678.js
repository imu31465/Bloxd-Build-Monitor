export const id = 678;
export const ids = [678];
export const modules = {
  57733: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      _HDRTextureLoader: () => Zs
    });
    var us = Gs(41092);
    class ns {
      static ConvertPanoramaToCubemap(ss, ws, Gs, us) {
        let ns, cs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Es = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!ss) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (ss.length != ws * Gs * 3) {
          if (ss.length != ws * Gs * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          ns = 4
        } else ns = 3;
        return {
          front: this.CreateCubemapTexture(us, this.FACE_FRONT, ss, ws, Gs, cs, Es, ns),
          back: this.CreateCubemapTexture(us, this.FACE_BACK, ss, ws, Gs, cs, Es, ns),
          left: this.CreateCubemapTexture(us, this.FACE_LEFT, ss, ws, Gs, cs, Es, ns),
          right: this.CreateCubemapTexture(us, this.FACE_RIGHT, ss, ws, Gs, cs, Es, ns),
          up: this.CreateCubemapTexture(us, this.FACE_UP, ss, ws, Gs, cs, Es, ns),
          down: this.CreateCubemapTexture(us, this.FACE_DOWN, ss, ws, Gs, cs, Es, ns),
          size: us,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(ss, ws, Gs, us, ns, cs, Es, Ks) {
        const bs = new ArrayBuffer(ss * ss * 4 * 3),
          os = new Float32Array(bs),
          Zs = cs ? Math.max(1, Math.round(us / 4 / ss)) : 1,
          Us = 1 / Zs,
          Ps = Us * Us,
          xs = ws[1].subtract(ws[0]).scale(Us / ss),
          qs = ws[3].subtract(ws[2]).scale(Us / ss),
          ks = 1 / ss;
        let Qs = 0;
        for (let Ms = 0; Ms < ss; Ms++)
          for (let cs = 0; cs < Zs; cs++) {
            let cs = ws[0],
              bs = ws[2];
            for (let ws = 0; ws < ss; ws++)
              for (let Us = 0; Us < Zs; Us++) {
                const Zs = bs.subtract(cs).scale(Qs).add(cs);
                Zs.normalize();
                const Us = this.CalcProjectionSpherical(Zs, Gs, us, ns, Ks, Es);
                os[Ms * ss * 3 + 3 * ws + 0] += Us.r * Ps, os[Ms * ss * 3 + 3 * ws + 1] += Us.g * Ps, os[Ms * ss * 3 + 3 * ws + 2] += Us.b * Ps, cs = cs.add(xs), bs = bs.add(qs)
              }
            Qs += ks * Us
          }
        return os
      }
      static CalcProjectionSpherical(ss, ws, Gs, us, ns, cs) {
        let Es = Math.atan2(ss.z, ss.x);
        const Ks = Math.acos(ss.y);
        for (; Es < -Math.PI;) Es += 2 * Math.PI;
        for (; Es > Math.PI;) Es -= 2 * Math.PI;
        let bs = Es / Math.PI;
        const os = Ks / Math.PI;
        bs = .5 * bs + .5;
        let Zs = Math.round(bs * Gs);
        Zs < 0 ? Zs = 0 : Zs >= Gs && (Zs = Gs - 1);
        let Us = Math.round(os * us);
        Us < 0 ? Us = 0 : Us >= us && (Us = us - 1);
        const Ps = cs ? us - Us - 1 : Us;
        return {
          r: ws[Ps * Gs * ns + Zs * ns + 0],
          g: ws[Ps * Gs * ns + Zs * ns + 1],
          b: ws[Ps * Gs * ns + Zs * ns + 2]
        }
      }
    }

    function cs(ss, ws, Gs, us, ns, cs) {
      ns > 0 ? (ns = function(ss, ws) {
        return ws > 1023 ? ss * Math.pow(2, 1023) * Math.pow(2, ws - 1023) : ws < -1074 ? ss * Math.pow(2, -1074) * Math.pow(2, ws + 1074) : ss * Math.pow(2, ws)
      }(1, ns - 136), ss[cs + 0] = ws * ns, ss[cs + 1] = Gs * ns, ss[cs + 2] = us * ns) : (ss[cs + 0] = 0, ss[cs + 1] = 0, ss[cs + 2] = 0)
    }

    function Es(ss, ws) {
      let Gs, us = "";
      for (let ns = ws; ns < ss.length - ws && (Gs = String.fromCharCode(ss[ns]), "\n" != Gs); ns++) us += Gs;
      return us
    }

    function Ks(ss) {
      let ws = Es(ss, 0);
      if ("#" != ws[0] || "?" != ws[1]) throw "Bad HDR Format.";
      let Gs = !1,
        us = !1,
        ns = 0;
      do {
        ns += ws.length + 1, ws = Es(ss, ns), "FORMAT=32-bit_rle_rgbe" == ws ? us = !0 : 0 == ws.length && (Gs = !0)
      } while (!Gs);
      if (!us) throw "HDR Bad header format, unsupported FORMAT";
      ns += ws.length + 1, ws = Es(ss, ns);
      const cs = /^-Y (.*) \+X (.*)$/g.exec(ws);
      if (!cs || cs.length < 3) throw "HDR Bad header format, no size";
      const Ks = parseInt(cs[2]),
        bs = parseInt(cs[1]);
      if (Ks < 8 || Ks > 32767) throw "HDR Bad header format, unsupported size";
      return ns += ws.length + 1, {
        height: bs,
        width: Ks,
        dataPosition: ns
      }
    }

    function bs(ss, ws) {
      return function(ss, ws) {
        let Gs = ws.height;
        const us = ws.width;
        let ns, Es, Ks, bs, Zs, Us, Ps, xs, qs = ws.dataPosition;
        const ks = new ArrayBuffer(4 * us),
          Qs = new Uint8Array(ks),
          Ms = new ArrayBuffer(ws.width * ws.height * 4 * 3),
          ls = new Float32Array(Ms);
        for (; Gs > 0;) {
          if (ns = ss[qs++], Es = ss[qs++], Ks = ss[qs++], bs = ss[qs++], 2 != ns || 2 != Es || 128 & Ks || ws.width < 8 || ws.width > 32767) return os(ss, ws);
          if ((Ks << 8 | bs) != us) throw "HDR Bad header format, wrong scan line width";
          for (Us = 0, xs = 0; xs < 4; xs++)
            for (Ps = (xs + 1) * us; Us < Ps;)
              if (ns = ss[qs++], Es = ss[qs++], ns > 128) {
                if (Zs = ns - 128, 0 == Zs || Zs > Ps - Us) throw "HDR Bad Format, bad scanline data (run)";
                for (; Zs-- > 0;) Qs[Us++] = Es
              } else {
                if (Zs = ns, 0 == Zs || Zs > Ps - Us) throw "HDR Bad Format, bad scanline data (non-run)";
                if (Qs[Us++] = Es, --Zs > 0)
                  for (let ws = 0; ws < Zs; ws++) Qs[Us++] = ss[qs++]
              } for (xs = 0; xs < us; xs++) ns = Qs[xs], Es = Qs[xs + us], Ks = Qs[xs + 2 * us], bs = Qs[xs + 3 * us], cs(ls, ns, Es, Ks, bs, (ws.height - Gs) * us * 3 + 3 * xs);
          Gs--
        }
        return ls
      }(ss, ws)
    }

    function os(ss, ws) {
      let Gs = ws.height;
      const us = ws.width;
      let ns, Es, Ks, bs, os, Zs = ws.dataPosition;
      const Us = new ArrayBuffer(ws.width * ws.height * 4 * 3),
        Ps = new Float32Array(Us);
      for (; Gs > 0;) {
        for (os = 0; os < ws.width; os++) ns = ss[Zs++], Es = ss[Zs++], Ks = ss[Zs++], bs = ss[Zs++], cs(Ps, ns, Es, Ks, bs, (ws.height - Gs) * us * 3 + 3 * os);
        Gs--
      }
      return Ps
    }
    ns.FACE_LEFT = [new us.o(-1, -1, -1), new us.o(1, -1, -1), new us.o(-1, 1, -1), new us.o(1, 1, -1)], ns.FACE_RIGHT = [new us.o(1, -1, 1), new us.o(-1, -1, 1), new us.o(1, 1, 1), new us.o(-1, 1, 1)], ns.FACE_FRONT = [new us.o(1, -1, -1), new us.o(1, -1, 1), new us.o(1, 1, -1), new us.o(1, 1, 1)], ns.FACE_BACK = [new us.o(-1, -1, 1), new us.o(-1, -1, -1), new us.o(-1, 1, 1), new us.o(-1, 1, -1)], ns.FACE_DOWN = [new us.o(1, 1, -1), new us.o(1, 1, 1), new us.o(-1, 1, -1), new us.o(-1, 1, 1)], ns.FACE_UP = [new us.o(-1, -1, -1), new us.o(-1, -1, 1), new us.o(1, -1, -1), new us.o(1, -1, 1)];
    class Zs {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(ss, ws, Gs) {
        const us = new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength),
          ns = Ks(us),
          cs = bs(us, ns),
          Es = ns.width * ns.height,
          os = new Float32Array(4 * Es);
        for (let Ks = 0; Ks < Es; Ks += 1) os[4 * Ks] = cs[3 * Ks], os[4 * Ks + 1] = cs[3 * Ks + 1], os[4 * Ks + 2] = cs[3 * Ks + 2], os[4 * Ks + 3] = 1;
        Gs(ns.width, ns.height, ws.generateMipMaps, !1, (() => {
          const ss = ws.NP();
          ws.type = 1, ws.format = 5, ws._gammaSpace = !1, ss._uploadDataToTextureDirectly(ws, os)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);