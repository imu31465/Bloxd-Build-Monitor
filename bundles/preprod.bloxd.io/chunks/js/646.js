export const id = 646;
export const ids = [646];
export const modules = {
  55237: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      _HDRTextureLoader: () => CF
    });
    var HF = pF(39410);
    class oF {
      static ConvertPanoramaToCubemap(FF, jF, pF, HF) {
        let oF, vF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          WF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!FF) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (FF.length != jF * pF * 3) {
          if (FF.length != jF * pF * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          oF = 4
        } else oF = 3;
        return {
          front: this.CreateCubemapTexture(HF, this.FACE_FRONT, FF, jF, pF, vF, WF, oF),
          back: this.CreateCubemapTexture(HF, this.FACE_BACK, FF, jF, pF, vF, WF, oF),
          left: this.CreateCubemapTexture(HF, this.FACE_LEFT, FF, jF, pF, vF, WF, oF),
          right: this.CreateCubemapTexture(HF, this.FACE_RIGHT, FF, jF, pF, vF, WF, oF),
          up: this.CreateCubemapTexture(HF, this.FACE_UP, FF, jF, pF, vF, WF, oF),
          down: this.CreateCubemapTexture(HF, this.FACE_DOWN, FF, jF, pF, vF, WF, oF),
          size: HF,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(FF, jF, pF, HF, oF, vF, WF, tF) {
        const KF = new ArrayBuffer(FF * FF * 4 * 3),
          zF = new Float32Array(KF),
          CF = vF ? Math.max(1, Math.round(HF / 4 / FF)) : 1,
          qF = 1 / CF,
          gF = qF * qF,
          iF = jF[1].subtract(jF[0]).scale(qF / FF),
          lF = jF[3].subtract(jF[2]).scale(qF / FF),
          sF = 1 / FF;
        let ZF = 0;
        for (let yF = 0; yF < FF; yF++)
          for (let vF = 0; vF < CF; vF++) {
            let vF = jF[0],
              KF = jF[2];
            for (let jF = 0; jF < FF; jF++)
              for (let qF = 0; qF < CF; qF++) {
                const CF = KF.subtract(vF).scale(ZF).add(vF);
                CF.normalize();
                const qF = this.CalcProjectionSpherical(CF, pF, HF, oF, tF, WF);
                zF[yF * FF * 3 + 3 * jF + 0] += qF.r * gF, zF[yF * FF * 3 + 3 * jF + 1] += qF.g * gF, zF[yF * FF * 3 + 3 * jF + 2] += qF.b * gF, vF = vF.add(iF), KF = KF.add(lF)
              }
            ZF += sF * qF
          }
        return zF
      }
      static CalcProjectionSpherical(FF, jF, pF, HF, oF, vF) {
        let WF = Math.atan2(FF.z, FF.x);
        const tF = Math.acos(FF.y);
        for (; WF < -Math.PI;) WF += 2 * Math.PI;
        for (; WF > Math.PI;) WF -= 2 * Math.PI;
        let KF = WF / Math.PI;
        const zF = tF / Math.PI;
        KF = .5 * KF + .5;
        let CF = Math.round(KF * pF);
        CF < 0 ? CF = 0 : CF >= pF && (CF = pF - 1);
        let qF = Math.round(zF * HF);
        qF < 0 ? qF = 0 : qF >= HF && (qF = HF - 1);
        const gF = vF ? HF - qF - 1 : qF;
        return {
          r: jF[gF * pF * oF + CF * oF + 0],
          g: jF[gF * pF * oF + CF * oF + 1],
          b: jF[gF * pF * oF + CF * oF + 2]
        }
      }
    }

    function vF(FF, jF, pF, HF, oF, vF) {
      oF > 0 ? (oF = function(FF, jF) {
        return jF > 1023 ? FF * Math.pow(2, 1023) * Math.pow(2, jF - 1023) : jF < -1074 ? FF * Math.pow(2, -1074) * Math.pow(2, jF + 1074) : FF * Math.pow(2, jF)
      }(1, oF - 136), FF[vF + 0] = jF * oF, FF[vF + 1] = pF * oF, FF[vF + 2] = HF * oF) : (FF[vF + 0] = 0, FF[vF + 1] = 0, FF[vF + 2] = 0)
    }

    function WF(FF, jF) {
      let pF, HF = "";
      for (let oF = jF; oF < FF.length - jF && (pF = String.fromCharCode(FF[oF]), "\n" != pF); oF++) HF += pF;
      return HF
    }

    function tF(FF) {
      let jF = WF(FF, 0);
      if ("#" != jF[0] || "?" != jF[1]) throw "Bad HDR Format.";
      let pF = !1,
        HF = !1,
        oF = 0;
      do {
        oF += jF.length + 1, jF = WF(FF, oF), "FORMAT=32-bit_rle_rgbe" == jF ? HF = !0 : 0 == jF.length && (pF = !0)
      } while (!pF);
      if (!HF) throw "HDR Bad header format, unsupported FORMAT";
      oF += jF.length + 1, jF = WF(FF, oF);
      const vF = /^-Y (.*) \+X (.*)$/g.exec(jF);
      if (!vF || vF.length < 3) throw "HDR Bad header format, no size";
      const tF = parseInt(vF[2]),
        KF = parseInt(vF[1]);
      if (tF < 8 || tF > 32767) throw "HDR Bad header format, unsupported size";
      return oF += jF.length + 1, {
        height: KF,
        width: tF,
        dataPosition: oF
      }
    }

    function KF(FF, jF) {
      return function(FF, jF) {
        let pF = jF.height;
        const HF = jF.width;
        let oF, WF, tF, KF, CF, qF, gF, iF, lF = jF.dataPosition;
        const sF = new ArrayBuffer(4 * HF),
          ZF = new Uint8Array(sF),
          yF = new ArrayBuffer(jF.width * jF.height * 4 * 3),
          JF = new Float32Array(yF);
        for (; pF > 0;) {
          if (oF = FF[lF++], WF = FF[lF++], tF = FF[lF++], KF = FF[lF++], 2 != oF || 2 != WF || 128 & tF || jF.width < 8 || jF.width > 32767) return zF(FF, jF);
          if ((tF << 8 | KF) != HF) throw "HDR Bad header format, wrong scan line width";
          for (qF = 0, iF = 0; iF < 4; iF++)
            for (gF = (iF + 1) * HF; qF < gF;)
              if (oF = FF[lF++], WF = FF[lF++], oF > 128) {
                if (CF = oF - 128, 0 == CF || CF > gF - qF) throw "HDR Bad Format, bad scanline data (run)";
                for (; CF-- > 0;) ZF[qF++] = WF
              } else {
                if (CF = oF, 0 == CF || CF > gF - qF) throw "HDR Bad Format, bad scanline data (non-run)";
                if (ZF[qF++] = WF, --CF > 0)
                  for (let jF = 0; jF < CF; jF++) ZF[qF++] = FF[lF++]
              } for (iF = 0; iF < HF; iF++) oF = ZF[iF], WF = ZF[iF + HF], tF = ZF[iF + 2 * HF], KF = ZF[iF + 3 * HF], vF(JF, oF, WF, tF, KF, (jF.height - pF) * HF * 3 + 3 * iF);
          pF--
        }
        return JF
      }(FF, jF)
    }

    function zF(FF, jF) {
      let pF = jF.height;
      const HF = jF.width;
      let oF, WF, tF, KF, zF, CF = jF.dataPosition;
      const qF = new ArrayBuffer(jF.width * jF.height * 4 * 3),
        gF = new Float32Array(qF);
      for (; pF > 0;) {
        for (zF = 0; zF < jF.width; zF++) oF = FF[CF++], WF = FF[CF++], tF = FF[CF++], KF = FF[CF++], vF(gF, oF, WF, tF, KF, (jF.height - pF) * HF * 3 + 3 * zF);
        pF--
      }
      return gF
    }
    oF.FACE_LEFT = [new HF.q(-1, -1, -1), new HF.q(1, -1, -1), new HF.q(-1, 1, -1), new HF.q(1, 1, -1)], oF.FACE_RIGHT = [new HF.q(1, -1, 1), new HF.q(-1, -1, 1), new HF.q(1, 1, 1), new HF.q(-1, 1, 1)], oF.FACE_FRONT = [new HF.q(1, -1, -1), new HF.q(1, -1, 1), new HF.q(1, 1, -1), new HF.q(1, 1, 1)], oF.FACE_BACK = [new HF.q(-1, -1, 1), new HF.q(-1, -1, -1), new HF.q(-1, 1, 1), new HF.q(-1, 1, -1)], oF.FACE_DOWN = [new HF.q(1, 1, -1), new HF.q(1, 1, 1), new HF.q(-1, 1, -1), new HF.q(-1, 1, 1)], oF.FACE_UP = [new HF.q(-1, -1, -1), new HF.q(-1, -1, 1), new HF.q(1, -1, -1), new HF.q(1, -1, 1)];
    class CF {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(FF, jF, pF) {
        const HF = new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength),
          oF = tF(HF),
          vF = KF(HF, oF),
          WF = oF.width * oF.height,
          zF = new Float32Array(4 * WF);
        for (let tF = 0; tF < WF; tF += 1) zF[4 * tF] = vF[3 * tF], zF[4 * tF + 1] = vF[3 * tF + 1], zF[4 * tF + 2] = vF[3 * tF + 2], zF[4 * tF + 3] = 1;
        pF(oF.width, oF.height, jF.generateMipMaps, !1, (() => {
          const FF = jF.Gl();
          jF.type = 1, jF.format = 5, jF._gammaSpace = !1, FF._uploadDataToTextureDirectly(jF, zF)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);