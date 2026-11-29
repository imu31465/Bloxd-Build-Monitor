export const id = 244;
export const ids = [244];
export const modules = {
  37735: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => oX,
      h: () => AX
    });
    var fX = CX(4515);
    let aX = null,
      nX = null;

    function AX() {
      return nX ??= CX.e(242).then((() => CX(37612))).then((XX => {
        let {
          ITEM_SPRITES: RX,
          ITEM_SPRITES_WITHOUT_FILE: CX,
          ITEM_FILES_WITHOUT_SPRITE: nX
        } = XX;
        aX = function(XX, RX, CX) {
          const aX = new Set,
            nX = (0, fX.C)(RX);
          let AX = 0;
          for (const [fX, oX] of XX.entries()) fX === nX[AX] ? AX++ : aX.add(oX);
          if ("" !== CX)
            for (const oX of CX.split(fX.x)) aX.add(oX);
          return aX
        }(RX.split(fX.x), CX, nX)
      }), (XX => {
        throw nX = null, XX
      })), nX
    }

    function oX(XX) {
      var RX, CX;
      return null !== (RX = null === (CX = aX) || void 0 === CX ? void 0 : CX.has(XX)) && void 0 !== RX && RX
    }
  },
  37730: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => cX,
      g: () => iX,
      h: () => oX,
      l: () => LX
    });
    var fX = CX(2150);
    let aX = null,
      nX = 0;
    const AX = new Set;

    function oX() {
      return aX
    }

    function iX() {
      return nX
    }

    function LX(XX) {
      aX = XX, nX++, (0, fX.e)();
      for (const RX of AX) RX()
    }

    function cX(XX) {
      AX.add(XX)
    }
  },
  37732: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => AX,
      e: () => oX
    });
    var fX = CX(37735);
    let aX = null,
      nX = null;

    function AX() {
      return aX ??= CX.e(74).then((() => CX(43215))).catch((XX => {
        throw aX = null, XX
      })), aX
    }

    function oX() {
      return nX ??= Promise.all([AX(), (0, fX.h)()]).then((XX => {
        let [RX] = XX;
        return RX
      }), (XX => {
        throw nX = null, XX
      })), nX
    }
  },
  37655: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => SX
    });
    var fX = CX(5161),
      aX = CX(1348),
      nX = CX(663),
      AX = CX(2262),
      oX = CX(37663),
      iX = CX(37649);
    const LX = 10,
      cX = 3,
      dX = 3,
      hX = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      PX = 64,
      GX = 69,
      NX = {
        icon: AX.c,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "#f38ab6",
          iconShadowRGB: "black"
        },
        visible: !0
      };

    function eX(XX) {
      return "object" !== typeof XX || null === XX || Array.isArray(XX) ? void 0 : XX
    }
    const bX = new Set(fX.e);

    function QX(XX, RX) {
      return "string" === typeof XX ? (0, iX.r)(XX, RX) : RX
    }

    function TX(XX) {
      return QX(XX.width, cX)
    }

    function uX(XX, RX) {
      var CX;
      const fX = null !== (CX = XX.applyTo) && void 0 !== CX ? CX : "both";
      return "both" === fX || fX === RX
    }

    function jX(XX) {
      const RX = TX(XX);
      return "glow" === XX.style ? RX * dX : Math.ceil(RX / 2) + 1
    }

    function SX(XX, RX, CX) {
      var fX, AX;
      const cX = null !== (fX = eX(XX.info)) && void 0 !== fX ? fX : {},
        SX = "string" === typeof XX.name ? XX.name : "",
        zX = cX.subtitle;
      if (Array.isArray(cX.content) && 0 === cX.content.length && !(Array.isArray(zX) && zX.length > 0)) return null;
      const WX = "number" === typeof XX.hideNameSeed ? XX.hideNameSeed : null,
        ZX = "" === SX || !0 === XX.mesh ? SX : (0, aX.d)(SX, !CX.canSeeRealPlayerNames, WX);
      if (!ZX && !cX.content) return null;
      const JX = "string" === typeof XX.colour ? XX.colour : "default",
        pX = Object.hasOwn(nX.x, JX) ? nX.x[JX] : void 0,
        BX = cX.content ? (0, iX.j)(cX.content, iX.e.DEFAULT_FONT_SIZE, CX, pX) : [{
          kind: "text",
          text: ZX,
          size: iX.e.DEFAULT_FONT_SIZE,
          colour: pX
        }],
        VX = [],
        MX = "boolean" === typeof XX.player ? XX.player : Array.isArray(XX.ranks),
        UX = MX ? (0, oX.g)(cX.backgroundColor) : null;
      UX && VX.push({
        kind: "rank",
        rank: UX
      });
      for (const aX of Array.isArray(XX.ranks) ? XX.ranks : []) {
        const XX = (0, iX.t)(aX);
        null !== XX && void 0 !== XX && XX.nameTag && XX.visible && VX.push({
          kind: "rank",
          rank: XX
        })
      }
      VX.push(...BX), MX && "" !== SX && CX.isFriend(SX) && VX.push({
        kind: "rank",
        rank: NX
      }), "number" === typeof XX.FA && VX.push({
        kind: "text",
        text: ` ${XX.FA}m`,
        size: iX.e.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const FX = zX ? (0, iX.j)(zX, iX.e.DEFAULT_SUBTITLE_FONT_SIZE, CX) : null,
        xX = "string" === typeof cX.backgroundColor ? cX.backgroundColor : "#22283b",
        yX = "string" === typeof cX.subtitleBackgroundColor ? cX.subtitleBackgroundColor : "#1a1e2d",
        kX = eX(cX.healthbar),
        mX = eX(cX.border),
        vX = Array.isArray(XX.effects) ? XX.effects.filter((XX => "string" === typeof XX && bX.has(XX))) : [],
        KX = "number" === typeof XX.health ? Math.max(0, Math.min(1, XX.health)) : null,
        qX = (0, iX.h)(VX, RX, CX),
        lX = (0, iX.h)(null !== FX && void 0 !== FX ? FX : [], RX, CX),
        YX = {
          width: iX.e.EFFECT_ICON_SIZE * vX.length,
          height: vX.length > 0 ? iX.e.EFFECT_ICON_SIZE : 0
        },
        DX = mX && uX(mX, "nametag") ? jX(mX) : 0,
        IX = QX(null === kX || void 0 === kX ? void 0 : kX.height, LX),
        wX = mX && uX(mX, "healthbar") ? jX(mX) : 0,
        HX = "never" === (null !== (AX = null === kX || void 0 === kX ? void 0 : kX.display) && void 0 !== AX ? AX : "onDamage") ? 0 : IX + wX,
        sX = Math.max(YX.height, DX),
        OX = Math.max(iX.e.VERTICAL_PADDING, HX, DX);
      let gX = Math.max(qX.width, lX.width, YX.width);
      if (mX) {
        const XX = jX(mX) + iX.e.HORIZONTAL_PADDING / 2;
        gX = Math.max(gX, Math.max(qX.width, lX.width) + iX.e.HORIZONTAL_PADDING + 2 * XX)
      }
      const EX = qX.height + lX.height + sX + OX,
        tX = qX.width + iX.e.HORIZONTAL_PADDING,
        rX = lX.width + iX.e.HORIZONTAL_PADDING,
        XR = Math.max(tX, rX),
        RR = (gX - XR) / 2,
        CR = Math.max(YX.height, DX);
      return {
        width: gX,
        height: EX,
        draw: XX => {
          const RX = [];
          if (XX.fillStyle = xX, XX.fillRect(RR, CR, XR, qX.height), (0, iX.q)(VX, (gX - tX) / 2 + iX.e.HORIZONTAL_PADDING / 2, CR, qX.height, XX, CX, RX), FX) {
            const fX = CR + qX.height;
            XX.fillStyle = yX, XX.fillRect(RR, fX, XR, lX.height), (0, iX.q)(FX, (gX - rX) / 2 + iX.e.HORIZONTAL_PADDING / 2, fX, lX.height, XX, CX, RX)
          }
          let fX = null;
          if (null !== KX) {
            const RX = EX - IX - wX;
            null !== kX && void 0 !== kX && kX.backgroundColour && (XX.fillStyle = kX.backgroundColour, XX.fillRect(RR, RX, XR, IX)), XX.fillStyle = function(XX, RX) {
              const CX = null === XX || void 0 === XX ? void 0 : XX.foregroundColour;
              if ("string" === typeof CX) return CX;
              const fX = [...Array.isArray(CX) && CX.length > 0 ? CX : hX].sort(((XX, RX) => XX.healthFraction - RX.healthFraction)),
                aX = fX.find((XX => RX <= XX.healthFraction));
              return (null !== aX && void 0 !== aX ? aX : fX[fX.length - 1]).colour
            }(kX, KX), XX.fillRect(RR, RX, Math.round(XR * KX), IX), fX = {
              x: RR,
              y: RX,
              width: XR,
              height: IX
            }
          }
          if (mX) {
            const RX = [];
            uX(mX, "nametag") && RX.push({
              x: RR,
              y: CR,
              width: XR,
              height: qX.height + (FX ? lX.height : 0)
            }), fX && uX(mX, "healthbar") && RX.push(fX), RX.length > 0 && function(XX, RX, CX) {
              const fX = TX(RX),
                aX = fX / 2,
                nX = XX => XX.width > 0 && XX.height > 0,
                AX = CX.map((XX => ({
                  x: XX.x + aX,
                  y: XX.y + aX,
                  width: XX.width - fX,
                  height: XX.height - fX
                }))).filter(nX);
              if (0 === AX.length) return;
              const oX = RX => {
                const CX = RX.filter(nX);
                if (0 !== CX.length) {
                  XX.beginPath();
                  for (const RX of CX) XX.rect(RX.x, RX.y, RX.width, RX.height);
                  XX.stroke()
                }
              };
              if (XX.save(), XX.strokeStyle = RX.colour, XX.lineWidth = fX, XX.lineJoin = "round", "glow" === RX.style) XX.shadowColor = RX.colour, XX.shadowBlur = fX * dX, oX(AX), oX(AX);
              else if ("double" === RX.style) {
                oX(AX);
                const XX = fX + 2;
                oX(AX.map((RX => ({
                  x: RX.x + XX,
                  y: RX.y + XX,
                  width: RX.width - 2 * XX,
                  height: RX.height - 2 * XX
                }))))
              } else oX(AX);
              XX.restore()
            }(XX, mX, RX)
          }(0, iX.l)(RX, XX);
          for (let aX = 0; aX < vX.length; aX++) {
            const RX = CX.effectImage(vX[aX]);
            RX && (XX.imageSmoothingEnabled = !1, XX.drawImage(RX, 5 + GX * aX, 5, PX, PX))
          }
        }
      }
    }
  },
  37649: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      h: () => QX,
      j: () => PX,
      l: () => jX,
      n: () => uX,
      q: () => TX,
      r: () => LX,
      t: () => dX
    });
    var fX = CX(663),
      aX = CX(381);
    const nX = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      AX = 41;

    function oX(XX) {
      return `bolder ${XX}px 'Jetbrains Mono'`
    }

    function iX(XX) {
      return "object" === typeof XX && null !== XX
    }

    function LX(XX, RX) {
      const CX = "number" === typeof XX ? XX : "string" === typeof XX ? Number(XX.replace("px", "")) : NaN;
      return Number.isFinite(CX) && CX > 0 ? CX : RX
    }

    function cX(XX) {
      return iX(XX) ? XX : void 0
    }

    function dX(XX) {
      const RX = "number" === typeof XX ? fX.A[XX] : XX;
      return "string" === typeof RX && Object.hasOwn(fX.l, RX) ? fX.l[RX] : void 0
    }

    function hX(XX, RX) {
      return "string" === typeof XX ? XX : iX(XX) ? "string" === typeof XX.translationKey ? RX.translate(XX.translationKey, XX.params).map((XX => "string" === typeof XX ? XX : XX.icon)).join("") : "string" === typeof XX.entityName ? RX.shownPlayerName(XX.entityName) : "" : void 0 === XX || null === XX ? "" : String(XX)
    }

    function PX(XX, RX, CX, fX) {
      if (!Array.isArray(XX)) return [];
      const AX = [];
      for (const GX of XX) {
        var oX, dX;
        if (iX(GX) && "chatTag" in GX) {
          AX.push({
            kind: "rank",
            rank: GX
          });
          continue
        }
        if (iX(GX) && "icon" in GX && !("mainRGB" in GX)) {
          var PX;
          AX.push({
            kind: "icon",
            icon: String(GX.icon),
            size: LX(null === (PX = cX(GX.style)) || void 0 === PX ? void 0 : PX.fontSize, nX.DEFAULT_FONT_SIZE)
          });
          continue
        }
        if (iX(GX) && (0, aX.Fb)(GX)) {
          AX.push({
            kind: "text",
            text: "",
            size: RX,
            colour: fX
          });
          continue
        }
        let XX, NX;
        iX(GX) && (0, aX.Bb)(GX) ? (XX = CX.keyBindingText(String(GX.action)), NX = cX(GX.style)) : iX(GX) && "str" in GX ? (XX = GX.str, NX = cX(GX.style)) : XX = GX;
        const eX = LX(null === (oX = NX) || void 0 === oX ? void 0 : oX.fontSize, RX),
          bX = null !== (dX = (0, aX.hc)(NX)) && void 0 !== dX ? dX : fX;
        if (iX(XX) && "string" === typeof XX.translationKey) {
          const RX = CX.translate(XX.translationKey, XX.params);
          if (RX.some((XX => "string" !== typeof XX))) {
            for (const XX of RX) AX.push("string" === typeof XX ? {
              kind: "text",
              text: XX,
              size: eX,
              colour: bX
            } : {
              kind: "icon",
              icon: XX.icon,
              size: eX
            });
            continue
          }
        }
        AX.push({
          kind: "text",
          text: hX(XX, CX),
          size: eX,
          colour: bX
        })
      }
      return AX
    }

    function GX(XX) {
      return void 0 !== XX && "rank" !== XX.kind
    }

    function NX(XX, RX) {
      const CX = GX(XX),
        fX = GX(RX);
      return void 0 === XX && !fX || !CX && void 0 === RX ? 0 : CX !== fX ? .5 * nX.HORIZONTAL_PADDING : 0
    }

    function eX(XX) {
      return "rank" === XX.kind ? nX.DEFAULT_FONT_SIZE : XX.size
    }

    function bX(XX, RX, CX) {
      return "icon" === XX.kind ? XX.size : "rank" === XX.kind ? function(XX, RX) {
        const CX = RX.rankIcon(XX.rank.icon);
        return CX ? AX * (CX.width / CX.height) : AX
      }(XX, CX) + nX.HORIZONTAL_PADDING : (CX.glyphsShown(XX.text), RX.font = oX(XX.size), RX.measureText(XX.text).width)
    }

    function QX(XX, RX, CX) {
      if (0 === XX.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let fX = 0;
      for (const nX of XX) fX = Math.max(fX, eX(nX));
      const aX = [];
      let AX = NX(void 0, XX[0]);
      for (let nX = 0; nX < XX.length; nX++) {
        const fX = AX;
        AX += bX(XX[nX], RX, CX), AX += NX(XX[nX], XX[nX + 1]), aX.push({
          x: fX,
          width: AX - fX
        })
      }
      return {
        width: AX,
        height: fX + nX.VERTICAL_PADDING,
        sizes: aX
      }
    }

    function TX(XX, RX, CX, fX, aX, nX, AX) {
      RX += NX(void 0, XX[0]);
      for (let oX = 0; oX < XX.length; oX++) {
        const iX = uX(XX[oX], RX, CX, fX, aX, nX, AX);
        RX += 0 === iX ? 0 : iX + NX(XX[oX], XX[oX + 1])
      }
    }

    function uX(XX, RX, CX, fX, aX, iX, LX, cX) {
      var dX;
      if ("icon" === XX.kind) {
        const fX = iX.iconImage(XX.icon);
        return fX && LX.push({
          image: fX,
          x: RX,
          y: CX + nX.VERTICAL_PADDING / 2,
          size: XX.size
        }), XX.size
      }
      if ("rank" === XX.kind) {
        const oX = null !== cX && void 0 !== cX ? cX : bX(XX, aX, iX);
        return function(XX, RX, CX, fX, aX, oX, iX) {
          var LX, cX;
          const {
            rank: dX
          } = XX;
          oX.fillStyle = dX.mainRGB, oX.fillRect(RX, CX, fX, aX);
          const hX = iX.rankIcon(dX.icon);
          if (!hX) return;
          const PX = AX / hX.height,
            GX = RX + (fX - hX.width * PX) / 2,
            NX = CX + (aX - AX) / 2,
            eX = new Path2D(hX.path),
            bX = nX.TEXT_SHADOW_WIDTH,
            QX = (null === (LX = dX.nameTag) || void 0 === LX ? void 0 : LX.iconShadowRGB) || "black";
          for (const nX of [-1, 1])
            for (const XX of [-1, 1]) SX(oX, eX, GX + bX * nX, NX + bX * XX, PX, QX);
          SX(oX, eX, GX, NX, PX, (null === (cX = dX.nameTag) || void 0 === cX ? void 0 : cX.iconRGB) || "white")
        }(XX, RX, CX, oX, fX, aX, iX), oX
      }
      if (0 === XX.text.length) return 0;
      const hX = oX(XX.size);
      aX.font = hX;
      const PX = null !== cX && void 0 !== cX ? cX : aX.measureText(XX.text).width;
      return function(XX, RX, CX, fX, aX, AX) {
        const oX = nX.TEXT_SHADOW_WIDTH;
        AX.font = fX, AX.fillStyle = "black";
        for (const nX of [-1, 1])
          for (const fX of [-1, 1]) AX.fillText(XX, RX + oX * nX, CX + oX * fX);
        AX.fillStyle = aX, AX.fillText(XX, RX, CX)
      }(XX.text, RX, CX + fX - nX.VERTICAL_PADDING + 5, hX, null !== (dX = XX.colour) && void 0 !== dX ? dX : "white", aX), PX
    }

    function jX(XX, RX) {
      for (const {
          image: CX,
          x: fX,
          y: aX,
          size: nX
        }
        of XX) RX.imageSmoothingEnabled = !1, RX.drawImage(CX, fX, aX, nX, nX)
    }

    function SX(XX, RX, CX, fX, aX, nX) {
      XX.save(), XX.translate(CX, fX), XX.scale(aX, aX), XX.fillStyle = nX, XX.fill(RX), XX.restore()
    }
  },
  37726: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => OX,
      f: () => RR,
      i: () => DX,
      m: () => wX,
      o: () => HX,
      r: () => sX,
      u: () => aR,
      x: () => IX,
      y: () => lX
    });
    var fX = CX(5161),
      aX = CX(5188),
      nX = CX(35503),
      AX = CX(4511),
      oX = CX(4504),
      iX = CX(1496),
      LX = CX(37634),
      cX = CX(104),
      dX = CX(1344),
      hX = CX(37663),
      PX = CX(37730),
      GX = CX(37732),
      NX = CX(9338),
      eX = CX(8752),
      bX = CX(8931),
      QX = CX(9050),
      TX = CX(9204),
      uX = CX(9216);
    const jX = {
      youtube: NX.g,
      "person-military-pointing": eX.d,
      sparkle: bX.e,
      user: QX.h,
      wrench: TX.d,
      zap: uX.c,
      ...hX.b
    };

    function SX(XX) {
      const [RX, CX, , , fX] = XX.icon;
      return {
        width: RX,
        height: CX,
        path: "string" === typeof fX ? fX : fX.join(" ")
      }
    }
    const zX = new Map(Object.entries(jX).map((XX => {
      let [RX, CX] = XX;
      return [RX, SX(CX)]
    })));
    let WX = !1;
    const ZX = new Set;
    var JX = CX(37743);
    const pX = "Jetbrains Mono",
      BX = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      VX = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function MX(XX) {
      return XX.split(",").map((XX => {
        const [RX, CX = RX] = XX.slice(2).split("-");
        return [parseInt(RX, 16), parseInt(CX, 16)]
      }))
    }
    const UX = {
        latin: MX(BX),
        rest: MX(VX)
      },
      FX = new RegExp(`[${UX.rest.map((XX=>{let[RX,CX]=XX;return`\\u{${RX.toString(16)}}-\\u{${CX.toString(16)}}`})).join("")}]`, "u");

    function xX(XX) {
      return RX => {
        console.warn(`[bloxd-wasm-client] the text font's ${XX} file did not load`, RX)
      }
    }
    const yX = 397,
      kX = 1,
      mX = {
        translate: XX => [XX],
        keyBindingText: XX => XX,
        isFriend: () => !1,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let vX = null,
      KX = 0,
      qX = "none";

    function lX() {
      return KX
    }
    const YX = new Set;

    function DX(XX) {
      return YX.add(XX), () => {
        YX.delete(XX)
      }
    }

    function IX() {
      KX++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? qX = "all" : "none" === qX && (qX = "notBoards");
      for (const XX of YX) XX()
    }(0, hX.h)((() => {
      IX(!1)
    })), (0, iX.q)((() => {
      (function() {
        const XX = WX;
        return WX = !1, XX
      })() && IX(!1)
    }));
    const wX = new class {
      constructor(XX) {
        this.loaded = XX, this.latin = null, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(pX, `url(${(0,JX.g)()}) format("woff2")`, {
            unicodeRange: BX
          }).load().then((XX => {
            document.fonts.add(XX), this.loaded()
          }), xX("Latin"));
          const XX = new FontFace(pX, `url(${(0,JX.h)()}) format("woff2")`, {
            unicodeRange: VX,
            display: "swap"
          });
          document.fonts.add(XX), XX.loaded.then((() => {
            this.loaded()
          }), xX("rest")), this.rest = XX, this.restWanted && XX.load()
        }
        return this.latin
      }
      loadRest() {
        var XX;
        this.restWanted || (this.restWanted = !0, null === (XX = this.rest) || void 0 === XX || XX.load())
      }
      async untilLoadedFor(XX) {
        await this.load(), this.loadFor(XX), await document.fonts.load(`16px '${pX}'`, XX).catch((RX => {
          console.warn("[bloxd-wasm-client] the text font did not load for", XX, RX)
        }))
      }
      loadFor(XX) {
        !this.restWanted && FX.test(XX) && this.loadRest()
      }
    }(IX);

    function HX(XX) {
      Object.assign(mX, XX), mX.loadsFontRest && wX.loadRest(), IX(!1)
    }

    function sX(XX) {
      XX !== vX && (vX = XX, IX())
    }

    function OX(XX) {
      if ("none" === qX || null === XX) return;
      XX(yX, "all" === qX ? 0 : kX, new Uint8Array(0)) && (qX = "none")
    }
    const gX = new Map,
      EX = new Map;

    function tX(XX, RX, CX) {
      var fX;
      const aX = CX ? `${XX}#${CX.join(",")}` : XX,
        nX = gX.get(aX);
      if (nX) return nX.image;
      const AX = {
        image: null !== (fX = EX.get(aX)) && void 0 !== fX ? fX : null
      };
      return gX.set(aX, AX), RX().then((async XX => {
        if (null === XX) return null;
        const RX = new Image;
        RX.crossOrigin = "anonymous", RX.src = XX, await RX.decode();
        const fX = await createImageBitmap(RX);
        if (!CX) return fX;
        try {
          return function(XX, RX) {
            let [CX, fX, aX] = RX;
            const nX = (0, LX.f)(XX.width, XX.height),
              {
                canvas: AX
              } = nX;
            return nX.drawImage(XX, 0, 0), nX.globalCompositeOperation = "multiply", nX.fillStyle = `rgb(${CX}, ${fX}, ${aX})`, nX.fillRect(0, 0, AX.width, AX.height), nX.globalCompositeOperation = "destination-in", nX.drawImage(XX, 0, 0), AX
          }(fX, CX)
        } finally {
          fX.close()
        }
      })).then((XX => {
        gX.get(aX) === AX && EX.delete(aX), XX !== AX.image && (AX.image = XX, IX(!1))
      }), (RX => {
        console.warn(`[bloxd-wasm-client] text icon ${XX} did not load`, RX), gX.get(aX) === AX && (gX.delete(aX), EX.delete(aX), null !== AX.image && IX(!1))
      })), AX.image
    }(0, PX.e)((() => {
      EX.clear();
      for (const [XX, {
          image: RX
        }] of gX) null !== RX && EX.set(XX, RX);
      gX.clear(), IX(!1)
    }));
    const rX = new Set(fX.e),
      XR = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function RR() {
      (0, GX.e)().catch((() => {}))
    }

    function CR(XX) {
      return rX.has(XX) ? tX(`icon:${XX}`, (async () => {
        var RX, CX;
        return null !== (RX = null === (CX = (0, PX.h)()) || void 0 === CX ? void 0 : CX.textureUrl(XX)) && void 0 !== RX ? RX : (await (0, GX.b)()).ingameIconUrl(XX)
      })) : null
    }
    let fR = "unasked";
    const aR = {
      get canSeeRealPlayerNames() {
        return cX.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return cX.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return vX
      },
      shownPlayerName: XX => (0, dX.e)(XX, mX.hiddenNames),
      translate: (XX, RX) => {
        const CX = "object" === typeof RX && null !== RX ? RX : void 0;
        return mX.translate(XX, (0, dX.h)(CX, mX.hiddenNames))
      },
      keyBindingText: XX => mX.keyBindingText(XX),
      isFriend: XX => mX.isFriend(XX, mX.hiddenNames),
      iconImage: function(XX) {
        if (rX.has(XX)) return CR(XX);
        if ("unasked" === fR && (fR = "loading", (0, oX.h)().then((() => {
            fR = "in", IX(!1)
          }), (XX => {
            fR = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", XX)
          }))), "in" !== fR) return null;
        const RX = (0, AX.e)(XX),
          CX = void 0 === RX ? void 0 : (0, nX.itemTypeNameOf)(RX);
        if ("Gun" === CX) return null;
        const fX = (0, oX.d)(XX),
          iX = void 0 !== CX && XR.has(CX);
        if (iX && void 0 === fX) return null;
        const LX = void 0 !== RX && "GrayscaleArmour" === (0, nX.itemTypeOf)(RX) || Object.hasOwn(aX.d, XX),
          cX = null !== fX && void 0 !== fX ? fX : XX;
        return tX(iX ? `block:${cX}` : `item:${cX}`, (async () => {
          var XX, RX;
          const CX = (0, PX.h)(),
            fX = await (0, GX.e)();
          return null !== (XX = null !== (RX = null === CX || void 0 === CX ? void 0 : CX.textureUrl(cX)) && void 0 !== RX ? RX : fX.itemSpriteUrl(cX)) && void 0 !== XX ? XX : iX ? null : fX.notFoundUrl()
        }), LX ? (0, aX.f)(XX) : void 0)
      },
      effectImage: CR,
      rankIcon: function(XX) {
        const RX = zX.get(XX);
        if (RX) return RX;
        const CX = (0, iX.f)(XX, (0, iX.k)(XX));
        if (!CX) return (0, iX.g)("brands") && (0, iX.g)("solid") ? ZX.has(XX) || (ZX.add(XX), console.warn(`[bloxd-wasm-client] unknown rank icon "${XX}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : WX = !0, null;
        const fX = SX(CX);
        return zX.set(XX, fX), fX
      },
      glyphsShown: XX => {
        wX.loadFor(XX)
      }
    }
  },
  37628: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => eX,
      f: () => qX,
      j: () => VX,
      k: () => FX
    });
    var fX = CX(37719),
      aX = CX(37634),
      nX = CX(37642),
      AX = CX(37649);

    function oX(XX, RX, CX) {
      const fX = "object" === typeof XX && null !== XX ? XX : {},
        aX = function(XX, RX, CX) {
          if (!Array.isArray(XX) || 0 === XX.length) return [];
          const fX = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const oX of (0, AX.j)(XX, AX.e.DEFAULT_FONT_SIZE, CX)) {
            if ("text" !== oX.kind) {
              fX[fX.length - 1].items.push({
                content: oX,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === oX.text.length) continue;
            const XX = fX[fX.length - 1].items.reduce(((XX, RX) => XX + ("text" === RX.content.kind ? (0, nX.e)(RX.content.text) : RX.chars)), 0);
            (0, nX.h)(oX.text, XX).forEach(((XX, RX) => {
              RX > 0 && fX.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), XX.length > 0 && fX[fX.length - 1].items.push({
                content: {
                  ...oX,
                  text: XX
                },
                chars: XX.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let aX = AX.e.VERTICAL_PADDING / 2;
          for (const nX of fX) {
            if (0 === nX.items.length) continue;
            const {
              width: XX,
              height: fX,
              sizes: oX
            } = (0, AX.h)(nX.items.map((XX => XX.content)), RX, CX);
            nX.items.forEach(((XX, RX) => {
              XX.size = oX[RX]
            })), nX.width = XX, nX.height = fX, nX.y = aX, aX += fX + AX.e.LINE_SPACING
          }
          return fX
        }(fX.content, RX, CX);
      let oX = 0,
        iX = AX.e.VERTICAL_PADDING,
        LX = 0;
      for (const nX of aX) {
        oX = Math.max(oX, nX.width + 2 * AX.e.HORIZONTAL_PADDING), iX += nX.height + AX.e.LINE_SPACING;
        for (const XX of nX.items) LX += XX.chars
      }
      const cX = "string" === typeof fX.backgroundColor ? fX.backgroundColor : "#22283b";
      return {
        width: oX,
        height: iX,
        chars: LX,
        draw: (XX, RX) => {
          const fX = [];
          if (XX.fillStyle = cX, XX.fillRect(0, 0, oX, iX), null === RX)
            for (const nX of aX) nX.items.length > 0 && (0, AX.q)(nX.items.map((XX => XX.content)), 0, nX.y, nX.height, XX, CX, fX);
          else {
            let nX = 0;
            for (const oX of aX)
              for (const aX of oX.items) {
                if (nX >= RX) break;
                const iX = "text" === aX.content.kind ? {
                  ...aX.content,
                  text: aX.content.text.substring(0, RX - nX)
                } : aX.content;
                (0, AX.n)(iX, aX.size.x, oX.y, oX.height, XX, CX, fX, aX.size.width), nX += aX.chars
              }
          }(0, AX.l)(fX, XX)
        }
      }
    }
    var iX = CX(37655),
      LX = CX(37717);
    const cX = 256,
      dX = 1024,
      hX = {
        width: 1,
        height: 7 / 8
      };
    var PX = CX(37721);
    const GX = {
      leaderboard: ""
    };
    var NX = CX(37726);
    const eX = {
        Nametag: 1,
        MultilineText: 2,
        Board: 3,
        Leaderboard: 4
      },
      bX = 2048,
      QX = 256,
      TX = 10,
      uX = 4,
      jX = 65536,
      SX = new TextDecoder;
    let zX = NX.u,
      WX = -1;
    const ZX = new Map,
      JX = new Map;
    let pX = 0;
    const BX = new TextEncoder;

    function VX(XX, RX) {
      const CX = BX.encode(JSON.stringify(RX)),
        fX = new Uint8Array(CX.length + 1);
      return fX[0] = XX, fX.set(CX, 1), fX
    }
    const MX = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        FA: null,
        hideNameSeed: null
      },
      UX = [VX(eX.Nametag, MX), VX(eX.Nametag, {
        ...MX,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), VX(eX.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...fX.b.map(((XX, RX) => VX(eX.Board, {
        shared: {
          text: "Ag",
          textSize: RX
        },
        w: 0,
        h: 0
      })))];

    function FX(XX) {
      NX.m.load().then((() => {
        if (XX()) return;
        const RX = (0, aX.f)(1, 1, {
          willReadFrequently: !0
        });
        var CX;
        RX && (CX = RX.canvas, UX.map((XX => qX(XX, CX))))
      }))
    }
    let xX = NX.y;

    function yX() {
      ZX.clear(), JX.clear()
    }

    function kX(XX, RX) {
      const CX = XX.get(RX);
      return void 0 !== CX && (XX.delete(RX), XX.set(RX, CX)), CX
    }

    function mX(XX, RX, CX) {
      XX.set(RX, CX), XX.size > QX && XX.delete(XX.keys().next().value)
    }

    function vX(XX, RX, CX) {
      if (XX === eX.Nametag) {
        let XX = kX(ZX, RX);
        return void 0 === XX && (XX = (0, iX.c)(JSON.parse(RX), CX, zX), mX(ZX, RX, XX)), XX
      }
      if (XX === eX.MultilineText) {
        var aX;
        const XX = JSON.parse(RX),
          fX = JSON.stringify(null !== (aX = XX.box) && void 0 !== aX ? aX : null),
          nX = "number" === typeof XX.shown ? XX.shown : null;
        let AX = kX(JX, fX);
        void 0 === AX && (AX = oX(XX.box, CX, zX), mX(JX, fX, AX));
        const iX = null === nX ? null : Math.min(Math.max(0, Math.floor(nX)), AX.chars),
          LX = AX;
        return {
          width: LX.width,
          height: LX.height,
          draw: XX => {
            LX.draw(XX, iX)
          }
        }
      }
      if (XX === eX.Board) return function(XX, RX) {
        var CX;
        if (!RX.canSeePlayerWrittenText) return null;
        const {
          shared: aX,
          w: nX = 0,
          h: AX = 0
        } = XX, oX = !nX;
        let iX;
        if (oX) {
          var PX, GX;
          iX = null !== (PX = null === aX || void 0 === aX || null === (GX = aX.text) || void 0 === GX ? void 0 : GX.toString()) && void 0 !== PX ? PX : ""
        } else {
          if ("string" !== typeof(null === aX || void 0 === aX ? void 0 : aX.text)) return null;
          iX = aX.text
        }
        if ("" === iX.trim()) return null;
        const NX = null !== (CX = null === aX || void 0 === aX ? void 0 : aX.textSize) && void 0 !== CX ? CX : 0,
          eX = fX.b[NX].ingameFontSize;
        let bX = hX,
          QX = cX;
        oX || (iX = (0, fX.o)(iX, NX, nX, AX), bX = (0, fX.v)(nX, AX), QX = Math.min(cX, dX / Math.max(bX.width, bX.height)));
        const TX = Math.round(QX * bX.width),
          uX = Math.round(QX * bX.height),
          jX = QX / cX;
        return {
          width: TX,
          height: uX,
          draw: XX => {
            LX.d.fontSize = eX * jX, LX.d.fontWeight = "bold", LX.d.font = "'Jetbrains Mono', monospace", LX.d.drawText(XX, iX, 0, (-10 - 7 * NX) * jX, TX, uX)
          }
        }
      }(JSON.parse(RX), zX);
      if (XX === eX.Leaderboard) return function(XX, RX, CX) {
        var fX;
        const aX = (0, PX.i)(XX.opts, GX),
          nX = (0, PX.f)(aX, CX),
          AX = {
            top: (0, PX.g)(aX, (0, PX.k)(XX.top)),
            around: null !== (fX = XX.around) && void 0 !== fX ? fX : null,
            showPlayerText: RX.canSeePlayerWrittenText,
            localPlayerDbId: RX.localPlayerDbId
          };
        return {
          width: nX.pixelWidth,
          height: nX.pixelHeight,
          draw: XX => {
            const {
              a: RX,
              d: CX
            } = XX.getTransform();
            (0, PX.d)(XX, Math.round(nX.pixelWidth * RX), Math.round(nX.pixelHeight * CX), nX, aX, AX)
          }
        }
      }(JSON.parse(RX), zX, bX);
      throw new Error(`unknown text plane kind ${XX}`)
    }
    const KX = 2 ** Math.floor(Math.log2(bX));

    function qX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (XX.length < 2) return [0, 0];
        const nX = (0, aX.b)(RX);
        if (!nX) return [0, 0];
        const AX = xX();
        AX !== WX && (WX = AX, yX());
        const [oX] = XX, iX = SX.decode(XX.subarray(1));
        let LX;
        oX !== eX.Board && oX !== eX.Leaderboard || !zX.canSeePlayerWrittenText || zX.glyphsShown(iX), nX.save();
        try {
          LX = vX(oX, iX, nX)
        } finally {
          nX.restore()
        }
        if (null === LX || !(LX.width > 0 && LX.height > 0)) return [0, 0];
        const cX = Math.min(1, bX / LX.width, bX / LX.height),
          dX = XX => fX ? function(XX) {
            const RX = 2 ** Math.ceil(Math.log2(XX));
            return Math.min(KX, RX - XX > XX - RX / 2 ? RX / 2 : RX)
          }(XX) : Math.min(bX, Math.ceil(XX * cX)),
          [hX, PX] = [dX(LX.width), dX(LX.height)];
        ! function(XX, RX, CX, fX, aX) {
          const nX = Math.max(XX.width, CX),
            AX = Math.max(XX.height, fX),
            oX = aX || nX * AX > Math.max(uX * CX * fX, jX),
            [iX, LX] = oX ? [CX, fX] : [nX, AX];
          iX === XX.width && LX === XX.height ? RX.clearRect(0, 0, iX, LX) : (XX.width = iX, XX.height = LX)
        }(RX, nX, hX, PX, CX), nX.save();
        try {
          const [XX, RX] = fX ? [hX / LX.width, PX / LX.height] : [cX, cX];
          1 === XX && 1 === RX || nX.scale(XX, RX), LX.draw(nX)
        } finally {
          nX.restore()
        }
        return [hX, PX]
      } catch (nX) {
        ! function(XX, RX) {
          pX < TX && (pX++, console.warn(`[bloxd-wasm-client] ${XX}`, RX))
        }("could not raster a text plane", nX);
        try {
          RX.width = 1
        } catch {}
        return [0, 0]
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);