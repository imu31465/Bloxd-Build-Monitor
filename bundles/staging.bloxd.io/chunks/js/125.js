export const id = 125;
export const ids = [125, 297];
export const modules = {
  40976: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY,
      e: () => qY
    });
    var lY = bY(5922);
    let HY = null,
      vY = null;

    function qY() {
      return vY ??= bY.e(293).then((() => bY(40826))).then((YY => {
        let {
          ITEM_SPRITES: QY,
          ITEM_SPRITES_WITHOUT_FILE: bY,
          ITEM_FILES_WITHOUT_SPRITE: vY
        } = YY;
        HY = function(YY, QY, bY) {
          const HY = new Set,
            vY = (0, lY.v)(QY);
          let qY = 0;
          for (const [lY, BY] of YY.entries()) lY === vY[qY] ? qY++ : HY.add(BY);
          if ("" !== bY)
            for (const BY of bY.split(lY.r)) HY.add(BY);
          return HY
        }(QY.split(lY.r), bY, vY)
      }), (YY => {
        throw vY = null, YY
      })), vY
    }

    function BY(YY) {
      var QY, bY;
      return null !== (QY = null === (bY = HY) || void 0 === bY ? void 0 : bY.has(YY)) && void 0 !== QY && QY
    }
  },
  40901: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => LY,
      f: () => cY,
      j: () => hY,
      m: () => wY
    });
    var lY = bY(40905),
      HY = bY(9798),
      vY = bY(9886),
      qY = bY(40909),
      BY = bY(40913),
      VY = bY(40919),
      yY = bY(10204),
      pY = bY(10319),
      ZY = bY(40923),
      fY = bY(10540),
      CY = bY(9655),
      oY = bY(10803),
      FY = bY(40928),
      xY = bY(40930),
      KY = bY(10838),
      eY = bY(40935),
      DY = bY(40937),
      GY = bY(446);
    const AY = {
        redTeam: vY.d,
        blueTeam: xY.e,
        greenTeam: DY.g,
        yellowTeam: KY.h,
        cyanTeam: VY.c,
        whiteTeam: CY.faPlus,
        pinkTeam: pY.g,
        grayTeam: ZY.g,
        blackTeam: FY.g,
        orangeTeam: eY.i,
        lilacTeam: qY.f,
        purpleTeam: fY.f,
        magentaTeam: BY.f,
        brownTeam: lY.e,
        limeTeam: HY.faBolt,
        lightGrayTeam: yY.e,
        lightBlueTeam: oY.c
      },
      LY = Object.fromEntries(Object.values(AY).map((YY => [mY(YY), YY])));

    function mY(YY) {
      return `team-${YY.iconName}`
    }
    const PY = new Map;
    for (const [dY, gY] of Object.entries(AY)) {
      const YY = mY(gY),
        QY = GY.C[dY];
      QY && PY.set(QY.toLowerCase(), {
        icon: YY,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let rY = !1;
    const jY = new Set;

    function cY(YY) {
      if (YY !== rY) {
        rY = YY;
        for (const YY of jY) YY()
      }
    }

    function hY(YY) {
      var QY;
      return "string" === typeof YY && rY && null !== (QY = PY.get(YY.toLowerCase())) && void 0 !== QY ? QY : null
    }

    function wY(YY) {
      return jY.add(YY), () => {
        jY.delete(YY)
      }
    }
  },
  40895: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => HY,
      f: () => qY
    });
    var lY = bY(10937);

    function HY(YY) {
      const [QY, bY, , , lY] = YY.icon;
      return {
        width: QY,
        height: bY,
        path: "string" === typeof lY ? lY : lY.join(" ")
      }
    }
    const vY = new Map([
      ["trophy", HY(lY.d)]
    ]);

    function qY(YY) {
      var QY;
      return null !== (QY = vY.get(YY)) && void 0 !== QY ? QY : null
    }
  },
  40960: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => pY,
      h: () => VY,
      i: () => BY,
      m: () => yY
    });
    var lY = bY(2561);
    let HY = null,
      vY = 0;
    const qY = new Set;

    function BY() {
      return HY
    }

    function VY() {
      return vY
    }

    function yY(YY) {
      HY = YY, vY++, (0, lY.c)();
      for (const QY of qY) QY()
    }

    function pY(YY) {
      qY.add(YY)
    }
  },
  40974: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      f: () => BY
    });
    var lY = bY(40976);
    let HY = null,
      vY = null;

    function qY() {
      return HY ??= bY.e(84).then((() => bY(44857))).catch((YY => {
        throw HY = null, YY
      })), HY
    }

    function BY() {
      return vY ??= Promise.all([qY(), (0, lY.e)()]).then((YY => {
        let [QY] = YY;
        return QY
      }), (YY => {
        throw vY = null, YY
      })), vY
    }
  },
  40898: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => AY
    });
    var lY = bY(7501),
      HY = bY(1577),
      vY = bY(717),
      qY = bY(2603),
      BY = bY(40901),
      VY = bY(40892);
    const yY = 10,
      pY = 3,
      ZY = 3,
      fY = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      CY = 64,
      oY = 69;

    function FY(YY) {
      return "object" !== typeof YY || null === YY || Array.isArray(YY) ? void 0 : YY
    }
    const xY = new Set(lY.b);

    function KY(YY, QY) {
      return "string" === typeof YY ? (0, VY.m)(YY, QY) : QY
    }

    function eY(YY) {
      return KY(YY.width, pY)
    }

    function DY(YY, QY) {
      var bY;
      const lY = null !== (bY = YY.applyTo) && void 0 !== bY ? bY : "both";
      return "both" === lY || lY === QY
    }

    function GY(YY) {
      const QY = eY(YY);
      return "glow" === YY.style ? QY * ZY : Math.ceil(QY / 2) + 1
    }

    function AY(YY, QY, bY) {
      var lY, pY;
      const AY = null !== (lY = FY(YY.info)) && void 0 !== lY ? lY : {},
        LY = "string" === typeof YY.name ? YY.name : "",
        mY = AY.subtitle;
      if (Array.isArray(AY.content) && 0 === AY.content.length && !(Array.isArray(mY) && mY.length > 0)) return null;
      const PY = "number" === typeof YY.hideNameSeed ? YY.hideNameSeed : null,
        rY = "" === LY || !0 === YY.mesh ? LY : (0, HY.b)(LY, !bY.canSeeRealPlayerNames, PY);
      if (!rY && !AY.content) return null;
      const jY = "string" === typeof YY.colour ? YY.colour : "default",
        cY = Object.hasOwn(vY.w, jY) ? vY.w[jY] : void 0,
        hY = AY.content ? (0, VY.g)(AY.content, VY.d.DEFAULT_FONT_SIZE, bY, cY) : [{
          kind: "text",
          text: rY,
          size: VY.d.DEFAULT_FONT_SIZE,
          colour: cY
        }],
        wY = [],
        dY = "boolean" === typeof YY.player ? YY.player : Array.isArray(YY.ranks),
        gY = dY ? (0, BY.j)(AY.backgroundColor) : null;
      gY && wY.push({
        kind: "rank",
        rank: gY
      });
      for (const HY of Array.isArray(YY.ranks) ? YY.ranks : []) {
        const YY = (0, VY.q)(HY);
        null !== YY && void 0 !== YY && YY.nameTag && YY.visible && wY.push({
          kind: "rank",
          rank: YY
        })
      }
      wY.push(...hY);
      const zY = dY && "" !== LY ? bY.socialBadge(LY) : null;
      null !== zY && wY.push({
        kind: "rank",
        rank: qY.h[zY]
      }), "number" === typeof YY.GV && wY.push({
        kind: "text",
        text: ` ${YY.GV}m`,
        size: VY.d.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const iY = mY ? (0, VY.g)(mY, VY.d.DEFAULT_SUBTITLE_FONT_SIZE, bY) : null,
        uY = "string" === typeof AY.backgroundColor ? AY.backgroundColor : "#22283b",
        OY = "string" === typeof AY.subtitleBackgroundColor ? AY.subtitleBackgroundColor : "#1a1e2d",
        WY = FY(AY.healthbar),
        tY = FY(AY.border),
        EY = Array.isArray(YY.effects) ? YY.effects.filter((YY => "string" === typeof YY && xY.has(YY))) : [],
        UY = "number" === typeof YY.health ? Math.max(0, Math.min(1, YY.health)) : null,
        NY = (0, VY.e)(wY, QY, bY),
        IY = (0, VY.e)(null !== iY && void 0 !== iY ? iY : [], QY, bY),
        sY = {
          width: VY.d.EFFECT_ICON_SIZE * EY.length,
          height: EY.length > 0 ? VY.d.EFFECT_ICON_SIZE : 0
        },
        nY = tY && DY(tY, "nametag") ? GY(tY) : 0,
        MY = KY(null === WY || void 0 === WY ? void 0 : WY.height, yY),
        aY = tY && DY(tY, "healthbar") ? GY(tY) : 0,
        XY = "never" === (null !== (pY = null === WY || void 0 === WY ? void 0 : WY.display) && void 0 !== pY ? pY : "onDamage") ? 0 : MY + aY,
        TY = Math.max(sY.height, nY),
        RY = Math.max(VY.d.VERTICAL_PADDING, XY, nY);
      let SY = Math.max(NY.width, IY.width, sY.width);
      if (tY) {
        const YY = GY(tY) + VY.d.HORIZONTAL_PADDING / 2;
        SY = Math.max(SY, Math.max(NY.width, IY.width) + VY.d.HORIZONTAL_PADDING + 2 * YY)
      }
      const JY = NY.height + IY.height + TY + RY,
        kY = NY.width + VY.d.HORIZONTAL_PADDING,
        YQ = IY.width + VY.d.HORIZONTAL_PADDING,
        QQ = Math.max(kY, YQ),
        bQ = (SY - QQ) / 2,
        lQ = Math.max(sY.height, nY);
      return {
        width: SY,
        height: JY,
        draw: YY => {
          const QY = [];
          if (YY.fillStyle = uY, YY.fillRect(bQ, lQ, QQ, NY.height), (0, VY.l)(wY, (SY - kY) / 2 + VY.d.HORIZONTAL_PADDING / 2, lQ, NY.height, YY, bY, QY), iY) {
            const lY = lQ + NY.height;
            YY.fillStyle = OY, YY.fillRect(bQ, lY, QQ, IY.height), (0, VY.l)(iY, (SY - YQ) / 2 + VY.d.HORIZONTAL_PADDING / 2, lY, IY.height, YY, bY, QY)
          }
          let lY = null;
          if (null !== UY) {
            const QY = JY - MY - aY;
            null !== WY && void 0 !== WY && WY.backgroundColour && (YY.fillStyle = WY.backgroundColour, YY.fillRect(bQ, QY, QQ, MY)), YY.fillStyle = function(YY, QY) {
              const bY = null === YY || void 0 === YY ? void 0 : YY.foregroundColour;
              if ("string" === typeof bY) return bY;
              const lY = [...Array.isArray(bY) && bY.length > 0 ? bY : fY].sort(((YY, QY) => YY.healthFraction - QY.healthFraction)),
                HY = lY.find((YY => QY <= YY.healthFraction));
              return (null !== HY && void 0 !== HY ? HY : lY[lY.length - 1]).colour
            }(WY, UY), YY.fillRect(bQ, QY, Math.round(QQ * UY), MY), lY = {
              x: bQ,
              y: QY,
              width: QQ,
              height: MY
            }
          }
          if (tY) {
            const QY = [];
            DY(tY, "nametag") && QY.push({
              x: bQ,
              y: lQ,
              width: QQ,
              height: NY.height + (iY ? IY.height : 0)
            }), lY && DY(tY, "healthbar") && QY.push(lY), QY.length > 0 && function(YY, QY, bY) {
              const lY = eY(QY),
                HY = lY / 2,
                vY = YY => YY.width > 0 && YY.height > 0,
                qY = bY.map((YY => ({
                  x: YY.x + HY,
                  y: YY.y + HY,
                  width: YY.width - lY,
                  height: YY.height - lY
                }))).filter(vY);
              if (0 === qY.length) return;
              const BY = QY => {
                const bY = QY.filter(vY);
                if (0 !== bY.length) {
                  YY.beginPath();
                  for (const QY of bY) YY.rect(QY.x, QY.y, QY.width, QY.height);
                  YY.stroke()
                }
              };
              if (YY.save(), YY.strokeStyle = QY.colour, YY.lineWidth = lY, YY.lineJoin = "round", "glow" === QY.style) YY.shadowColor = QY.colour, YY.shadowBlur = lY * ZY, BY(qY), BY(qY);
              else if ("double" === QY.style) {
                BY(qY);
                const YY = lY + 2;
                BY(qY.map((QY => ({
                  x: QY.x + YY,
                  y: QY.y + YY,
                  width: QY.width - 2 * YY,
                  height: QY.height - 2 * YY
                }))))
              } else BY(qY);
              YY.restore()
            }(YY, tY, QY)
          }(0, VY.i)(QY, YY);
          for (let HY = 0; HY < EY.length; HY++) {
            const QY = bY.effectImage(EY[HY]);
            QY && (YY.imageSmoothingEnabled = !1, YY.drawImage(QY, 5 + oY * HY, 5, CY, CY))
          }
        }
      }
    }
  },
  40892: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => BY,
      e: () => GY,
      g: () => FY,
      i: () => mY,
      j: () => LY,
      l: () => AY,
      m: () => ZY,
      q: () => CY
    });
    var lY = bY(717),
      HY = bY(438),
      vY = bY(2696),
      qY = bY(40895);
    const BY = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      VY = 41;

    function yY(YY) {
      return `bolder ${YY}px 'Jetbrains Mono'`
    }

    function pY(YY) {
      return "object" === typeof YY && null !== YY
    }

    function ZY(YY, QY) {
      const bY = "number" === typeof YY ? YY : "string" === typeof YY ? Number(YY.replace("px", "")) : NaN;
      return Number.isFinite(bY) && bY > 0 ? bY : QY
    }

    function fY(YY) {
      return pY(YY) ? YY : void 0
    }

    function CY(YY) {
      const QY = "number" === typeof YY ? lY.z[YY] : YY;
      return "string" === typeof QY && Object.hasOwn(lY.m, QY) ? lY.m[QY] : void 0
    }

    function oY(YY, QY) {
      return "string" === typeof YY ? YY : pY(YY) ? "string" === typeof YY.translationKey ? QY.translate(YY.translationKey, YY.params).map((YY => "string" === typeof YY ? YY : YY.icon)).join("") : "string" === typeof YY.entityName ? QY.shownPlayerName(YY.entityName) : "" : void 0 === YY || null === YY ? "" : String(YY)
    }

    function FY(YY, QY, bY, lY) {
      if (!Array.isArray(YY)) return [];
      const vY = [];
      for (const yY of YY) {
        var qY, VY;
        if (pY(yY) && "chatTag" in yY) {
          vY.push({
            kind: "rank",
            rank: yY
          });
          continue
        }
        if (pY(yY) && "icon" in yY && !("mainRGB" in yY)) {
          const YY = fY(yY.style);
          vY.push({
            kind: "icon",
            icon: String(yY.icon),
            size: ZY(null === YY || void 0 === YY ? void 0 : YY.fontSize, BY.DEFAULT_FONT_SIZE),
            colour: (0, HY.hc)(YY)
          });
          continue
        }
        if (pY(yY) && (0, HY.Hb)(yY)) {
          vY.push({
            kind: "text",
            text: "",
            size: QY,
            colour: lY
          });
          continue
        }
        let YY, CY;
        pY(yY) && (0, HY.Db)(yY) ? (YY = bY.keyBindingText(String(yY.action)), CY = fY(yY.style)) : pY(yY) && "str" in yY ? (YY = yY.str, CY = fY(yY.style)) : YY = yY;
        const FY = ZY(null === (qY = CY) || void 0 === qY ? void 0 : qY.fontSize, QY),
          xY = null !== (VY = (0, HY.hc)(CY)) && void 0 !== VY ? VY : lY;
        if (pY(YY) && "string" === typeof YY.translationKey) {
          const QY = bY.translate(YY.translationKey, YY.params);
          if (QY.some((YY => "string" !== typeof YY))) {
            for (const YY of QY) vY.push("string" === typeof YY ? {
              kind: "text",
              text: YY,
              size: FY,
              colour: xY
            } : {
              kind: "icon",
              icon: YY.icon,
              size: FY
            });
            continue
          }
        }
        vY.push({
          kind: "text",
          text: oY(YY, bY),
          size: FY,
          colour: xY
        })
      }
      return vY
    }

    function xY(YY) {
      return void 0 !== YY && "rank" !== YY.kind
    }

    function KY(YY, QY) {
      const bY = xY(YY),
        lY = xY(QY);
      return void 0 === YY && !lY || !bY && void 0 === QY ? 0 : bY !== lY ? .5 * BY.HORIZONTAL_PADDING : 0
    }

    function eY(YY) {
      return "rank" === YY.kind ? BY.DEFAULT_FONT_SIZE : YY.size
    }

    function DY(YY, QY, bY) {
      return "icon" === YY.kind ? YY.size : "rank" === YY.kind ? YY.rank.icon === lY.p ? vY.b + BY.HORIZONTAL_PADDING : function(YY, QY) {
        const bY = QY.rankIcon(YY.rank.icon);
        return bY ? VY * (bY.width / bY.height) : VY
      }(YY, bY) + BY.HORIZONTAL_PADDING : (bY.glyphsShown(YY.text), QY.font = yY(YY.size), QY.measureText(YY.text).width)
    }

    function GY(YY, QY, bY) {
      if (0 === YY.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let lY = 0;
      for (const qY of YY) lY = Math.max(lY, eY(qY));
      const HY = [];
      let vY = KY(void 0, YY[0]);
      for (let qY = 0; qY < YY.length; qY++) {
        const lY = vY;
        vY += DY(YY[qY], QY, bY), vY += KY(YY[qY], YY[qY + 1]), HY.push({
          x: lY,
          width: vY - lY
        })
      }
      return {
        width: vY,
        height: lY + BY.VERTICAL_PADDING,
        sizes: HY
      }
    }

    function AY(YY, QY, bY, lY, HY, vY, qY) {
      QY += KY(void 0, YY[0]);
      for (let BY = 0; BY < YY.length; BY++) {
        const VY = LY(YY[BY], QY, bY, lY, HY, vY, qY);
        QY += 0 === VY ? 0 : VY + KY(YY[BY], YY[BY + 1])
      }
    }

    function LY(YY, QY, bY, HY, pY, ZY, fY, CY) {
      var oY;
      if ("icon" === YY.kind) {
        const lY = (0, qY.f)(YY.icon);
        var FY;
        if (lY) return function(YY, QY, bY, lY, HY, vY) {
          const qY = lY / Math.max(YY.width, YY.height);
          PY(vY, new Path2D(YY.path), QY + (lY - YY.width * qY) / 2, bY + (lY - YY.height * qY) / 2, qY, HY, "black")
        }(lY, QY, bY + BY.VERTICAL_PADDING / 2, YY.size, null !== (FY = YY.colour) && void 0 !== FY ? FY : "white", pY), YY.size;
        const HY = ZY.iconImage(YY.icon);
        return HY && fY.push({
          image: HY,
          x: QY,
          y: bY + BY.VERTICAL_PADDING / 2,
          size: YY.size
        }), YY.size
      }
      if ("rank" === YY.kind) {
        const qY = null !== CY && void 0 !== CY ? CY : DY(YY, pY, ZY);
        return function(YY, QY, bY, HY, qY, BY, yY) {
          var pY, ZY;
          const {
            rank: fY
          } = YY;
          if (fY.icon === lY.p) return void(0, vY.g)(BY, QY, bY, HY, qY, ((YY, QY, bY, lY, HY, vY) => {
            PY(BY, YY, QY, bY, lY, HY, vY)
          }));
          BY.fillStyle = fY.mainRGB, BY.fillRect(QY, bY, HY, qY);
          const CY = yY.rankIcon(fY.icon);
          if (!CY) return;
          const oY = VY / CY.height,
            FY = QY + (HY - CY.width * oY) / 2,
            xY = bY + (qY - VY) / 2;
          PY(BY, new Path2D(CY.path), FY, xY, oY, (null === (pY = fY.nameTag) || void 0 === pY ? void 0 : pY.iconRGB) || "white", (null === (ZY = fY.nameTag) || void 0 === ZY ? void 0 : ZY.iconShadowRGB) || "black")
        }(YY, QY, bY, qY, HY, pY, ZY), qY
      }
      if (0 === YY.text.length) return 0;
      const xY = yY(YY.size);
      pY.font = xY;
      const KY = null !== CY && void 0 !== CY ? CY : pY.measureText(YY.text).width;
      return function(YY, QY, bY, lY, HY, vY) {
        const qY = BY.TEXT_SHADOW_WIDTH;
        vY.font = lY, vY.fillStyle = "black";
        for (const BY of [-1, 1])
          for (const lY of [-1, 1]) vY.fillText(YY, QY + qY * BY, bY + qY * lY);
        vY.fillStyle = HY, vY.fillText(YY, QY, bY)
      }(YY.text, QY, bY + HY - BY.VERTICAL_PADDING + 5, xY, null !== (oY = YY.colour) && void 0 !== oY ? oY : "white", pY), KY
    }

    function mY(YY, QY) {
      for (const {
          image: bY,
          x: lY,
          y: HY,
          size: vY
        }
        of YY) QY.imageSmoothingEnabled = !1, QY.drawImage(bY, lY, HY, vY, vY)
    }

    function PY(YY, QY, bY, lY, HY, vY, qY) {
      const VY = BY.TEXT_SHADOW_WIDTH;
      for (const BY of [-1, 1])
        for (const vY of [-1, 1]) rY(YY, QY, bY + VY * BY, lY + VY * vY, HY, qY);
      rY(YY, QY, bY, lY, HY, vY)
    }

    function rY(YY, QY, bY, lY, HY, vY) {
      YY.save(), YY.translate(bY, lY), YY.scale(HY, HY), YY.fillStyle = vY, YY.fill(QY), YY.restore()
    }
  },
  40951: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => QQ,
      e: () => BQ,
      f: () => RY,
      j: () => JY,
      l: () => kY,
      m: () => YQ,
      o: () => pQ,
      r: () => SY,
      s: () => XY
    });
    var lY = bY(7501),
      HY = bY(40981),
      vY = bY(38412),
      qY = bY(5916),
      BY = bY(5912),
      VY = bY(1834),
      yY = bY(40885),
      pY = bY(105),
      ZY = bY(1574),
      fY = bY(40901),
      CY = bY(40960),
      oY = bY(446),
      FY = bY(40964);
    const xY = "Jetbrains Mono",
      KY = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      eY = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function DY(YY) {
      return YY.split(",").map((YY => {
        const [QY, bY = QY] = YY.slice(2).split("-");
        return [parseInt(QY, 16), parseInt(bY, 16)]
      }))
    }
    const GY = {
        latin: DY(KY),
        rest: DY(eY)
      },
      AY = new RegExp(`[${GY.rest.map((YY=>{let[QY,bY]=YY;return`\\u{${QY.toString(16)}}-\\u{${bY.toString(16)}}`})).join("")}]`, "u");

    function LY(YY) {
      return QY => {
        console.warn(`[bloxd-wasm-client] the text font's ${YY} file did not load`, QY)
      }
    }
    const mY = ["latin", "rest"];
    const PY = new Set,
      rY = new Set;
    let jY = !1;
    var cY = bY(40974),
      hY = bY(11221),
      wY = bY(10623),
      dY = bY(10820),
      gY = bY(10960),
      zY = bY(11072),
      iY = bY(11089),
      uY = bY(11110),
      OY = bY(40895);
    const WY = {
        youtube: hY.e,
        "person-military-pointing": wY.c,
        sparkle: dY.h,
        user: gY.g,
        wifi: zY.faWifi,
        wrench: iY.g,
        zap: uY.g,
        ...fY.d
      },
      tY = new Map(Object.entries(WY).map((YY => {
        let [QY, bY] = YY;
        return [QY, (0, OY.b)(bY)]
      })));
    let EY = !1;
    const UY = new Set;
    const NY = 397,
      IY = 1,
      sY = {
        translate: YY => [YY],
        keyBindingText: YY => YY,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let nY = null,
      MY = 0,
      aY = "none";

    function XY() {
      return MY
    }
    const TY = new Set;

    function RY(YY) {
      return TY.add(YY), () => {
        TY.delete(YY)
      }
    }

    function SY() {
      MY++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (PY.clear(), rY.clear(), jY = !1, aY = "all") : "none" === aY && (aY = "notBoards");
      for (const YY of TY) YY()
    }(0, fY.m)((() => {
      SY(!1)
    })), (0, VY.s)((() => {
      (function() {
        const YY = EY;
        return EY = !1, YY
      })() && SY(!1)
    }));
    const JY = new class {
      constructor(YY) {
        this.loaded = YY, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(xY, `url(${(0,FY.g)()}) format("woff2")`, {
            unicodeRange: KY
          }).load().then((YY => {
            document.fonts.add(YY), this.land("latin")
          }), LY("Latin"));
          const YY = new FontFace(xY, `url(${(0,FY.j)()}) format("woff2")`, {
            unicodeRange: eY,
            display: "swap"
          });
          document.fonts.add(YY), YY.loaded.then((() => {
            this.land("rest")
          }), LY("rest")), this.rest = YY, this.restWanted && YY.load()
        }
        return this.latin
      }
      land(YY) {
        this.landed.add(YY), this.loaded(YY)
      }
      drawsWithout(YY, QY) {
        return !this.landed.has(YY) && ("latin" === YY || AY.test(QY) || QY.includes("\\u"))
      }
      loadRest() {
        var YY;
        this.restWanted || (this.restWanted = !0, null === (YY = this.rest) || void 0 === YY || YY.load())
      }
      async untilLoadedFor(YY) {
        await this.load(), this.loadFor(YY), await document.fonts.load(`16px '${xY}'`, YY).catch((QY => {
          console.warn("[bloxd-wasm-client] the text font did not load for", YY, QY)
        }))
      }
      loadFor(YY) {
        !this.restWanted && AY.test(YY) && this.loadRest()
      }
    }((YY => {
      SY(function(YY) {
        return PY.has(YY)
      }(YY))
    }));

    function kY(YY) {
      Object.assign(sY, YY), sY.loadsFontRest && JY.loadRest(), SY(!1)
    }

    function YQ(YY) {
      if (YY === nY) return;
      const QY = nY;
      nY = YY,
        function(YY) {
          if (jY) return !0;
          const QY = YY.flatMap((YY => null === YY ? [] : [(0, oY.tc)(YY)]));
          for (const bY of rY)
            for (const YY of QY)
              if (bY.includes(YY)) return !0;
          return !1
        }([QY, YY]) && SY()
    }

    function QQ(YY) {
      if ("none" === aY || null === YY) return;
      YY(NY, "all" === aY ? 0 : IY, new Uint8Array(0)) && (aY = "none")
    }
    const bQ = new Map,
      lQ = new Map;

    function HQ(YY, QY, bY) {
      var lY;
      const HY = bY ? `${YY}#${bY.join(",")}` : YY,
        vY = bQ.get(HY);
      if (vY) return vY.image;
      const qY = {
        image: null !== (lY = lQ.get(HY)) && void 0 !== lY ? lY : null
      };
      return bQ.set(HY, qY), QY().then((async YY => {
        if (null === YY) return null;
        const QY = new Image;
        QY.crossOrigin = "anonymous", QY.src = YY, await QY.decode();
        const lY = await createImageBitmap(QY);
        if (!bY) return lY;
        try {
          return function(YY, QY) {
            let [bY, lY, HY] = QY;
            const vY = (0, yY.e)(YY.width, YY.height),
              {
                canvas: qY
              } = vY;
            return vY.drawImage(YY, 0, 0), vY.globalCompositeOperation = "multiply", vY.fillStyle = `rgb(${bY}, ${lY}, ${HY})`, vY.fillRect(0, 0, qY.width, qY.height), vY.globalCompositeOperation = "destination-in", vY.drawImage(YY, 0, 0), qY
          }(lY, bY)
        } finally {
          lY.close()
        }
      })).then((YY => {
        bQ.get(HY) === qY && lQ.delete(HY), YY !== qY.image && (qY.image = YY, SY(!1))
      }), (QY => {
        console.warn(`[bloxd-wasm-client] text icon ${YY} did not load`, QY), bQ.get(HY) === qY && (bQ.delete(HY), lQ.delete(HY), null !== qY.image && SY(!1))
      })), qY.image
    }(0, CY.d)((() => {
      lQ.clear();
      for (const [YY, {
          image: QY
        }] of bQ) null !== QY && lQ.set(YY, QY);
      bQ.clear(), SY(!1)
    }));
    const vQ = new Set(lY.b),
      qQ = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function BQ() {
      (0, cY.f)().catch((() => {}))
    }

    function VQ(YY) {
      return vQ.has(YY) ? HQ(`icon:${YY}`, (async () => {
        var QY, bY;
        return null !== (QY = null === (bY = (0, CY.i)()) || void 0 === bY ? void 0 : bY.textureUrl(YY)) && void 0 !== QY ? QY : (await (0, cY.e)()).ingameIconUrl(YY)
      })) : null
    }
    let yQ = "unasked";
    const pQ = {
      get canSeeRealPlayerNames() {
        return pY.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return pY.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return nY
      },
      shownPlayerName: YY => (0, ZY.g)(YY, sY.hiddenNames),
      translate: (YY, QY) => {
        const bY = "object" === typeof QY && null !== QY ? QY : void 0;
        return sY.translate(YY, (0, ZY.k)(bY, sY.hiddenNames))
      },
      keyBindingText: YY => sY.keyBindingText(YY),
      socialBadge: YY => sY.socialBadge(YY, sY.hiddenNames),
      iconImage: function(YY) {
        if (vQ.has(YY)) return VQ(YY);
        if ("unasked" === yQ && (yQ = "loading", (0, BY.e)().then((() => {
            yQ = "in", SY(!1)
          }), (YY => {
            yQ = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", YY)
          }))), "in" !== yQ) return null;
        const QY = (0, qY.c)(YY),
          bY = void 0 === QY ? void 0 : (0, vY.itemTypeNameOf)(QY);
        if ("Gun" === bY) return null;
        const lY = (0, BY.d)(YY),
          VY = void 0 !== bY && qQ.has(bY);
        if (VY && void 0 === lY) return null;
        const yY = void 0 !== QY && "GrayscaleArmour" === (0, vY.itemTypeOf)(QY) || Object.hasOwn(HY.d, YY),
          pY = null !== lY && void 0 !== lY ? lY : YY;
        return HQ(VY ? `block:${pY}` : `item:${pY}`, (async () => {
          var YY, QY;
          const bY = (0, CY.i)(),
            lY = await (0, cY.f)();
          return null !== (YY = null !== (QY = null === bY || void 0 === bY ? void 0 : bY.textureUrl(pY)) && void 0 !== QY ? QY : lY.itemSpriteUrl(pY)) && void 0 !== YY ? YY : VY ? null : lY.notFoundUrl()
        }), yY ? (0, HY.e)(YY) : void 0)
      },
      effectImage: VQ,
      rankIcon: function(YY) {
        const QY = tY.get(YY);
        if (QY) return QY;
        const bY = (0, VY.c)(YY, (0, VY.j)(YY));
        if (!bY) return (0, VY.f)("brands") && (0, VY.f)("solid") ? UY.has(YY) || (UY.add(YY), console.warn(`[bloxd-wasm-client] unknown rank icon "${YY}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : EY = !0, null;
        const lY = (0, OY.b)(bY);
        return tY.set(YY, lY), lY
      },
      glyphsShown: YY => {
        JY.loadFor(YY)
      },
      boardDrawn: (YY, QY) => {
        ! function(YY, QY, bY) {
          for (const lY of mY) bY.drawsWithout(lY, YY) && PY.add(lY);
          !QY || jY || rY.has(YY) || (rY.add(YY), rY.size > 64 && (rY.clear(), jY = !0))
        }(YY, QY, JY)
      }
    }
  },
  40964: (YY, QY, bY) => {
    function lY() {
      return bY(40967)
    }

    function HY() {
      return bY(40972)
    }

    function vY(YY) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(YY)
    }
    bY.d(QY, {
      c: () => vY,
      g: () => lY,
      j: () => HY
    })
  },
  40981: (YY, QY, bY) => {
    function lY(YY) {
      let QY = vY[YY];
      const bY = YY.split(" ");
      if (bY.splice(bY.length - 2, 2), bY.length > 0) {
        const YY = bY.join(" "),
          lY = HY[YY];
        lY && (QY = lY)
      }
      return QY
    }
    bY.d(QY, {
      d: () => vY,
      e: () => lY
    });
    const HY = {
        Black: [29, 29, 33],
        Red: [176, 46, 38],
        Green: [94, 124, 22],
        Brown: [131, 84, 50],
        Blue: [60, 68, 170],
        Purple: [137, 50, 184],
        Cyan: [22, 156, 156],
        "Light Gray": [157, 157, 151],
        Gray: [71, 79, 82],
        Pink: [243, 139, 170],
        Lime: [128, 199, 31],
        Yellow: [254, 216, 61],
        "Light Blue": [58, 179, 218],
        Magenta: [199, 78, 189],
        Orange: [249, 128, 29],
        White: [249, 255, 254]
      },
      vY = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  7501: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY
    });
    const lY = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  40967: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  40972: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);