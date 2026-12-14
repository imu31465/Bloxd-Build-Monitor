export const id = 351;
export const ids = [351];
export const modules = {
  53958: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      _HDRTextureLoader: () => VT
    });
    var dT = NT(41278);
    class yT {
      static ConvertPanoramaToCubemap(TT, wT, NT, dT) {
        let yT, rT = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          xT = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!TT) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (TT.length != wT * NT * 3) {
          if (TT.length != wT * NT * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          yT = 4
        } else yT = 3;
        return {
          front: this.CreateCubemapTexture(dT, this.FACE_FRONT, TT, wT, NT, rT, xT, yT),
          back: this.CreateCubemapTexture(dT, this.FACE_BACK, TT, wT, NT, rT, xT, yT),
          left: this.CreateCubemapTexture(dT, this.FACE_LEFT, TT, wT, NT, rT, xT, yT),
          right: this.CreateCubemapTexture(dT, this.FACE_RIGHT, TT, wT, NT, rT, xT, yT),
          up: this.CreateCubemapTexture(dT, this.FACE_UP, TT, wT, NT, rT, xT, yT),
          down: this.CreateCubemapTexture(dT, this.FACE_DOWN, TT, wT, NT, rT, xT, yT),
          size: dT,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(TT, wT, NT, dT, yT, rT, xT, YT) {
        const GT = new ArrayBuffer(TT * TT * 4 * 3),
          oT = new Float32Array(GT),
          VT = rT ? Math.max(1, Math.round(dT / 4 / TT)) : 1,
          hT = 1 / VT,
          mT = hT * hT,
          WT = wT[1].subtract(wT[0]).scale(hT / TT),
          BT = wT[3].subtract(wT[2]).scale(hT / TT),
          FT = 1 / TT;
        let RT = 0;
        for (let ST = 0; ST < TT; ST++)
          for (let rT = 0; rT < VT; rT++) {
            let rT = wT[0],
              GT = wT[2];
            for (let wT = 0; wT < TT; wT++)
              for (let hT = 0; hT < VT; hT++) {
                const VT = GT.subtract(rT).scale(RT).add(rT);
                VT.normalize();
                const hT = this.CalcProjectionSpherical(VT, NT, dT, yT, YT, xT);
                oT[ST * TT * 3 + 3 * wT + 0] += hT.r * mT, oT[ST * TT * 3 + 3 * wT + 1] += hT.g * mT, oT[ST * TT * 3 + 3 * wT + 2] += hT.b * mT, rT = rT.add(WT), GT = GT.add(BT)
              }
            RT += FT * hT
          }
        return oT
      }
      static CalcProjectionSpherical(TT, wT, NT, dT, yT, rT) {
        let xT = Math.atan2(TT.z, TT.x);
        const YT = Math.acos(TT.y);
        for (; xT < -Math.PI;) xT += 2 * Math.PI;
        for (; xT > Math.PI;) xT -= 2 * Math.PI;
        let GT = xT / Math.PI;
        const oT = YT / Math.PI;
        GT = .5 * GT + .5;
        let VT = Math.round(GT * NT);
        VT < 0 ? VT = 0 : VT >= NT && (VT = NT - 1);
        let hT = Math.round(oT * dT);
        hT < 0 ? hT = 0 : hT >= dT && (hT = dT - 1);
        const mT = rT ? dT - hT - 1 : hT;
        return {
          r: wT[mT * NT * yT + VT * yT + 0],
          g: wT[mT * NT * yT + VT * yT + 1],
          b: wT[mT * NT * yT + VT * yT + 2]
        }
      }
    }

    function rT(TT, wT, NT, dT, yT, rT) {
      yT > 0 ? (yT = function(TT, wT) {
        return wT > 1023 ? TT * Math.pow(2, 1023) * Math.pow(2, wT - 1023) : wT < -1074 ? TT * Math.pow(2, -1074) * Math.pow(2, wT + 1074) : TT * Math.pow(2, wT)
      }(1, yT - 136), TT[rT + 0] = wT * yT, TT[rT + 1] = NT * yT, TT[rT + 2] = dT * yT) : (TT[rT + 0] = 0, TT[rT + 1] = 0, TT[rT + 2] = 0)
    }

    function xT(TT, wT) {
      let NT, dT = "";
      for (let yT = wT; yT < TT.length - wT && (NT = String.fromCharCode(TT[yT]), "\n" != NT); yT++) dT += NT;
      return dT
    }

    function YT(TT) {
      let wT = xT(TT, 0);
      if ("#" != wT[0] || "?" != wT[1]) throw "Bad HDR Format.";
      let NT = !1,
        dT = !1,
        yT = 0;
      do {
        yT += wT.length + 1, wT = xT(TT, yT), "FORMAT=32-bit_rle_rgbe" == wT ? dT = !0 : 0 == wT.length && (NT = !0)
      } while (!NT);
      if (!dT) throw "HDR Bad header format, unsupported FORMAT";
      yT += wT.length + 1, wT = xT(TT, yT);
      const rT = /^-Y (.*) \+X (.*)$/g.exec(wT);
      if (!rT || rT.length < 3) throw "HDR Bad header format, no size";
      const YT = parseInt(rT[2]),
        GT = parseInt(rT[1]);
      if (YT < 8 || YT > 32767) throw "HDR Bad header format, unsupported size";
      return yT += wT.length + 1, {
        height: GT,
        width: YT,
        dataPosition: yT
      }
    }

    function GT(TT, wT) {
      return function(TT, wT) {
        let NT = wT.height;
        const dT = wT.width;
        let yT, xT, YT, GT, VT, hT, mT, WT, BT = wT.dataPosition;
        const FT = new ArrayBuffer(4 * dT),
          RT = new Uint8Array(FT),
          ST = new ArrayBuffer(wT.width * wT.height * 4 * 3),
          AT = new Float32Array(ST);
        for (; NT > 0;) {
          if (yT = TT[BT++], xT = TT[BT++], YT = TT[BT++], GT = TT[BT++], 2 != yT || 2 != xT || 128 & YT || wT.width < 8 || wT.width > 32767) return oT(TT, wT);
          if ((YT << 8 | GT) != dT) throw "HDR Bad header format, wrong scan line width";
          for (hT = 0, WT = 0; WT < 4; WT++)
            for (mT = (WT + 1) * dT; hT < mT;)
              if (yT = TT[BT++], xT = TT[BT++], yT > 128) {
                if (VT = yT - 128, 0 == VT || VT > mT - hT) throw "HDR Bad Format, bad scanline data (run)";
                for (; VT-- > 0;) RT[hT++] = xT
              } else {
                if (VT = yT, 0 == VT || VT > mT - hT) throw "HDR Bad Format, bad scanline data (non-run)";
                if (RT[hT++] = xT, --VT > 0)
                  for (let wT = 0; wT < VT; wT++) RT[hT++] = TT[BT++]
              } for (WT = 0; WT < dT; WT++) yT = RT[WT], xT = RT[WT + dT], YT = RT[WT + 2 * dT], GT = RT[WT + 3 * dT], rT(AT, yT, xT, YT, GT, (wT.height - NT) * dT * 3 + 3 * WT);
          NT--
        }
        return AT
      }(TT, wT)
    }

    function oT(TT, wT) {
      let NT = wT.height;
      const dT = wT.width;
      let yT, xT, YT, GT, oT, VT = wT.dataPosition;
      const hT = new ArrayBuffer(wT.width * wT.height * 4 * 3),
        mT = new Float32Array(hT);
      for (; NT > 0;) {
        for (oT = 0; oT < wT.width; oT++) yT = TT[VT++], xT = TT[VT++], YT = TT[VT++], GT = TT[VT++], rT(mT, yT, xT, YT, GT, (wT.height - NT) * dT * 3 + 3 * oT);
        NT--
      }
      return mT
    }
    yT.FACE_LEFT = [new dT.p(-1, -1, -1), new dT.p(1, -1, -1), new dT.p(-1, 1, -1), new dT.p(1, 1, -1)], yT.FACE_RIGHT = [new dT.p(1, -1, 1), new dT.p(-1, -1, 1), new dT.p(1, 1, 1), new dT.p(-1, 1, 1)], yT.FACE_FRONT = [new dT.p(1, -1, -1), new dT.p(1, -1, 1), new dT.p(1, 1, -1), new dT.p(1, 1, 1)], yT.FACE_BACK = [new dT.p(-1, -1, 1), new dT.p(-1, -1, -1), new dT.p(-1, 1, 1), new dT.p(-1, 1, -1)], yT.FACE_DOWN = [new dT.p(1, 1, -1), new dT.p(1, 1, 1), new dT.p(-1, 1, -1), new dT.p(-1, 1, 1)], yT.FACE_UP = [new dT.p(-1, -1, -1), new dT.p(-1, -1, 1), new dT.p(1, -1, -1), new dT.p(1, -1, 1)];
    class VT {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(TT, wT, NT) {
        const dT = new Uint8Array(TT.buffer, TT.byteOffset, TT.byteLength),
          yT = YT(dT),
          rT = GT(dT, yT),
          xT = yT.width * yT.height,
          oT = new Float32Array(4 * xT);
        for (let YT = 0; YT < xT; YT += 1) oT[4 * YT] = rT[3 * YT], oT[4 * YT + 1] = rT[3 * YT + 1], oT[4 * YT + 2] = rT[3 * YT + 2], oT[4 * YT + 3] = 1;
        NT(yT.width, yT.height, wT.generateMipMaps, !1, (() => {
          const TT = wT.bS();
          wT.type = 1, wT.format = 5, wT._gammaSpace = !1, TT._uploadDataToTextureDirectly(wT, oT)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);