export const id = 636;
export const ids = [636];
export const modules = {
  54718: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      _HDRTextureLoader: () => bC
    });
    var oC = lC(39144);
    class aC {
      static ConvertPanoramaToCubemap(CC, DC, lC, oC) {
        let aC, PC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          AC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!CC) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (CC.length != DC * lC * 3) {
          if (CC.length != DC * lC * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          aC = 4
        } else aC = 3;
        return {
          front: this.CreateCubemapTexture(oC, this.FACE_FRONT, CC, DC, lC, PC, AC, aC),
          back: this.CreateCubemapTexture(oC, this.FACE_BACK, CC, DC, lC, PC, AC, aC),
          left: this.CreateCubemapTexture(oC, this.FACE_LEFT, CC, DC, lC, PC, AC, aC),
          right: this.CreateCubemapTexture(oC, this.FACE_RIGHT, CC, DC, lC, PC, AC, aC),
          up: this.CreateCubemapTexture(oC, this.FACE_UP, CC, DC, lC, PC, AC, aC),
          down: this.CreateCubemapTexture(oC, this.FACE_DOWN, CC, DC, lC, PC, AC, aC),
          size: oC,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(CC, DC, lC, oC, aC, PC, AC, KC) {
        const LC = new ArrayBuffer(CC * CC * 4 * 3),
          vC = new Float32Array(LC),
          bC = PC ? Math.max(1, Math.round(oC / 4 / CC)) : 1,
          cC = 1 / bC,
          hC = cC * cC,
          kC = DC[1].subtract(DC[0]).scale(cC / CC),
          QC = DC[3].subtract(DC[2]).scale(cC / CC),
          rC = 1 / CC;
        let yC = 0;
        for (let iC = 0; iC < CC; iC++)
          for (let PC = 0; PC < bC; PC++) {
            let PC = DC[0],
              LC = DC[2];
            for (let DC = 0; DC < CC; DC++)
              for (let cC = 0; cC < bC; cC++) {
                const bC = LC.subtract(PC).scale(yC).add(PC);
                bC.normalize();
                const cC = this.CalcProjectionSpherical(bC, lC, oC, aC, KC, AC);
                vC[iC * CC * 3 + 3 * DC + 0] += cC.r * hC, vC[iC * CC * 3 + 3 * DC + 1] += cC.g * hC, vC[iC * CC * 3 + 3 * DC + 2] += cC.b * hC, PC = PC.add(kC), LC = LC.add(QC)
              }
            yC += rC * cC
          }
        return vC
      }
      static CalcProjectionSpherical(CC, DC, lC, oC, aC, PC) {
        let AC = Math.atan2(CC.z, CC.x);
        const KC = Math.acos(CC.y);
        for (; AC < -Math.PI;) AC += 2 * Math.PI;
        for (; AC > Math.PI;) AC -= 2 * Math.PI;
        let LC = AC / Math.PI;
        const vC = KC / Math.PI;
        LC = .5 * LC + .5;
        let bC = Math.round(LC * lC);
        bC < 0 ? bC = 0 : bC >= lC && (bC = lC - 1);
        let cC = Math.round(vC * oC);
        cC < 0 ? cC = 0 : cC >= oC && (cC = oC - 1);
        const hC = PC ? oC - cC - 1 : cC;
        return {
          r: DC[hC * lC * aC + bC * aC + 0],
          g: DC[hC * lC * aC + bC * aC + 1],
          b: DC[hC * lC * aC + bC * aC + 2]
        }
      }
    }

    function PC(CC, DC, lC, oC, aC, PC) {
      aC > 0 ? (aC = function(CC, DC) {
        return DC > 1023 ? CC * Math.pow(2, 1023) * Math.pow(2, DC - 1023) : DC < -1074 ? CC * Math.pow(2, -1074) * Math.pow(2, DC + 1074) : CC * Math.pow(2, DC)
      }(1, aC - 136), CC[PC + 0] = DC * aC, CC[PC + 1] = lC * aC, CC[PC + 2] = oC * aC) : (CC[PC + 0] = 0, CC[PC + 1] = 0, CC[PC + 2] = 0)
    }

    function AC(CC, DC) {
      let lC, oC = "";
      for (let aC = DC; aC < CC.length - DC && (lC = String.fromCharCode(CC[aC]), "\n" != lC); aC++) oC += lC;
      return oC
    }

    function KC(CC) {
      let DC = AC(CC, 0);
      if ("#" != DC[0] || "?" != DC[1]) throw "Bad HDR Format.";
      let lC = !1,
        oC = !1,
        aC = 0;
      do {
        aC += DC.length + 1, DC = AC(CC, aC), "FORMAT=32-bit_rle_rgbe" == DC ? oC = !0 : 0 == DC.length && (lC = !0)
      } while (!lC);
      if (!oC) throw "HDR Bad header format, unsupported FORMAT";
      aC += DC.length + 1, DC = AC(CC, aC);
      const PC = /^-Y (.*) \+X (.*)$/g.exec(DC);
      if (!PC || PC.length < 3) throw "HDR Bad header format, no size";
      const KC = parseInt(PC[2]),
        LC = parseInt(PC[1]);
      if (KC < 8 || KC > 32767) throw "HDR Bad header format, unsupported size";
      return aC += DC.length + 1, {
        height: LC,
        width: KC,
        dataPosition: aC
      }
    }

    function LC(CC, DC) {
      return function(CC, DC) {
        let lC = DC.height;
        const oC = DC.width;
        let aC, AC, KC, LC, bC, cC, hC, kC, QC = DC.dataPosition;
        const rC = new ArrayBuffer(4 * oC),
          yC = new Uint8Array(rC),
          iC = new ArrayBuffer(DC.width * DC.height * 4 * 3),
          XC = new Float32Array(iC);
        for (; lC > 0;) {
          if (aC = CC[QC++], AC = CC[QC++], KC = CC[QC++], LC = CC[QC++], 2 != aC || 2 != AC || 128 & KC || DC.width < 8 || DC.width > 32767) return vC(CC, DC);
          if ((KC << 8 | LC) != oC) throw "HDR Bad header format, wrong scan line width";
          for (cC = 0, kC = 0; kC < 4; kC++)
            for (hC = (kC + 1) * oC; cC < hC;)
              if (aC = CC[QC++], AC = CC[QC++], aC > 128) {
                if (bC = aC - 128, 0 == bC || bC > hC - cC) throw "HDR Bad Format, bad scanline data (run)";
                for (; bC-- > 0;) yC[cC++] = AC
              } else {
                if (bC = aC, 0 == bC || bC > hC - cC) throw "HDR Bad Format, bad scanline data (non-run)";
                if (yC[cC++] = AC, --bC > 0)
                  for (let DC = 0; DC < bC; DC++) yC[cC++] = CC[QC++]
              } for (kC = 0; kC < oC; kC++) aC = yC[kC], AC = yC[kC + oC], KC = yC[kC + 2 * oC], LC = yC[kC + 3 * oC], PC(XC, aC, AC, KC, LC, (DC.height - lC) * oC * 3 + 3 * kC);
          lC--
        }
        return XC
      }(CC, DC)
    }

    function vC(CC, DC) {
      let lC = DC.height;
      const oC = DC.width;
      let aC, AC, KC, LC, vC, bC = DC.dataPosition;
      const cC = new ArrayBuffer(DC.width * DC.height * 4 * 3),
        hC = new Float32Array(cC);
      for (; lC > 0;) {
        for (vC = 0; vC < DC.width; vC++) aC = CC[bC++], AC = CC[bC++], KC = CC[bC++], LC = CC[bC++], PC(hC, aC, AC, KC, LC, (DC.height - lC) * oC * 3 + 3 * vC);
        lC--
      }
      return hC
    }
    aC.FACE_LEFT = [new oC.k(-1, -1, -1), new oC.k(1, -1, -1), new oC.k(-1, 1, -1), new oC.k(1, 1, -1)], aC.FACE_RIGHT = [new oC.k(1, -1, 1), new oC.k(-1, -1, 1), new oC.k(1, 1, 1), new oC.k(-1, 1, 1)], aC.FACE_FRONT = [new oC.k(1, -1, -1), new oC.k(1, -1, 1), new oC.k(1, 1, -1), new oC.k(1, 1, 1)], aC.FACE_BACK = [new oC.k(-1, -1, 1), new oC.k(-1, -1, -1), new oC.k(-1, 1, 1), new oC.k(-1, 1, -1)], aC.FACE_DOWN = [new oC.k(1, 1, -1), new oC.k(1, 1, 1), new oC.k(-1, 1, -1), new oC.k(-1, 1, 1)], aC.FACE_UP = [new oC.k(-1, -1, -1), new oC.k(-1, -1, 1), new oC.k(1, -1, -1), new oC.k(1, -1, 1)];
    class bC {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(CC, DC, lC) {
        const oC = new Uint8Array(CC.buffer, CC.byteOffset, CC.byteLength),
          aC = KC(oC),
          PC = LC(oC, aC),
          AC = aC.width * aC.height,
          vC = new Float32Array(4 * AC);
        for (let KC = 0; KC < AC; KC += 1) vC[4 * KC] = PC[3 * KC], vC[4 * KC + 1] = PC[3 * KC + 1], vC[4 * KC + 2] = PC[3 * KC + 2], vC[4 * KC + 3] = 1;
        lC(aC.width, aC.height, DC.generateMipMaps, !1, (() => {
          const CC = DC.eQ();
          DC.type = 1, DC.format = 5, DC._gammaSpace = !1, CC._uploadDataToTextureDirectly(DC, vC)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);