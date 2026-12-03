export const id = 665;
export const ids = [665];
export const modules = {
  56728: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      _HDRTextureLoader: () => lI
    });
    var WI = sI(40244);
    class QI {
      static ConvertPanoramaToCubemap(II, RI, sI, WI) {
        let QI, TI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          eI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!II) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (II.length != RI * sI * 3) {
          if (II.length != RI * sI * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          QI = 4
        } else QI = 3;
        return {
          front: this.CreateCubemapTexture(WI, this.FACE_FRONT, II, RI, sI, TI, eI, QI),
          back: this.CreateCubemapTexture(WI, this.FACE_BACK, II, RI, sI, TI, eI, QI),
          left: this.CreateCubemapTexture(WI, this.FACE_LEFT, II, RI, sI, TI, eI, QI),
          right: this.CreateCubemapTexture(WI, this.FACE_RIGHT, II, RI, sI, TI, eI, QI),
          up: this.CreateCubemapTexture(WI, this.FACE_UP, II, RI, sI, TI, eI, QI),
          down: this.CreateCubemapTexture(WI, this.FACE_DOWN, II, RI, sI, TI, eI, QI),
          size: WI,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(II, RI, sI, WI, QI, TI, eI, gI) {
        const MI = new ArrayBuffer(II * II * 4 * 3),
          OI = new Float32Array(MI),
          lI = TI ? Math.max(1, Math.round(WI / 4 / II)) : 1,
          AI = 1 / lI,
          cI = AI * AI,
          zI = RI[1].subtract(RI[0]).scale(AI / II),
          JI = RI[3].subtract(RI[2]).scale(AI / II),
          qI = 1 / II;
        let XI = 0;
        for (let wI = 0; wI < II; wI++)
          for (let TI = 0; TI < lI; TI++) {
            let TI = RI[0],
              MI = RI[2];
            for (let RI = 0; RI < II; RI++)
              for (let AI = 0; AI < lI; AI++) {
                const lI = MI.subtract(TI).scale(XI).add(TI);
                lI.normalize();
                const AI = this.CalcProjectionSpherical(lI, sI, WI, QI, gI, eI);
                OI[wI * II * 3 + 3 * RI + 0] += AI.r * cI, OI[wI * II * 3 + 3 * RI + 1] += AI.g * cI, OI[wI * II * 3 + 3 * RI + 2] += AI.b * cI, TI = TI.add(zI), MI = MI.add(JI)
              }
            XI += qI * AI
          }
        return OI
      }
      static CalcProjectionSpherical(II, RI, sI, WI, QI, TI) {
        let eI = Math.atan2(II.z, II.x);
        const gI = Math.acos(II.y);
        for (; eI < -Math.PI;) eI += 2 * Math.PI;
        for (; eI > Math.PI;) eI -= 2 * Math.PI;
        let MI = eI / Math.PI;
        const OI = gI / Math.PI;
        MI = .5 * MI + .5;
        let lI = Math.round(MI * sI);
        lI < 0 ? lI = 0 : lI >= sI && (lI = sI - 1);
        let AI = Math.round(OI * WI);
        AI < 0 ? AI = 0 : AI >= WI && (AI = WI - 1);
        const cI = TI ? WI - AI - 1 : AI;
        return {
          r: RI[cI * sI * QI + lI * QI + 0],
          g: RI[cI * sI * QI + lI * QI + 1],
          b: RI[cI * sI * QI + lI * QI + 2]
        }
      }
    }

    function TI(II, RI, sI, WI, QI, TI) {
      QI > 0 ? (QI = function(II, RI) {
        return RI > 1023 ? II * Math.pow(2, 1023) * Math.pow(2, RI - 1023) : RI < -1074 ? II * Math.pow(2, -1074) * Math.pow(2, RI + 1074) : II * Math.pow(2, RI)
      }(1, QI - 136), II[TI + 0] = RI * QI, II[TI + 1] = sI * QI, II[TI + 2] = WI * QI) : (II[TI + 0] = 0, II[TI + 1] = 0, II[TI + 2] = 0)
    }

    function eI(II, RI) {
      let sI, WI = "";
      for (let QI = RI; QI < II.length - RI && (sI = String.fromCharCode(II[QI]), "\n" != sI); QI++) WI += sI;
      return WI
    }

    function gI(II) {
      let RI = eI(II, 0);
      if ("#" != RI[0] || "?" != RI[1]) throw "Bad HDR Format.";
      let sI = !1,
        WI = !1,
        QI = 0;
      do {
        QI += RI.length + 1, RI = eI(II, QI), "FORMAT=32-bit_rle_rgbe" == RI ? WI = !0 : 0 == RI.length && (sI = !0)
      } while (!sI);
      if (!WI) throw "HDR Bad header format, unsupported FORMAT";
      QI += RI.length + 1, RI = eI(II, QI);
      const TI = /^-Y (.*) \+X (.*)$/g.exec(RI);
      if (!TI || TI.length < 3) throw "HDR Bad header format, no size";
      const gI = parseInt(TI[2]),
        MI = parseInt(TI[1]);
      if (gI < 8 || gI > 32767) throw "HDR Bad header format, unsupported size";
      return QI += RI.length + 1, {
        height: MI,
        width: gI,
        dataPosition: QI
      }
    }

    function MI(II, RI) {
      return function(II, RI) {
        let sI = RI.height;
        const WI = RI.width;
        let QI, eI, gI, MI, lI, AI, cI, zI, JI = RI.dataPosition;
        const qI = new ArrayBuffer(4 * WI),
          XI = new Uint8Array(qI),
          wI = new ArrayBuffer(RI.width * RI.height * 4 * 3),
          EI = new Float32Array(wI);
        for (; sI > 0;) {
          if (QI = II[JI++], eI = II[JI++], gI = II[JI++], MI = II[JI++], 2 != QI || 2 != eI || 128 & gI || RI.width < 8 || RI.width > 32767) return OI(II, RI);
          if ((gI << 8 | MI) != WI) throw "HDR Bad header format, wrong scan line width";
          for (AI = 0, zI = 0; zI < 4; zI++)
            for (cI = (zI + 1) * WI; AI < cI;)
              if (QI = II[JI++], eI = II[JI++], QI > 128) {
                if (lI = QI - 128, 0 == lI || lI > cI - AI) throw "HDR Bad Format, bad scanline data (run)";
                for (; lI-- > 0;) XI[AI++] = eI
              } else {
                if (lI = QI, 0 == lI || lI > cI - AI) throw "HDR Bad Format, bad scanline data (non-run)";
                if (XI[AI++] = eI, --lI > 0)
                  for (let RI = 0; RI < lI; RI++) XI[AI++] = II[JI++]
              } for (zI = 0; zI < WI; zI++) QI = XI[zI], eI = XI[zI + WI], gI = XI[zI + 2 * WI], MI = XI[zI + 3 * WI], TI(EI, QI, eI, gI, MI, (RI.height - sI) * WI * 3 + 3 * zI);
          sI--
        }
        return EI
      }(II, RI)
    }

    function OI(II, RI) {
      let sI = RI.height;
      const WI = RI.width;
      let QI, eI, gI, MI, OI, lI = RI.dataPosition;
      const AI = new ArrayBuffer(RI.width * RI.height * 4 * 3),
        cI = new Float32Array(AI);
      for (; sI > 0;) {
        for (OI = 0; OI < RI.width; OI++) QI = II[lI++], eI = II[lI++], gI = II[lI++], MI = II[lI++], TI(cI, QI, eI, gI, MI, (RI.height - sI) * WI * 3 + 3 * OI);
        sI--
      }
      return cI
    }
    QI.FACE_LEFT = [new WI.n(-1, -1, -1), new WI.n(1, -1, -1), new WI.n(-1, 1, -1), new WI.n(1, 1, -1)], QI.FACE_RIGHT = [new WI.n(1, -1, 1), new WI.n(-1, -1, 1), new WI.n(1, 1, 1), new WI.n(-1, 1, 1)], QI.FACE_FRONT = [new WI.n(1, -1, -1), new WI.n(1, -1, 1), new WI.n(1, 1, -1), new WI.n(1, 1, 1)], QI.FACE_BACK = [new WI.n(-1, -1, 1), new WI.n(-1, -1, -1), new WI.n(-1, 1, 1), new WI.n(-1, 1, -1)], QI.FACE_DOWN = [new WI.n(1, 1, -1), new WI.n(1, 1, 1), new WI.n(-1, 1, -1), new WI.n(-1, 1, 1)], QI.FACE_UP = [new WI.n(-1, -1, -1), new WI.n(-1, -1, 1), new WI.n(1, -1, -1), new WI.n(1, -1, 1)];
    class lI {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(II, RI, sI) {
        const WI = new Uint8Array(II.buffer, II.byteOffset, II.byteLength),
          QI = gI(WI),
          TI = MI(WI, QI),
          eI = QI.width * QI.height,
          OI = new Float32Array(4 * eI);
        for (let gI = 0; gI < eI; gI += 1) OI[4 * gI] = TI[3 * gI], OI[4 * gI + 1] = TI[3 * gI + 1], OI[4 * gI + 2] = TI[3 * gI + 2], OI[4 * gI + 3] = 1;
        sI(QI.width, QI.height, RI.generateMipMaps, !1, (() => {
          const II = RI.iJ();
          RI.type = 1, RI.format = 5, RI._gammaSpace = !1, II._uploadDataToTextureDirectly(RI, OI)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);