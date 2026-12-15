export const id = 378;
export const ids = [378];
export const modules = {
  56056: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      _HDRTextureLoader: () => zD
    });
    var kD = FD(43276);
    class sD {
      static ConvertPanoramaToCubemap(DD, JD, FD, kD) {
        let sD, UD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          xD = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!DD) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (DD.length != JD * FD * 3) {
          if (DD.length != JD * FD * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          sD = 4
        } else sD = 3;
        return {
          front: this.CreateCubemapTexture(kD, this.FACE_FRONT, DD, JD, FD, UD, xD, sD),
          back: this.CreateCubemapTexture(kD, this.FACE_BACK, DD, JD, FD, UD, xD, sD),
          left: this.CreateCubemapTexture(kD, this.FACE_LEFT, DD, JD, FD, UD, xD, sD),
          right: this.CreateCubemapTexture(kD, this.FACE_RIGHT, DD, JD, FD, UD, xD, sD),
          up: this.CreateCubemapTexture(kD, this.FACE_UP, DD, JD, FD, UD, xD, sD),
          down: this.CreateCubemapTexture(kD, this.FACE_DOWN, DD, JD, FD, UD, xD, sD),
          size: kD,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(DD, JD, FD, kD, sD, UD, xD, dD) {
        const uD = new ArrayBuffer(DD * DD * 4 * 3),
          pD = new Float32Array(uD),
          zD = UD ? Math.max(1, Math.round(kD / 4 / DD)) : 1,
          jD = 1 / zD,
          tD = jD * jD,
          eD = JD[1].subtract(JD[0]).scale(jD / DD),
          yD = JD[3].subtract(JD[2]).scale(jD / DD),
          hD = 1 / DD;
        let rD = 0;
        for (let GD = 0; GD < DD; GD++)
          for (let UD = 0; UD < zD; UD++) {
            let UD = JD[0],
              uD = JD[2];
            for (let JD = 0; JD < DD; JD++)
              for (let jD = 0; jD < zD; jD++) {
                const zD = uD.subtract(UD).scale(rD).add(UD);
                zD.normalize();
                const jD = this.CalcProjectionSpherical(zD, FD, kD, sD, dD, xD);
                pD[GD * DD * 3 + 3 * JD + 0] += jD.r * tD, pD[GD * DD * 3 + 3 * JD + 1] += jD.g * tD, pD[GD * DD * 3 + 3 * JD + 2] += jD.b * tD, UD = UD.add(eD), uD = uD.add(yD)
              }
            rD += hD * jD
          }
        return pD
      }
      static CalcProjectionSpherical(DD, JD, FD, kD, sD, UD) {
        let xD = Math.atan2(DD.z, DD.x);
        const dD = Math.acos(DD.y);
        for (; xD < -Math.PI;) xD += 2 * Math.PI;
        for (; xD > Math.PI;) xD -= 2 * Math.PI;
        let uD = xD / Math.PI;
        const pD = dD / Math.PI;
        uD = .5 * uD + .5;
        let zD = Math.round(uD * FD);
        zD < 0 ? zD = 0 : zD >= FD && (zD = FD - 1);
        let jD = Math.round(pD * kD);
        jD < 0 ? jD = 0 : jD >= kD && (jD = kD - 1);
        const tD = UD ? kD - jD - 1 : jD;
        return {
          r: JD[tD * FD * sD + zD * sD + 0],
          g: JD[tD * FD * sD + zD * sD + 1],
          b: JD[tD * FD * sD + zD * sD + 2]
        }
      }
    }

    function UD(DD, JD, FD, kD, sD, UD) {
      sD > 0 ? (sD = function(DD, JD) {
        return JD > 1023 ? DD * Math.pow(2, 1023) * Math.pow(2, JD - 1023) : JD < -1074 ? DD * Math.pow(2, -1074) * Math.pow(2, JD + 1074) : DD * Math.pow(2, JD)
      }(1, sD - 136), DD[UD + 0] = JD * sD, DD[UD + 1] = FD * sD, DD[UD + 2] = kD * sD) : (DD[UD + 0] = 0, DD[UD + 1] = 0, DD[UD + 2] = 0)
    }

    function xD(DD, JD) {
      let FD, kD = "";
      for (let sD = JD; sD < DD.length - JD && (FD = String.fromCharCode(DD[sD]), "\n" != FD); sD++) kD += FD;
      return kD
    }

    function dD(DD) {
      let JD = xD(DD, 0);
      if ("#" != JD[0] || "?" != JD[1]) throw "Bad HDR Format.";
      let FD = !1,
        kD = !1,
        sD = 0;
      do {
        sD += JD.length + 1, JD = xD(DD, sD), "FORMAT=32-bit_rle_rgbe" == JD ? kD = !0 : 0 == JD.length && (FD = !0)
      } while (!FD);
      if (!kD) throw "HDR Bad header format, unsupported FORMAT";
      sD += JD.length + 1, JD = xD(DD, sD);
      const UD = /^-Y (.*) \+X (.*)$/g.exec(JD);
      if (!UD || UD.length < 3) throw "HDR Bad header format, no size";
      const dD = parseInt(UD[2]),
        uD = parseInt(UD[1]);
      if (dD < 8 || dD > 32767) throw "HDR Bad header format, unsupported size";
      return sD += JD.length + 1, {
        height: uD,
        width: dD,
        dataPosition: sD
      }
    }

    function uD(DD, JD) {
      return function(DD, JD) {
        let FD = JD.height;
        const kD = JD.width;
        let sD, xD, dD, uD, zD, jD, tD, eD, yD = JD.dataPosition;
        const hD = new ArrayBuffer(4 * kD),
          rD = new Uint8Array(hD),
          GD = new ArrayBuffer(JD.width * JD.height * 4 * 3),
          BD = new Float32Array(GD);
        for (; FD > 0;) {
          if (sD = DD[yD++], xD = DD[yD++], dD = DD[yD++], uD = DD[yD++], 2 != sD || 2 != xD || 128 & dD || JD.width < 8 || JD.width > 32767) return pD(DD, JD);
          if ((dD << 8 | uD) != kD) throw "HDR Bad header format, wrong scan line width";
          for (jD = 0, eD = 0; eD < 4; eD++)
            for (tD = (eD + 1) * kD; jD < tD;)
              if (sD = DD[yD++], xD = DD[yD++], sD > 128) {
                if (zD = sD - 128, 0 == zD || zD > tD - jD) throw "HDR Bad Format, bad scanline data (run)";
                for (; zD-- > 0;) rD[jD++] = xD
              } else {
                if (zD = sD, 0 == zD || zD > tD - jD) throw "HDR Bad Format, bad scanline data (non-run)";
                if (rD[jD++] = xD, --zD > 0)
                  for (let JD = 0; JD < zD; JD++) rD[jD++] = DD[yD++]
              } for (eD = 0; eD < kD; eD++) sD = rD[eD], xD = rD[eD + kD], dD = rD[eD + 2 * kD], uD = rD[eD + 3 * kD], UD(BD, sD, xD, dD, uD, (JD.height - FD) * kD * 3 + 3 * eD);
          FD--
        }
        return BD
      }(DD, JD)
    }

    function pD(DD, JD) {
      let FD = JD.height;
      const kD = JD.width;
      let sD, xD, dD, uD, pD, zD = JD.dataPosition;
      const jD = new ArrayBuffer(JD.width * JD.height * 4 * 3),
        tD = new Float32Array(jD);
      for (; FD > 0;) {
        for (pD = 0; pD < JD.width; pD++) sD = DD[zD++], xD = DD[zD++], dD = DD[zD++], uD = DD[zD++], UD(tD, sD, xD, dD, uD, (JD.height - FD) * kD * 3 + 3 * pD);
        FD--
      }
      return tD
    }
    sD.FACE_LEFT = [new kD.l(-1, -1, -1), new kD.l(1, -1, -1), new kD.l(-1, 1, -1), new kD.l(1, 1, -1)], sD.FACE_RIGHT = [new kD.l(1, -1, 1), new kD.l(-1, -1, 1), new kD.l(1, 1, 1), new kD.l(-1, 1, 1)], sD.FACE_FRONT = [new kD.l(1, -1, -1), new kD.l(1, -1, 1), new kD.l(1, 1, -1), new kD.l(1, 1, 1)], sD.FACE_BACK = [new kD.l(-1, -1, 1), new kD.l(-1, -1, -1), new kD.l(-1, 1, 1), new kD.l(-1, 1, -1)], sD.FACE_DOWN = [new kD.l(1, 1, -1), new kD.l(1, 1, 1), new kD.l(-1, 1, -1), new kD.l(-1, 1, 1)], sD.FACE_UP = [new kD.l(-1, -1, -1), new kD.l(-1, -1, 1), new kD.l(1, -1, -1), new kD.l(1, -1, 1)];
    class zD {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(DD, JD, FD) {
        const kD = new Uint8Array(DD.buffer, DD.byteOffset, DD.byteLength),
          sD = dD(kD),
          UD = uD(kD, sD),
          xD = sD.width * sD.height,
          pD = new Float32Array(4 * xD);
        for (let dD = 0; dD < xD; dD += 1) pD[4 * dD] = UD[3 * dD], pD[4 * dD + 1] = UD[3 * dD + 1], pD[4 * dD + 2] = UD[3 * dD + 2], pD[4 * dD + 3] = 1;
        FD(sD.width, sD.height, JD.generateMipMaps, !1, (() => {
          const DD = JD.vG();
          JD.type = 1, JD.format = 5, JD._gammaSpace = !1, DD._uploadDataToTextureDirectly(JD, pD)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);