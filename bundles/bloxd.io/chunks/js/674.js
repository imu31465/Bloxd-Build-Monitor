export const id = 674;
export const ids = [674];
export const modules = {
  57899: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      _HDRTextureLoader: () => IP
    });
    var AP = RP(40968);
    class fP {
      static ConvertPanoramaToCubemap(PP, JP, RP, AP) {
        let fP, sP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          SP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!PP) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (PP.length != JP * RP * 3) {
          if (PP.length != JP * RP * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          fP = 4
        } else fP = 3;
        return {
          front: this.CreateCubemapTexture(AP, this.FACE_FRONT, PP, JP, RP, sP, SP, fP),
          back: this.CreateCubemapTexture(AP, this.FACE_BACK, PP, JP, RP, sP, SP, fP),
          left: this.CreateCubemapTexture(AP, this.FACE_LEFT, PP, JP, RP, sP, SP, fP),
          right: this.CreateCubemapTexture(AP, this.FACE_RIGHT, PP, JP, RP, sP, SP, fP),
          up: this.CreateCubemapTexture(AP, this.FACE_UP, PP, JP, RP, sP, SP, fP),
          down: this.CreateCubemapTexture(AP, this.FACE_DOWN, PP, JP, RP, sP, SP, fP),
          size: AP,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(PP, JP, RP, AP, fP, sP, SP, GP) {
        const lP = new ArrayBuffer(PP * PP * 4 * 3),
          wP = new Float32Array(lP),
          IP = sP ? Math.max(1, Math.round(AP / 4 / PP)) : 1,
          gP = 1 / IP,
          jP = gP * gP,
          vP = JP[1].subtract(JP[0]).scale(gP / PP),
          yP = JP[3].subtract(JP[2]).scale(gP / PP),
          zP = 1 / PP;
        let pP = 0;
        for (let xP = 0; xP < PP; xP++)
          for (let sP = 0; sP < IP; sP++) {
            let sP = JP[0],
              lP = JP[2];
            for (let JP = 0; JP < PP; JP++)
              for (let gP = 0; gP < IP; gP++) {
                const IP = lP.subtract(sP).scale(pP).add(sP);
                IP.normalize();
                const gP = this.CalcProjectionSpherical(IP, RP, AP, fP, GP, SP);
                wP[xP * PP * 3 + 3 * JP + 0] += gP.r * jP, wP[xP * PP * 3 + 3 * JP + 1] += gP.g * jP, wP[xP * PP * 3 + 3 * JP + 2] += gP.b * jP, sP = sP.add(vP), lP = lP.add(yP)
              }
            pP += zP * gP
          }
        return wP
      }
      static CalcProjectionSpherical(PP, JP, RP, AP, fP, sP) {
        let SP = Math.atan2(PP.z, PP.x);
        const GP = Math.acos(PP.y);
        for (; SP < -Math.PI;) SP += 2 * Math.PI;
        for (; SP > Math.PI;) SP -= 2 * Math.PI;
        let lP = SP / Math.PI;
        const wP = GP / Math.PI;
        lP = .5 * lP + .5;
        let IP = Math.round(lP * RP);
        IP < 0 ? IP = 0 : IP >= RP && (IP = RP - 1);
        let gP = Math.round(wP * AP);
        gP < 0 ? gP = 0 : gP >= AP && (gP = AP - 1);
        const jP = sP ? AP - gP - 1 : gP;
        return {
          r: JP[jP * RP * fP + IP * fP + 0],
          g: JP[jP * RP * fP + IP * fP + 1],
          b: JP[jP * RP * fP + IP * fP + 2]
        }
      }
    }

    function sP(PP, JP, RP, AP, fP, sP) {
      fP > 0 ? (fP = function(PP, JP) {
        return JP > 1023 ? PP * Math.pow(2, 1023) * Math.pow(2, JP - 1023) : JP < -1074 ? PP * Math.pow(2, -1074) * Math.pow(2, JP + 1074) : PP * Math.pow(2, JP)
      }(1, fP - 136), PP[sP + 0] = JP * fP, PP[sP + 1] = RP * fP, PP[sP + 2] = AP * fP) : (PP[sP + 0] = 0, PP[sP + 1] = 0, PP[sP + 2] = 0)
    }

    function SP(PP, JP) {
      let RP, AP = "";
      for (let fP = JP; fP < PP.length - JP && (RP = String.fromCharCode(PP[fP]), "\n" != RP); fP++) AP += RP;
      return AP
    }

    function GP(PP) {
      let JP = SP(PP, 0);
      if ("#" != JP[0] || "?" != JP[1]) throw "Bad HDR Format.";
      let RP = !1,
        AP = !1,
        fP = 0;
      do {
        fP += JP.length + 1, JP = SP(PP, fP), "FORMAT=32-bit_rle_rgbe" == JP ? AP = !0 : 0 == JP.length && (RP = !0)
      } while (!RP);
      if (!AP) throw "HDR Bad header format, unsupported FORMAT";
      fP += JP.length + 1, JP = SP(PP, fP);
      const sP = /^-Y (.*) \+X (.*)$/g.exec(JP);
      if (!sP || sP.length < 3) throw "HDR Bad header format, no size";
      const GP = parseInt(sP[2]),
        lP = parseInt(sP[1]);
      if (GP < 8 || GP > 32767) throw "HDR Bad header format, unsupported size";
      return fP += JP.length + 1, {
        height: lP,
        width: GP,
        dataPosition: fP
      }
    }

    function lP(PP, JP) {
      return function(PP, JP) {
        let RP = JP.height;
        const AP = JP.width;
        let fP, SP, GP, lP, IP, gP, jP, vP, yP = JP.dataPosition;
        const zP = new ArrayBuffer(4 * AP),
          pP = new Uint8Array(zP),
          xP = new ArrayBuffer(JP.width * JP.height * 4 * 3),
          LP = new Float32Array(xP);
        for (; RP > 0;) {
          if (fP = PP[yP++], SP = PP[yP++], GP = PP[yP++], lP = PP[yP++], 2 != fP || 2 != SP || 128 & GP || JP.width < 8 || JP.width > 32767) return wP(PP, JP);
          if ((GP << 8 | lP) != AP) throw "HDR Bad header format, wrong scan line width";
          for (gP = 0, vP = 0; vP < 4; vP++)
            for (jP = (vP + 1) * AP; gP < jP;)
              if (fP = PP[yP++], SP = PP[yP++], fP > 128) {
                if (IP = fP - 128, 0 == IP || IP > jP - gP) throw "HDR Bad Format, bad scanline data (run)";
                for (; IP-- > 0;) pP[gP++] = SP
              } else {
                if (IP = fP, 0 == IP || IP > jP - gP) throw "HDR Bad Format, bad scanline data (non-run)";
                if (pP[gP++] = SP, --IP > 0)
                  for (let JP = 0; JP < IP; JP++) pP[gP++] = PP[yP++]
              } for (vP = 0; vP < AP; vP++) fP = pP[vP], SP = pP[vP + AP], GP = pP[vP + 2 * AP], lP = pP[vP + 3 * AP], sP(LP, fP, SP, GP, lP, (JP.height - RP) * AP * 3 + 3 * vP);
          RP--
        }
        return LP
      }(PP, JP)
    }

    function wP(PP, JP) {
      let RP = JP.height;
      const AP = JP.width;
      let fP, SP, GP, lP, wP, IP = JP.dataPosition;
      const gP = new ArrayBuffer(JP.width * JP.height * 4 * 3),
        jP = new Float32Array(gP);
      for (; RP > 0;) {
        for (wP = 0; wP < JP.width; wP++) fP = PP[IP++], SP = PP[IP++], GP = PP[IP++], lP = PP[IP++], sP(jP, fP, SP, GP, lP, (JP.height - RP) * AP * 3 + 3 * wP);
        RP--
      }
      return jP
    }
    fP.FACE_LEFT = [new AP.s(-1, -1, -1), new AP.s(1, -1, -1), new AP.s(-1, 1, -1), new AP.s(1, 1, -1)], fP.FACE_RIGHT = [new AP.s(1, -1, 1), new AP.s(-1, -1, 1), new AP.s(1, 1, 1), new AP.s(-1, 1, 1)], fP.FACE_FRONT = [new AP.s(1, -1, -1), new AP.s(1, -1, 1), new AP.s(1, 1, -1), new AP.s(1, 1, 1)], fP.FACE_BACK = [new AP.s(-1, -1, 1), new AP.s(-1, -1, -1), new AP.s(-1, 1, 1), new AP.s(-1, 1, -1)], fP.FACE_DOWN = [new AP.s(1, 1, -1), new AP.s(1, 1, 1), new AP.s(-1, 1, -1), new AP.s(-1, 1, 1)], fP.FACE_UP = [new AP.s(-1, -1, -1), new AP.s(-1, -1, 1), new AP.s(1, -1, -1), new AP.s(1, -1, 1)];
    class IP {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(PP, JP, RP) {
        const AP = new Uint8Array(PP.buffer, PP.byteOffset, PP.byteLength),
          fP = GP(AP),
          sP = lP(AP, fP),
          SP = fP.width * fP.height,
          wP = new Float32Array(4 * SP);
        for (let GP = 0; GP < SP; GP += 1) wP[4 * GP] = sP[3 * GP], wP[4 * GP + 1] = sP[3 * GP + 1], wP[4 * GP + 2] = sP[3 * GP + 2], wP[4 * GP + 3] = 1;
        RP(fP.width, fP.height, JP.generateMipMaps, !1, (() => {
          const PP = JP.Ky();
          JP.type = 1, JP.format = 5, JP._gammaSpace = !1, PP._uploadDataToTextureDirectly(JP, wP)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);