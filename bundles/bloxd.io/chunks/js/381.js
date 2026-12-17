export const id = 381;
export const ids = [381];
export const modules = {
  56108: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      _HDRTextureLoader: () => QO
    });
    var TO = MO(43183);
    class SO {
      static ConvertPanoramaToCubemap(OO, DO, MO, TO) {
        let SO, HO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          IO = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!OO) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (OO.length != DO * MO * 3) {
          if (OO.length != DO * MO * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          SO = 4
        } else SO = 3;
        return {
          front: this.CreateCubemapTexture(TO, this.FACE_FRONT, OO, DO, MO, HO, IO, SO),
          back: this.CreateCubemapTexture(TO, this.FACE_BACK, OO, DO, MO, HO, IO, SO),
          left: this.CreateCubemapTexture(TO, this.FACE_LEFT, OO, DO, MO, HO, IO, SO),
          right: this.CreateCubemapTexture(TO, this.FACE_RIGHT, OO, DO, MO, HO, IO, SO),
          up: this.CreateCubemapTexture(TO, this.FACE_UP, OO, DO, MO, HO, IO, SO),
          down: this.CreateCubemapTexture(TO, this.FACE_DOWN, OO, DO, MO, HO, IO, SO),
          size: TO,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(OO, DO, MO, TO, SO, HO, IO, uO) {
        const kO = new ArrayBuffer(OO * OO * 4 * 3),
          aO = new Float32Array(kO),
          QO = HO ? Math.max(1, Math.round(TO / 4 / OO)) : 1,
          LO = 1 / QO,
          gO = LO * LO,
          zO = DO[1].subtract(DO[0]).scale(LO / OO),
          EO = DO[3].subtract(DO[2]).scale(LO / OO),
          PO = 1 / OO;
        let xO = 0;
        for (let XO = 0; XO < OO; XO++)
          for (let HO = 0; HO < QO; HO++) {
            let HO = DO[0],
              kO = DO[2];
            for (let DO = 0; DO < OO; DO++)
              for (let LO = 0; LO < QO; LO++) {
                const QO = kO.subtract(HO).scale(xO).add(HO);
                QO.normalize();
                const LO = this.CalcProjectionSpherical(QO, MO, TO, SO, uO, IO);
                aO[XO * OO * 3 + 3 * DO + 0] += LO.r * gO, aO[XO * OO * 3 + 3 * DO + 1] += LO.g * gO, aO[XO * OO * 3 + 3 * DO + 2] += LO.b * gO, HO = HO.add(zO), kO = kO.add(EO)
              }
            xO += PO * LO
          }
        return aO
      }
      static CalcProjectionSpherical(OO, DO, MO, TO, SO, HO) {
        let IO = Math.atan2(OO.z, OO.x);
        const uO = Math.acos(OO.y);
        for (; IO < -Math.PI;) IO += 2 * Math.PI;
        for (; IO > Math.PI;) IO -= 2 * Math.PI;
        let kO = IO / Math.PI;
        const aO = uO / Math.PI;
        kO = .5 * kO + .5;
        let QO = Math.round(kO * MO);
        QO < 0 ? QO = 0 : QO >= MO && (QO = MO - 1);
        let LO = Math.round(aO * TO);
        LO < 0 ? LO = 0 : LO >= TO && (LO = TO - 1);
        const gO = HO ? TO - LO - 1 : LO;
        return {
          r: DO[gO * MO * SO + QO * SO + 0],
          g: DO[gO * MO * SO + QO * SO + 1],
          b: DO[gO * MO * SO + QO * SO + 2]
        }
      }
    }

    function HO(OO, DO, MO, TO, SO, HO) {
      SO > 0 ? (SO = function(OO, DO) {
        return DO > 1023 ? OO * Math.pow(2, 1023) * Math.pow(2, DO - 1023) : DO < -1074 ? OO * Math.pow(2, -1074) * Math.pow(2, DO + 1074) : OO * Math.pow(2, DO)
      }(1, SO - 136), OO[HO + 0] = DO * SO, OO[HO + 1] = MO * SO, OO[HO + 2] = TO * SO) : (OO[HO + 0] = 0, OO[HO + 1] = 0, OO[HO + 2] = 0)
    }

    function IO(OO, DO) {
      let MO, TO = "";
      for (let SO = DO; SO < OO.length - DO && (MO = String.fromCharCode(OO[SO]), "\n" != MO); SO++) TO += MO;
      return TO
    }

    function uO(OO) {
      let DO = IO(OO, 0);
      if ("#" != DO[0] || "?" != DO[1]) throw "Bad HDR Format.";
      let MO = !1,
        TO = !1,
        SO = 0;
      do {
        SO += DO.length + 1, DO = IO(OO, SO), "FORMAT=32-bit_rle_rgbe" == DO ? TO = !0 : 0 == DO.length && (MO = !0)
      } while (!MO);
      if (!TO) throw "HDR Bad header format, unsupported FORMAT";
      SO += DO.length + 1, DO = IO(OO, SO);
      const HO = /^-Y (.*) \+X (.*)$/g.exec(DO);
      if (!HO || HO.length < 3) throw "HDR Bad header format, no size";
      const uO = parseInt(HO[2]),
        kO = parseInt(HO[1]);
      if (uO < 8 || uO > 32767) throw "HDR Bad header format, unsupported size";
      return SO += DO.length + 1, {
        height: kO,
        width: uO,
        dataPosition: SO
      }
    }

    function kO(OO, DO) {
      return function(OO, DO) {
        let MO = DO.height;
        const TO = DO.width;
        let SO, IO, uO, kO, QO, LO, gO, zO, EO = DO.dataPosition;
        const PO = new ArrayBuffer(4 * TO),
          xO = new Uint8Array(PO),
          XO = new ArrayBuffer(DO.width * DO.height * 4 * 3),
          pO = new Float32Array(XO);
        for (; MO > 0;) {
          if (SO = OO[EO++], IO = OO[EO++], uO = OO[EO++], kO = OO[EO++], 2 != SO || 2 != IO || 128 & uO || DO.width < 8 || DO.width > 32767) return aO(OO, DO);
          if ((uO << 8 | kO) != TO) throw "HDR Bad header format, wrong scan line width";
          for (LO = 0, zO = 0; zO < 4; zO++)
            for (gO = (zO + 1) * TO; LO < gO;)
              if (SO = OO[EO++], IO = OO[EO++], SO > 128) {
                if (QO = SO - 128, 0 == QO || QO > gO - LO) throw "HDR Bad Format, bad scanline data (run)";
                for (; QO-- > 0;) xO[LO++] = IO
              } else {
                if (QO = SO, 0 == QO || QO > gO - LO) throw "HDR Bad Format, bad scanline data (non-run)";
                if (xO[LO++] = IO, --QO > 0)
                  for (let DO = 0; DO < QO; DO++) xO[LO++] = OO[EO++]
              } for (zO = 0; zO < TO; zO++) SO = xO[zO], IO = xO[zO + TO], uO = xO[zO + 2 * TO], kO = xO[zO + 3 * TO], HO(pO, SO, IO, uO, kO, (DO.height - MO) * TO * 3 + 3 * zO);
          MO--
        }
        return pO
      }(OO, DO)
    }

    function aO(OO, DO) {
      let MO = DO.height;
      const TO = DO.width;
      let SO, IO, uO, kO, aO, QO = DO.dataPosition;
      const LO = new ArrayBuffer(DO.width * DO.height * 4 * 3),
        gO = new Float32Array(LO);
      for (; MO > 0;) {
        for (aO = 0; aO < DO.width; aO++) SO = OO[QO++], IO = OO[QO++], uO = OO[QO++], kO = OO[QO++], HO(gO, SO, IO, uO, kO, (DO.height - MO) * TO * 3 + 3 * aO);
        MO--
      }
      return gO
    }
    SO.FACE_LEFT = [new TO.p(-1, -1, -1), new TO.p(1, -1, -1), new TO.p(-1, 1, -1), new TO.p(1, 1, -1)], SO.FACE_RIGHT = [new TO.p(1, -1, 1), new TO.p(-1, -1, 1), new TO.p(1, 1, 1), new TO.p(-1, 1, 1)], SO.FACE_FRONT = [new TO.p(1, -1, -1), new TO.p(1, -1, 1), new TO.p(1, 1, -1), new TO.p(1, 1, 1)], SO.FACE_BACK = [new TO.p(-1, -1, 1), new TO.p(-1, -1, -1), new TO.p(-1, 1, 1), new TO.p(-1, 1, -1)], SO.FACE_DOWN = [new TO.p(1, 1, -1), new TO.p(1, 1, 1), new TO.p(-1, 1, -1), new TO.p(-1, 1, 1)], SO.FACE_UP = [new TO.p(-1, -1, -1), new TO.p(-1, -1, 1), new TO.p(1, -1, -1), new TO.p(1, -1, 1)];
    class QO {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(OO, DO, MO) {
        const TO = new Uint8Array(OO.buffer, OO.byteOffset, OO.byteLength),
          SO = uO(TO),
          HO = kO(TO, SO),
          IO = SO.width * SO.height,
          aO = new Float32Array(4 * IO);
        for (let uO = 0; uO < IO; uO += 1) aO[4 * uO] = HO[3 * uO], aO[4 * uO + 1] = HO[3 * uO + 1], aO[4 * uO + 2] = HO[3 * uO + 2], aO[4 * uO + 3] = 1;
        MO(SO.width, SO.height, DO.generateMipMaps, !1, (() => {
          const OO = DO.Dp();
          DO.type = 1, DO.format = 5, DO._gammaSpace = !1, OO._uploadDataToTextureDirectly(DO, aO)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);