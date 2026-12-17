export const id = 132;
export const ids = [132, 302, 321];
export const modules = {
  41360: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => uO,
      f: () => IO
    });
    var TO = MO(6207);
    let SO = null,
      HO = null;

    function IO() {
      return HO ??= MO.e(316).then((() => MO(41182))).then((OO => {
        let {
          ITEM_SPRITES: DO,
          ITEM_SPRITES_WITHOUT_FILE: MO,
          ITEM_FILES_WITHOUT_SPRITE: HO
        } = OO;
        SO = function(OO, DO, MO) {
          const SO = new Set,
            HO = (0, TO.B)(DO);
          let IO = 0;
          for (const [TO, uO] of OO.entries()) TO === HO[IO] ? IO++ : SO.add(uO);
          if ("" !== MO)
            for (const uO of MO.split(TO.t)) SO.add(uO);
          return SO
        }(DO.split(TO.t), MO, HO)
      }), (OO => {
        throw HO = null, OO
      })), HO
    }

    function uO(OO) {
      var DO, MO;
      return null !== (DO = null === (MO = SO) || void 0 === MO ? void 0 : MO.has(OO)) && void 0 !== DO && DO
    }
  },
  41268: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => KO,
      h: () => jO,
      l: () => eO,
      m: () => yO
    });
    var TO = MO(41275),
      SO = MO(10445),
      HO = MO(10535),
      IO = MO(41281),
      uO = MO(41289),
      kO = MO(41298),
      aO = MO(10884),
      QO = MO(11019),
      LO = MO(41302),
      gO = MO(11241),
      zO = MO(10270),
      EO = MO(11524),
      PO = MO(41304),
      xO = MO(41306),
      XO = MO(11550),
      pO = MO(41309),
      wO = MO(41311),
      CO = MO(390);
    const ZO = {
        redTeam: HO.f,
        blueTeam: xO.f,
        greenTeam: wO.i,
        yellowTeam: XO.h,
        cyanTeam: kO.h,
        whiteTeam: zO.faPlus,
        pinkTeam: QO.f,
        grayTeam: LO.h,
        blackTeam: PO.h,
        orangeTeam: pO.e,
        lilacTeam: IO.f,
        purpleTeam: gO.f,
        magentaTeam: uO.h,
        brownTeam: TO.e,
        limeTeam: SO.faBolt,
        lightGrayTeam: aO.d,
        lightBlueTeam: EO.c
      },
      KO = Object.fromEntries(Object.values(ZO).map((OO => [UO(OO), OO])));

    function UO(OO) {
      return `team-${OO.iconName}`
    }
    const sO = new Map;
    for (const [iO, YO] of Object.entries(ZO)) {
      const OO = UO(YO),
        DO = CO.H[iO];
      DO && sO.set(DO.toLowerCase(), {
        icon: OO,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let AO = !1;
    const RO = new Set;

    function jO(OO) {
      if (OO !== AO) {
        AO = OO;
        for (const OO of RO) OO()
      }
    }

    function eO(OO) {
      var DO;
      return "string" === typeof OO && AO && null !== (DO = sO.get(OO.toLowerCase())) && void 0 !== DO ? DO : null
    }

    function yO(OO) {
      return RO.add(OO), () => {
        RO.delete(OO)
      }
    }
  },
  41249: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO,
      c: () => aO,
      e: () => gO,
      i: () => LO,
      m: () => zO
    });
    var TO = MO(11640),
      SO = MO(9561),
      HO = MO(41257),
      IO = MO(1853);

    function uO(OO) {
      const [DO, MO, , , TO] = OO.icon;
      return {
        width: DO,
        height: MO,
        path: "string" === typeof TO ? TO : TO.join(" ")
      }
    }
    const kO = new Map([
      ["trophy", uO(TO.f)]
    ]);

    function aO(OO) {
      var DO;
      return null !== (DO = kO.get(OO)) && void 0 !== DO ? DO : null
    }
    const QO = new Set(SO.b.filter((OO => OO !== HO.f)));

    function LO(OO, DO) {
      return QO.has(OO) && !DO(OO)
    }

    function gO() {
      return void 0 !== (0, IO.i)("brands") && void 0 !== (0, IO.i)("solid")
    }

    function zO(OO) {
      const DO = (0, IO.g)(OO, (0, IO.m)(OO));
      return DO ? uO(DO) : null
    }
  },
  41321: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => QO,
      i: () => kO,
      k: () => uO,
      o: () => aO
    });
    var TO = MO(2612);
    let SO = null,
      HO = 0;
    const IO = new Set;

    function uO() {
      return SO
    }

    function kO() {
      return HO
    }

    function aO(OO) {
      SO = OO, HO++, (0, TO.b)();
      for (const DO of IO) DO()
    }

    function QO(OO) {
      IO.add(OO)
    }
  },
  41351: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      f: () => uO
    });
    var TO = MO(41360);
    let SO = null,
      HO = null;

    function IO() {
      return SO ??= MO.e(89).then((() => MO(45762))).catch((OO => {
        throw SO = null, OO
      })), SO
    }

    function uO() {
      return HO ??= Promise.all([IO(), (0, TO.f)()]).then((OO => {
        let [DO] = OO;
        return DO
      }), (OO => {
        throw HO = null, OO
      })), HO
    }
  },
  41266: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => AO
    });
    var TO = MO(7769),
      SO = MO(1552),
      HO = MO(654),
      IO = MO(2783),
      uO = MO(2777);
    const kO = "#22283b",
      aO = "#1a1e2d",
      QO = 10,
      LO = 3,
      gO = 3;
    var zO = MO(2665),
      EO = MO(41268),
      PO = MO(41241);
    const xO = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      XO = 64,
      pO = 69;

    function wO(OO) {
      return "object" !== typeof OO || null === OO || Array.isArray(OO) ? void 0 : OO
    }
    const CO = new Set(TO.d);

    function ZO(OO, DO) {
      return "string" === typeof OO ? (0, PO.s)(OO, DO) : DO
    }

    function KO(OO) {
      return ZO(OO.width, LO)
    }

    function UO(OO, DO) {
      var MO;
      const TO = null !== (MO = OO.applyTo) && void 0 !== MO ? MO : "both";
      return "both" === TO || TO === DO
    }

    function sO(OO) {
      const DO = KO(OO);
      return "glow" === OO.style ? DO * gO : Math.ceil(DO / 2) + 1
    }

    function AO(OO, DO, MO) {
      var TO, LO;
      const AO = null !== (TO = wO(OO.info)) && void 0 !== TO ? TO : {},
        RO = "string" === typeof OO.name ? OO.name : "",
        jO = AO.subtitle;
      if (Array.isArray(AO.content) && 0 === AO.content.length && !(Array.isArray(jO) && jO.length > 0)) return null;
      const eO = "number" === typeof OO.hideNameSeed ? OO.hideNameSeed : null,
        yO = "" === RO || !0 === OO.mesh ? RO : (0, SO.c)(RO, !MO.canSeeRealPlayerNames, eO);
      if (!yO && !AO.content) return null;
      const iO = "string" === typeof OO.colour ? OO.colour : "default",
        YO = Object.hasOwn(HO.x, iO) ? HO.x[iO] : void 0,
        WO = AO.content ? (0, PO.k)(AO.content, PO.e.DEFAULT_FONT_SIZE, MO, YO) : [{
          kind: "text",
          text: yO,
          size: PO.e.DEFAULT_FONT_SIZE,
          colour: YO
        }],
        fO = [],
        NO = "boolean" === typeof OO.player ? OO.player : Array.isArray(OO.ranks),
        lO = NO ? (0, EO.l)(AO.backgroundColor) : null;
      lO && fO.push({
        kind: "rank",
        rank: lO
      });
      for (const SO of Array.isArray(OO.ranks) ? OO.ranks : []) {
        const OO = (0, PO.u)(SO);
        null !== OO && void 0 !== OO && OO.nameTag && OO.visible && fO.push({
          kind: "rank",
          rank: OO
        })
      }
      fO.push(...WO);
      const dO = NO && "" !== RO ? MO.socialBadge(RO) : null;
      null !== dO && fO.push({
        kind: "rank",
        rank: zO.h[dO]
      }), "number" === typeof OO.KQ && fO.push({
        kind: "text",
        text: ` ${OO.KQ}m`,
        size: PO.e.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const qO = jO ? (0, PO.k)(jO, PO.e.DEFAULT_SUBTITLE_FONT_SIZE, MO) : null,
        hO = wO(AO.healthbar),
        rO = wO(AO.border),
        cO = Array.isArray(OO.effects) ? OO.effects.filter((OO => "string" === typeof OO && CO.has(OO))) : [],
        JO = "number" === typeof OO.health ? Math.max(0, Math.min(1, OO.health)) : null,
        BO = (0, PO.h)(fO, DO, MO),
        mO = (0, PO.h)(null !== qO && void 0 !== qO ? qO : [], DO, MO),
        FO = {
          width: PO.e.EFFECT_ICON_SIZE * cO.length,
          height: cO.length > 0 ? PO.e.EFFECT_ICON_SIZE : 0
        },
        tO = rO && UO(rO, "nametag") ? sO(rO) : 0,
        oO = ZO(null === hO || void 0 === hO ? void 0 : hO.height, QO),
        vO = rO && UO(rO, "healthbar") ? sO(rO) : 0,
        VO = "never" === (null !== (LO = null === hO || void 0 === hO ? void 0 : hO.display) && void 0 !== LO ? LO : "onDamage") ? 0 : oO + vO,
        bO = Math.max(FO.height, tO),
        GO = Math.max(PO.e.VERTICAL_PADDING, VO, tO);
      let nO = Math.max(BO.width, mO.width, FO.width);
      if (rO) {
        const OO = sO(rO) + PO.e.HORIZONTAL_PADDING / 2;
        nO = Math.max(nO, Math.max(BO.width, mO.width) + PO.e.HORIZONTAL_PADDING + 2 * OO)
      }
      const OD = BO.height + mO.height + bO + GO,
        DD = BO.width + PO.e.HORIZONTAL_PADDING,
        MD = mO.width + PO.e.HORIZONTAL_PADDING,
        TD = Math.max(DD, MD),
        SD = (nO - TD) / 2,
        HD = Math.max(FO.height, tO);
      return {
        width: nO,
        height: OD,
        draw: OO => {
          const DO = [],
            TO = {
              x: SD,
              y: HD,
              width: TD,
              height: BO.height
            };
          if ((0, uO.s)(OO, AO.backgroundColor, TO, kO), (0, PO.q)(fO, (nO - DD) / 2 + PO.e.HORIZONTAL_PADDING / 2, HD, BO.height, OO, MO, DO), qO) {
            const TO = HD + BO.height,
              SO = {
                x: SD,
                y: TO,
                width: TD,
                height: mO.height
              };
            (0, uO.s)(OO, AO.subtitleBackgroundColor, SO, aO), (0, PO.q)(qO, (nO - MD) / 2 + PO.e.HORIZONTAL_PADDING / 2, TO, mO.height, OO, MO, DO)
          }
          let SO = null;
          if (null !== JO) {
            const DO = OD - oO - vO;
            null !== hO && void 0 !== hO && hO.backgroundColour && (OO.fillStyle = hO.backgroundColour, OO.fillRect(SD, DO, TD, oO)), OO.fillStyle = function(OO, DO) {
              const MO = null === OO || void 0 === OO ? void 0 : OO.foregroundColour;
              if ("string" === typeof MO) return MO;
              const TO = [...Array.isArray(MO) && MO.length > 0 ? MO : xO].sort(((OO, DO) => OO.healthFraction - DO.healthFraction)),
                SO = TO.find((OO => DO <= OO.healthFraction));
              return (null !== SO && void 0 !== SO ? SO : TO[TO.length - 1]).colour
            }(hO, JO), OO.fillRect(SD, DO, Math.round(TD * JO), oO), SO = {
              x: SD,
              y: DO,
              width: TD,
              height: oO
            }
          }
          if (rO) {
            const DO = [];
            UO(rO, "nametag") && DO.push({
              x: SD,
              y: HD,
              width: TD,
              height: BO.height + (qO ? mO.height : 0)
            }), SO && UO(rO, "healthbar") && DO.push(SO), DO.length > 0 && function(OO, DO, MO) {
              const TO = KO(DO),
                SO = TO / 2,
                HO = OO => OO.width > 0 && OO.height > 0,
                kO = MO.map((OO => ({
                  x: OO.x + SO,
                  y: OO.y + SO,
                  width: OO.width - TO,
                  height: OO.height - TO
                }))).filter(HO);
              if (0 === kO.length) return;
              const aO = DO => {
                const MO = DO.filter(HO);
                if (0 !== MO.length) {
                  OO.beginPath();
                  for (const DO of MO) OO.rect(DO.x, DO.y, DO.width, DO.height);
                  OO.stroke()
                }
              };
              if (OO.save(), (0, uO.v)(OO, "strokeStyle", (0, uO.l)(OO, DO.colour, (0, uO.h)(kO), "black"), "black"), OO.lineWidth = TO, OO.lineJoin = "round", "glow" === DO.style) {
                var QO;
                (0, uO.v)(OO, "shadowColor", null !== (QO = (0, IO.d)(DO.colour)) && void 0 !== QO ? QO : "black", "black"), OO.shadowBlur = TO * gO, aO(kO), aO(kO)
              } else if ("double" === DO.style) {
                aO(kO);
                const OO = TO + 2;
                aO(kO.map((DO => ({
                  x: DO.x + OO,
                  y: DO.y + OO,
                  width: DO.width - 2 * OO,
                  height: DO.height - 2 * OO
                }))))
              } else aO(kO);
              OO.restore()
            }(OO, rO, DO)
          }(0, PO.l)(DO, OO);
          for (let HO = 0; HO < cO.length; HO++) {
            const DO = MO.effectImage(cO[HO]);
            DO && (OO.imageSmoothingEnabled = !1, OO.drawImage(DO, 5 + pO * HO, 5, XO, XO))
          }
        }
      }
    }
  },
  41241: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => kO,
      h: () => ZO,
      k: () => xO,
      l: () => sO,
      n: () => UO,
      q: () => KO,
      s: () => gO,
      u: () => EO
    });
    var TO = MO(654),
      SO = MO(383),
      HO = MO(2777),
      IO = MO(2771),
      uO = MO(41249);
    const kO = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      aO = 41;

    function QO(OO) {
      return (0, HO.m)(OO.size, OO.face)
    }

    function LO(OO) {
      return "object" === typeof OO && null !== OO
    }

    function gO(OO, DO) {
      const MO = "number" === typeof OO ? OO : "string" === typeof OO ? Number(OO.replace("px", "")) : NaN;
      return Number.isFinite(MO) && MO > 0 ? MO : DO
    }

    function zO(OO) {
      return LO(OO) ? OO : void 0
    }

    function EO(OO) {
      const DO = "number" === typeof OO ? TO.y[OO] : OO;
      return "string" === typeof DO && Object.hasOwn(TO.n, DO) ? TO.n[DO] : void 0
    }

    function PO(OO, DO) {
      return "string" === typeof OO ? OO : LO(OO) ? "string" === typeof OO.translationKey ? DO.translate(OO.translationKey, OO.params).map((OO => "string" === typeof OO ? OO : OO.icon)).join("") : "string" === typeof OO.entityName ? DO.shownPlayerName(OO.entityName) : "" : void 0 === OO || null === OO ? "" : String(OO)
    }

    function xO(OO, DO, MO, TO) {
      if (!Array.isArray(OO)) return [];
      const IO = [];
      for (const XO of OO) {
        var uO, aO, QO, EO, xO;
        if (LO(XO) && "chatTag" in XO) {
          IO.push({
            kind: "rank",
            rank: XO
          });
          continue
        }
        if (LO(XO) && "icon" in XO && !("mainRGB" in XO)) {
          const OO = zO(XO.style);
          IO.push({
            kind: "icon",
            icon: String(XO.icon),
            size: gO(null === OO || void 0 === OO ? void 0 : OO.fontSize, kO.DEFAULT_FONT_SIZE),
            colour: (0, SO.sc)(OO),
            opacity: (0, HO.j)(null === OO || void 0 === OO ? void 0 : OO.opacity)
          });
          continue
        }
        if (LO(XO) && (0, SO.Rb)(XO)) {
          const OO = XO;
          IO.push({
            kind: "bar",
            bar: OO,
            ...(0, HO.t)(OO, DO)
          });
          continue
        }
        let OO, pO;
        LO(XO) && (0, SO.Nb)(XO) ? (OO = MO.keyBindingText(String(XO.action)), pO = zO(XO.style)) : LO(XO) && "str" in XO ? (OO = XO.str, pO = zO(XO.style)) : (OO = XO, pO = LO(XO) && "entityName" in XO ? {
          color: (0, SO.sc)(zO(XO.style))
        } : void 0);
        const wO = gO(null === (uO = pO) || void 0 === uO ? void 0 : uO.fontSize, DO),
          CO = null !== (aO = (0, SO.sc)(pO)) && void 0 !== aO ? aO : TO,
          ZO = {
            fontWeight: null === (QO = pO) || void 0 === QO ? void 0 : QO.fontWeight,
            fontStyle: null === (EO = pO) || void 0 === EO ? void 0 : EO.fontStyle
          },
          KO = (0, HO.j)(null === (xO = pO) || void 0 === xO ? void 0 : xO.opacity);
        if (LO(OO) && "string" === typeof OO.translationKey) {
          const DO = MO.translate(OO.translationKey, OO.params);
          if (DO.some((OO => "string" !== typeof OO))) {
            for (const OO of DO) IO.push("string" === typeof OO ? {
              kind: "text",
              text: OO,
              size: wO,
              colour: CO,
              face: ZO,
              opacity: KO
            } : {
              kind: "icon",
              icon: OO.icon,
              size: wO,
              opacity: KO
            });
            continue
          }
        }
        IO.push({
          kind: "text",
          text: PO(OO, MO),
          size: wO,
          colour: CO,
          face: ZO,
          opacity: KO
        })
      }
      return IO
    }

    function XO(OO) {
      return void 0 !== OO && "rank" !== OO.kind
    }

    function pO(OO, DO) {
      const MO = XO(OO),
        TO = XO(DO);
      return void 0 === OO && !TO || !MO && void 0 === DO ? 0 : MO !== TO ? .5 * kO.HORIZONTAL_PADDING : 0
    }

    function wO(OO) {
      return "bar" === OO.kind ? OO.height : "rank" === OO.kind ? kO.DEFAULT_FONT_SIZE : OO.size
    }

    function CO(OO, DO, MO) {
      return "icon" === OO.kind ? OO.size : "bar" === OO.kind ? OO.width : "rank" === OO.kind ? OO.rank.icon === TO.o ? IO.e + kO.HORIZONTAL_PADDING : function(OO, DO) {
        const MO = DO.rankIcon(OO.rank.icon);
        return MO ? aO * (MO.width / MO.height) : aO
      }(OO, MO) + kO.HORIZONTAL_PADDING : (MO.glyphsShown(OO.text), DO.font = QO(OO), DO.measureText(OO.text).width)
    }

    function ZO(OO, DO, MO) {
      if (0 === OO.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let TO = 0;
      for (const IO of OO) TO = Math.max(TO, wO(IO));
      const SO = [];
      let HO = pO(void 0, OO[0]);
      for (let IO = 0; IO < OO.length; IO++) {
        const TO = HO;
        HO += CO(OO[IO], DO, MO), HO += pO(OO[IO], OO[IO + 1]), SO.push({
          x: TO,
          width: HO - TO
        })
      }
      return {
        width: HO,
        height: TO + kO.VERTICAL_PADDING,
        sizes: SO
      }
    }

    function KO(OO, DO, MO, TO, SO, HO, IO) {
      DO += pO(void 0, OO[0]);
      for (let uO = 0; uO < OO.length; uO++) {
        const kO = UO(OO[uO], DO, MO, TO, SO, HO, IO);
        DO += 0 === kO ? 0 : kO + pO(OO[uO], OO[uO + 1])
      }
    }

    function UO(OO, DO, MO, SO, LO, gO, zO, EO) {
      var PO;
      if ("icon" === OO.kind) {
        var xO;
        const TO = MO + kO.VERTICAL_PADDING / 2,
          SO = null !== (xO = OO.opacity) && void 0 !== xO ? xO : 1,
          HO = (0, uO.c)(OO.icon);
        var XO;
        if (HO) return AO(HO, DO, TO, OO.size, null !== (XO = OO.colour) && void 0 !== XO ? XO : "white", SO, LO), OO.size;
        if ((0, uO.i)(OO.icon, gO.isItemName)) {
          const MO = gO.rankIcon(OO.icon);
          var pO;
          if (MO) AO(MO, DO, TO, OO.size, null !== (pO = OO.colour) && void 0 !== pO ? pO : "white", SO, LO);
          return OO.size
        }
        const IO = gO.iconImage(OO.icon);
        return IO && zO.push({
          image: IO,
          x: DO,
          y: TO,
          size: OO.size,
          opacity: SO
        }), OO.size
      }
      if ("bar" === OO.kind) return (0, HO.o)(LO, OO.bar, {
        x: DO,
        y: MO + (SO - OO.height) / 2,
        width: OO.width,
        height: OO.height
      }), OO.width;
      if ("rank" === OO.kind) {
        const HO = null !== EO && void 0 !== EO ? EO : CO(OO, LO, gO);
        return function(OO, DO, MO, SO, HO, uO, kO) {
          var QO, LO;
          const {
            rank: gO
          } = OO;
          if (gO.icon === TO.o) return void(0, IO.i)(uO, DO, MO, SO, HO, ((OO, DO, MO, TO, SO, HO) => {
            RO(uO, OO, DO, MO, TO, SO, HO)
          }));
          uO.fillStyle = gO.mainRGB, uO.fillRect(DO, MO, SO, HO);
          const zO = kO.rankIcon(gO.icon);
          if (!zO) return;
          const EO = aO / zO.height,
            PO = DO + (SO - zO.width * EO) / 2,
            xO = MO + (HO - aO) / 2;
          RO(uO, new Path2D(zO.path), PO, xO, EO, (null === (QO = gO.nameTag) || void 0 === QO ? void 0 : QO.iconRGB) || "white", (null === (LO = gO.nameTag) || void 0 === LO ? void 0 : LO.iconShadowRGB) || "black")
        }(OO, DO, MO, HO, SO, LO, gO), HO
      }
      if (0 === OO.text.length) return 0;
      const wO = QO(OO);
      LO.font = wO;
      const ZO = null !== EO && void 0 !== EO ? EO : LO.measureText(OO.text).width;
      return (0, HO.w)(LO, null !== (PO = OO.opacity) && void 0 !== PO ? PO : 1, (() => {
        var TO;
        ! function(OO, DO, MO, TO, SO, HO) {
          const IO = kO.TEXT_SHADOW_WIDTH;
          HO.font = TO, HO.fillStyle = "black";
          for (const uO of [-1, 1])
            for (const TO of [-1, 1]) HO.fillText(OO, DO + IO * uO, MO + IO * TO);
          HO.fillStyle = SO, HO.fillText(OO, DO, MO)
        }(OO.text, DO, MO + SO - kO.VERTICAL_PADDING + 5, wO, null !== (TO = OO.colour) && void 0 !== TO ? TO : "white", LO)
      })), ZO
    }

    function sO(OO, DO) {
      for (const {
          image: MO,
          x: TO,
          y: SO,
          size: IO,
          opacity: uO
        }
        of OO) DO.imageSmoothingEnabled = !1, (0, HO.w)(DO, uO, (() => {
        DO.drawImage(MO, TO, SO, IO, IO)
      }))
    }

    function AO(OO, DO, MO, TO, SO, IO, uO) {
      const kO = TO / Math.max(OO.width, OO.height);
      (0, HO.w)(uO, IO, (() => {
        RO(uO, new Path2D(OO.path), DO + (TO - OO.width * kO) / 2, MO + (TO - OO.height * kO) / 2, kO, SO, "black")
      }))
    }

    function RO(OO, DO, MO, TO, SO, HO, IO) {
      const uO = kO.TEXT_SHADOW_WIDTH;
      for (const kO of [-1, 1])
        for (const HO of [-1, 1]) jO(OO, DO, MO + uO * kO, TO + uO * HO, SO, IO);
      jO(OO, DO, MO, TO, SO, HO)
    }

    function jO(OO, DO, MO, TO, SO, HO) {
      OO.save(), OO.translate(MO, TO), OO.scale(SO, SO), OO.fillStyle = HO, OO.fill(DO), OO.restore()
    }
  },
  41316: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => DD,
      g: () => uD,
      k: () => VO,
      l: () => GO,
      n: () => nO,
      o: () => OD,
      q: () => QD,
      t: () => bO,
      u: () => oO
    });
    var TO = MO(7769),
      SO = MO(9569),
      HO = MO(38979),
      IO = MO(6199),
      uO = MO(6191),
      kO = MO(1853),
      aO = MO(41232),
      QO = MO(96),
      LO = MO(1548),
      gO = MO(41268),
      zO = MO(41321),
      EO = MO(390),
      PO = MO(41329);
    const xO = "Jetbrains Mono",
      XO = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      pO = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function wO(OO) {
      return OO.split(",").map((OO => {
        const [DO, MO = DO] = OO.slice(2).split("-");
        return [parseInt(DO, 16), parseInt(MO, 16)]
      }))
    }
    const CO = {
        latin: wO(XO),
        rest: wO(pO)
      },
      ZO = new RegExp(`[${CO.rest.map((OO=>{let[DO,MO]=OO;return`\\u{${DO.toString(16)}}-\\u{${MO.toString(16)}}`})).join("")}]`, "u");

    function KO(OO) {
      return DO => {
        console.warn(`[bloxd-wasm-client] the text font's ${OO} file did not load`, DO)
      }
    }
    const UO = ["latin", "rest"];
    const sO = new Set,
      AO = new Set;
    let RO = !1;
    var jO = MO(41351),
      eO = MO(11930),
      yO = MO(11342),
      iO = MO(11536),
      YO = MO(11664),
      WO = MO(11781),
      fO = MO(11797),
      NO = MO(11814),
      lO = MO(41249);
    const dO = {
        youtube: eO.e,
        "person-military-pointing": yO.g,
        sparkle: iO.f,
        user: YO.f,
        wifi: WO.faWifi,
        wrench: fO.e,
        zap: NO.g,
        ...gO.d
      },
      qO = new Map(Object.entries(dO).map((OO => {
        let [DO, MO] = OO;
        return [DO, (0, lO.b)(MO)]
      })));
    let hO = !1;
    const rO = new Set;
    const cO = 397,
      JO = 1,
      BO = {
        translate: OO => [OO],
        keyBindingText: OO => OO,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let mO = null,
      FO = 0,
      tO = "none";

    function oO() {
      return FO
    }
    const vO = new Set;

    function VO(OO) {
      return vO.add(OO), () => {
        vO.delete(OO)
      }
    }

    function bO() {
      FO++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (sO.clear(), AO.clear(), RO = !1, tO = "all") : "none" === tO && (tO = "notBoards");
      for (const OO of vO) OO()
    }(0, gO.m)((() => {
      bO(!1)
    })), (0, kO.u)((() => {
      (function() {
        const OO = hO;
        return hO = !1, OO
      })() && bO(!1)
    }));
    const GO = new class {
      constructor(OO) {
        this.loaded = OO, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(xO, `url(${(0,PO.c)()}) format("woff2")`, {
            unicodeRange: XO
          }).load().then((OO => {
            document.fonts.add(OO), this.land("latin")
          }), KO("Latin"));
          const OO = new FontFace(xO, `url(${(0,PO.d)()}) format("woff2")`, {
            unicodeRange: pO,
            display: "swap"
          });
          document.fonts.add(OO), OO.loaded.then((() => {
            this.land("rest")
          }), KO("rest")), this.rest = OO, this.restWanted && OO.load()
        }
        return this.latin
      }
      land(OO) {
        this.landed.add(OO), this.loaded(OO)
      }
      drawsWithout(OO, DO) {
        return !this.landed.has(OO) && ("latin" === OO || ZO.test(DO) || DO.includes("\\u"))
      }
      loadRest() {
        var OO;
        this.restWanted || (this.restWanted = !0, null === (OO = this.rest) || void 0 === OO || OO.load())
      }
      async untilLoadedFor(OO) {
        await this.load(), this.loadFor(OO), await document.fonts.load(`16px '${xO}'`, OO).catch((DO => {
          console.warn("[bloxd-wasm-client] the text font did not load for", OO, DO)
        }))
      }
      loadFor(OO) {
        !this.restWanted && ZO.test(OO) && this.loadRest()
      }
    }((OO => {
      bO(function(OO) {
        return sO.has(OO)
      }(OO))
    }));

    function nO(OO) {
      Object.assign(BO, OO), BO.loadsFontRest && GO.loadRest(), bO(!1)
    }

    function OD(OO) {
      if (OO === mO) return;
      const DO = mO;
      mO = OO,
        function(OO) {
          if (RO) return !0;
          const DO = OO.flatMap((OO => null === OO ? [] : [(0, EO.zc)(OO)]));
          for (const MO of AO)
            for (const OO of DO)
              if (MO.includes(OO)) return !0;
          return !1
        }([DO, OO]) && bO()
    }

    function DD(OO) {
      if ("none" === tO || null === OO) return;
      OO(cO, "all" === tO ? 0 : JO, new Uint8Array(0)) && (tO = "none")
    }
    const MD = new Map,
      TD = new Map;

    function SD(OO, DO, MO) {
      var TO;
      const SO = MO ? `${OO}#${MO.join(",")}` : OO,
        HO = MD.get(SO);
      if (HO) return HO.image;
      const IO = {
        image: null !== (TO = TD.get(SO)) && void 0 !== TO ? TO : null
      };
      return MD.set(SO, IO), DO().then((async OO => {
        if (null === OO) return null;
        const DO = new Image;
        DO.crossOrigin = "anonymous", DO.src = OO, await DO.decode();
        const TO = await createImageBitmap(DO);
        if (!MO) return TO;
        try {
          return function(OO, DO) {
            let [MO, TO, SO] = DO;
            const HO = (0, aO.c)(OO.width, OO.height),
              {
                canvas: IO
              } = HO;
            return HO.drawImage(OO, 0, 0), HO.globalCompositeOperation = "multiply", HO.fillStyle = `rgb(${MO}, ${TO}, ${SO})`, HO.fillRect(0, 0, IO.width, IO.height), HO.globalCompositeOperation = "destination-in", HO.drawImage(OO, 0, 0), IO
          }(TO, MO)
        } finally {
          TO.close()
        }
      })).then((OO => {
        MD.get(SO) === IO && TD.delete(SO), OO !== IO.image && (IO.image = OO, bO(!1))
      }), (DO => {
        console.warn(`[bloxd-wasm-client] text icon ${OO} did not load`, DO), MD.get(SO) === IO && (MD.delete(SO), TD.delete(SO), null !== IO.image && bO(!1))
      })), IO.image
    }(0, zO.e)((() => {
      TD.clear();
      for (const [OO, {
          image: DO
        }] of MD) null !== DO && TD.set(OO, DO);
      MD.clear(), bO(!1)
    }));
    const HD = new Set(TO.d),
      ID = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function uD() {
      (0, jO.f)().catch((() => {}))
    }

    function kD(OO) {
      return HD.has(OO) ? SD(`icon:${OO}`, (async () => {
        var DO, MO;
        return null !== (DO = null === (MO = (0, zO.k)()) || void 0 === MO ? void 0 : MO.textureUrl(OO)) && void 0 !== DO ? DO : (await (0, jO.d)()).ingameIconUrl(OO)
      })) : null
    }
    let aD = "unasked";
    const QD = {
      get canSeeRealPlayerNames() {
        return QO.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return QO.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return mO
      },
      shownPlayerName: OO => (0, LO.h)(OO, BO.hiddenNames),
      translate: (OO, DO) => {
        const MO = "object" === typeof DO && null !== DO ? DO : void 0;
        return BO.translate(OO, (0, LO.j)(MO, BO.hiddenNames))
      },
      keyBindingText: OO => BO.keyBindingText(OO),
      socialBadge: OO => BO.socialBadge(OO, BO.hiddenNames),
      iconImage: function(OO) {
        if (HD.has(OO)) return kD(OO);
        if ("unasked" === aD && (aD = "loading", (0, uO.f)().then((() => {
            aD = "in", bO(!1)
          }), (OO => {
            aD = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", OO)
          }))), "in" !== aD) return null;
        const DO = (0, IO.e)(OO),
          MO = void 0 === DO ? void 0 : (0, HO.itemTypeNameOf)(DO);
        if ("Gun" === MO) return null;
        const TO = (0, uO.b)(OO),
          kO = void 0 !== MO && ID.has(MO);
        if (kO && void 0 === TO) return null;
        const aO = void 0 !== DO && "GrayscaleArmour" === (0, HO.itemTypeOf)(DO) || Object.hasOwn(SO.d, OO),
          QO = null !== TO && void 0 !== TO ? TO : OO;
        return SD(kO ? `block:${QO}` : `item:${QO}`, (async () => {
          var OO, DO;
          const MO = (0, zO.k)(),
            TO = await (0, jO.f)();
          return null !== (OO = null !== (DO = null === MO || void 0 === MO ? void 0 : MO.textureUrl(QO)) && void 0 !== DO ? DO : TO.itemSpriteUrl(QO)) && void 0 !== OO ? OO : kO ? null : TO.notFoundUrl()
        }), aO ? (0, SO.f)(OO) : void 0)
      },
      effectImage: kD,
      rankIcon: function(OO) {
        const DO = qO.get(OO);
        if (DO) return DO;
        const MO = (0, lO.m)(OO);
        return MO ? (qO.set(OO, MO), MO) : ((0, lO.e)() ? rO.has(OO) || (rO.add(OO), console.warn(`[bloxd-wasm-client] unknown rank icon "${OO}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : hO = !0, null)
      },
      isItemName: OO => void 0 !== (0, IO.e)(OO),
      glyphsShown: OO => {
        GO.loadFor(OO)
      },
      boardDrawn: (OO, DO) => {
        ! function(OO, DO, MO) {
          for (const TO of UO) MO.drawsWithout(TO, OO) && sO.add(TO);
          !DO || RO || AO.has(OO) || (AO.add(OO), AO.size > 64 && (AO.clear(), RO = !0))
        }(OO, DO, GO)
      }
    }
  },
  41329: (OO, DO, MO) => {
    function TO() {
      return MO(41336)
    }

    function SO() {
      return MO(41342)
    }

    function HO(OO) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(OO)
    }
    MO.d(DO, {
      b: () => HO,
      c: () => TO,
      d: () => SO
    })
  },
  9569: (OO, DO, MO) => {
    function TO(OO) {
      let DO = HO[OO];
      const MO = OO.split(" ");
      if (MO.splice(MO.length - 2, 2), MO.length > 0) {
        const OO = MO.join(" "),
          TO = SO[OO];
        TO && (DO = TO)
      }
      return DO
    }
    MO.d(DO, {
      d: () => HO,
      f: () => TO
    });
    const SO = {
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
      HO = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  41257: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO,
      f: () => PO,
      i: () => EO,
      k: () => LO
    });
    var TO = MO(39102);
    const SO = !1,
      HO = 12e3,
      IO = 101,
      uO = TO.e,
      kO = (() => {
        const OO = (HO / 1e3) ** (1 / (IO - 2)),
          DO = 1e3 / uO,
          MO = [0, 0];
        for (let TO = 2; TO <= IO; TO++) MO.push(MO[TO - 1] + Math.round(DO * OO ** (TO - 2)) * uO);
        return MO
      })();

    function aO(OO) {
      return OO < IO ? kO[OO + 1] - kO[OO] : HO
    }

    function QO(OO) {
      return OO <= IO ? kO[Math.max(OO, 1)] : kO[IO] + (OO - IO) * HO
    }

    function LO(OO) {
      let DO;
      if (OO >= kO[IO]) DO = IO + Math.floor((OO - kO[IO]) / HO);
      else
        for (DO = 1; kO[DO + 1] <= OO;) DO++;
      return {
        level: DO,
        xpIntoLevel: OO - QO(DO),
        xpForNextLevel: aO(DO)
      }
    }
    const gO = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      zO = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function EO(OO) {
      return zO[function(OO) {
        var DO;
        return (null !== (DO = gO.findLast((DO => {
          let [, MO] = DO;
          return OO >= MO
        }))) && void 0 !== DO ? DO : gO[0])[0]
      }(OO)]
    }
    const PO = "trophy"
  },
  9561: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => TO,
      c: () => SO
    });
    const TO = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      SO = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wifi", "wrench", "x", "xmark"]
  },
  39102: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO
    });
    const TO = 10
  },
  7769: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => TO
    });
    const TO = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  41336: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41342: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);