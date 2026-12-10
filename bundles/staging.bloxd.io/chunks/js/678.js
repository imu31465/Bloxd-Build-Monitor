export const id = 678;
export const ids = [678];
export const modules = {
  58073: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      _HDRTextureLoader: () => fN
    });
    var tN = eN(41256);
    class ON {
      static ConvertPanoramaToCubemap(NN, nN, eN, tN) {
        let ON, VN = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          uN = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!NN) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (NN.length != nN * eN * 3) {
          if (NN.length != nN * eN * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          ON = 4
        } else ON = 3;
        return {
          front: this.CreateCubemapTexture(tN, this.FACE_FRONT, NN, nN, eN, VN, uN, ON),
          back: this.CreateCubemapTexture(tN, this.FACE_BACK, NN, nN, eN, VN, uN, ON),
          left: this.CreateCubemapTexture(tN, this.FACE_LEFT, NN, nN, eN, VN, uN, ON),
          right: this.CreateCubemapTexture(tN, this.FACE_RIGHT, NN, nN, eN, VN, uN, ON),
          up: this.CreateCubemapTexture(tN, this.FACE_UP, NN, nN, eN, VN, uN, ON),
          down: this.CreateCubemapTexture(tN, this.FACE_DOWN, NN, nN, eN, VN, uN, ON),
          size: tN,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(NN, nN, eN, tN, ON, VN, uN, KN) {
        const HN = new ArrayBuffer(NN * NN * 4 * 3),
          FN = new Float32Array(HN),
          fN = VN ? Math.max(1, Math.round(tN / 4 / NN)) : 1,
          rN = 1 / fN,
          dN = rN * rN,
          LN = nN[1].subtract(nN[0]).scale(rN / NN),
          BN = nN[3].subtract(nN[2]).scale(rN / NN),
          jN = 1 / NN;
        let TN = 0;
        for (let hN = 0; hN < NN; hN++)
          for (let VN = 0; VN < fN; VN++) {
            let VN = nN[0],
              HN = nN[2];
            for (let nN = 0; nN < NN; nN++)
              for (let rN = 0; rN < fN; rN++) {
                const fN = HN.subtract(VN).scale(TN).add(VN);
                fN.normalize();
                const rN = this.CalcProjectionSpherical(fN, eN, tN, ON, KN, uN);
                FN[hN * NN * 3 + 3 * nN + 0] += rN.r * dN, FN[hN * NN * 3 + 3 * nN + 1] += rN.g * dN, FN[hN * NN * 3 + 3 * nN + 2] += rN.b * dN, VN = VN.add(LN), HN = HN.add(BN)
              }
            TN += jN * rN
          }
        return FN
      }
      static CalcProjectionSpherical(NN, nN, eN, tN, ON, VN) {
        let uN = Math.atan2(NN.z, NN.x);
        const KN = Math.acos(NN.y);
        for (; uN < -Math.PI;) uN += 2 * Math.PI;
        for (; uN > Math.PI;) uN -= 2 * Math.PI;
        let HN = uN / Math.PI;
        const FN = KN / Math.PI;
        HN = .5 * HN + .5;
        let fN = Math.round(HN * eN);
        fN < 0 ? fN = 0 : fN >= eN && (fN = eN - 1);
        let rN = Math.round(FN * tN);
        rN < 0 ? rN = 0 : rN >= tN && (rN = tN - 1);
        const dN = VN ? tN - rN - 1 : rN;
        return {
          r: nN[dN * eN * ON + fN * ON + 0],
          g: nN[dN * eN * ON + fN * ON + 1],
          b: nN[dN * eN * ON + fN * ON + 2]
        }
      }
    }

    function VN(NN, nN, eN, tN, ON, VN) {
      ON > 0 ? (ON = function(NN, nN) {
        return nN > 1023 ? NN * Math.pow(2, 1023) * Math.pow(2, nN - 1023) : nN < -1074 ? NN * Math.pow(2, -1074) * Math.pow(2, nN + 1074) : NN * Math.pow(2, nN)
      }(1, ON - 136), NN[VN + 0] = nN * ON, NN[VN + 1] = eN * ON, NN[VN + 2] = tN * ON) : (NN[VN + 0] = 0, NN[VN + 1] = 0, NN[VN + 2] = 0)
    }

    function uN(NN, nN) {
      let eN, tN = "";
      for (let ON = nN; ON < NN.length - nN && (eN = String.fromCharCode(NN[ON]), "\n" != eN); ON++) tN += eN;
      return tN
    }

    function KN(NN) {
      let nN = uN(NN, 0);
      if ("#" != nN[0] || "?" != nN[1]) throw "Bad HDR Format.";
      let eN = !1,
        tN = !1,
        ON = 0;
      do {
        ON += nN.length + 1, nN = uN(NN, ON), "FORMAT=32-bit_rle_rgbe" == nN ? tN = !0 : 0 == nN.length && (eN = !0)
      } while (!eN);
      if (!tN) throw "HDR Bad header format, unsupported FORMAT";
      ON += nN.length + 1, nN = uN(NN, ON);
      const VN = /^-Y (.*) \+X (.*)$/g.exec(nN);
      if (!VN || VN.length < 3) throw "HDR Bad header format, no size";
      const KN = parseInt(VN[2]),
        HN = parseInt(VN[1]);
      if (KN < 8 || KN > 32767) throw "HDR Bad header format, unsupported size";
      return ON += nN.length + 1, {
        height: HN,
        width: KN,
        dataPosition: ON
      }
    }

    function HN(NN, nN) {
      return function(NN, nN) {
        let eN = nN.height;
        const tN = nN.width;
        let ON, uN, KN, HN, fN, rN, dN, LN, BN = nN.dataPosition;
        const jN = new ArrayBuffer(4 * tN),
          TN = new Uint8Array(jN),
          hN = new ArrayBuffer(nN.width * nN.height * 4 * 3),
          RN = new Float32Array(hN);
        for (; eN > 0;) {
          if (ON = NN[BN++], uN = NN[BN++], KN = NN[BN++], HN = NN[BN++], 2 != ON || 2 != uN || 128 & KN || nN.width < 8 || nN.width > 32767) return FN(NN, nN);
          if ((KN << 8 | HN) != tN) throw "HDR Bad header format, wrong scan line width";
          for (rN = 0, LN = 0; LN < 4; LN++)
            for (dN = (LN + 1) * tN; rN < dN;)
              if (ON = NN[BN++], uN = NN[BN++], ON > 128) {
                if (fN = ON - 128, 0 == fN || fN > dN - rN) throw "HDR Bad Format, bad scanline data (run)";
                for (; fN-- > 0;) TN[rN++] = uN
              } else {
                if (fN = ON, 0 == fN || fN > dN - rN) throw "HDR Bad Format, bad scanline data (non-run)";
                if (TN[rN++] = uN, --fN > 0)
                  for (let nN = 0; nN < fN; nN++) TN[rN++] = NN[BN++]
              } for (LN = 0; LN < tN; LN++) ON = TN[LN], uN = TN[LN + tN], KN = TN[LN + 2 * tN], HN = TN[LN + 3 * tN], VN(RN, ON, uN, KN, HN, (nN.height - eN) * tN * 3 + 3 * LN);
          eN--
        }
        return RN
      }(NN, nN)
    }

    function FN(NN, nN) {
      let eN = nN.height;
      const tN = nN.width;
      let ON, uN, KN, HN, FN, fN = nN.dataPosition;
      const rN = new ArrayBuffer(nN.width * nN.height * 4 * 3),
        dN = new Float32Array(rN);
      for (; eN > 0;) {
        for (FN = 0; FN < nN.width; FN++) ON = NN[fN++], uN = NN[fN++], KN = NN[fN++], HN = NN[fN++], VN(dN, ON, uN, KN, HN, (nN.height - eN) * tN * 3 + 3 * FN);
        eN--
      }
      return dN
    }
    ON.FACE_LEFT = [new tN.q(-1, -1, -1), new tN.q(1, -1, -1), new tN.q(-1, 1, -1), new tN.q(1, 1, -1)], ON.FACE_RIGHT = [new tN.q(1, -1, 1), new tN.q(-1, -1, 1), new tN.q(1, 1, 1), new tN.q(-1, 1, 1)], ON.FACE_FRONT = [new tN.q(1, -1, -1), new tN.q(1, -1, 1), new tN.q(1, 1, -1), new tN.q(1, 1, 1)], ON.FACE_BACK = [new tN.q(-1, -1, 1), new tN.q(-1, -1, -1), new tN.q(-1, 1, 1), new tN.q(-1, 1, -1)], ON.FACE_DOWN = [new tN.q(1, 1, -1), new tN.q(1, 1, 1), new tN.q(-1, 1, -1), new tN.q(-1, 1, 1)], ON.FACE_UP = [new tN.q(-1, -1, -1), new tN.q(-1, -1, 1), new tN.q(1, -1, -1), new tN.q(1, -1, 1)];
    class fN {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(NN, nN, eN) {
        const tN = new Uint8Array(NN.buffer, NN.byteOffset, NN.byteLength),
          ON = KN(tN),
          VN = HN(tN, ON),
          uN = ON.width * ON.height,
          FN = new Float32Array(4 * uN);
        for (let KN = 0; KN < uN; KN += 1) FN[4 * KN] = VN[3 * KN], FN[4 * KN + 1] = VN[3 * KN + 1], FN[4 * KN + 2] = VN[3 * KN + 2], FN[4 * KN + 3] = 1;
        eN(ON.width, ON.height, nN.generateMipMaps, !1, (() => {
          const NN = nN.zB();
          nN.type = 1, nN.format = 5, nN._gammaSpace = !1, NN._uploadDataToTextureDirectly(nN, FN)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);