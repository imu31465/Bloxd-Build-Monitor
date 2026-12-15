export const id = 125;
export const ids = [125, 297];
export const modules = {
  40638: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => dO,
      e: () => nO
    });
    var kO = EO(5810);
    let LO = null,
      zO = null;

    function nO() {
      return zO ??= EO.e(293).then((() => EO(40462))).then((OO => {
        let {
          ITEM_SPRITES: yO,
          ITEM_SPRITES_WITHOUT_FILE: EO,
          ITEM_FILES_WITHOUT_SPRITE: zO
        } = OO;
        LO = function(OO, yO, EO) {
          const LO = new Set,
            zO = (0, kO.t)(yO);
          let nO = 0;
          for (const [kO, dO] of OO.entries()) kO === zO[nO] ? nO++ : LO.add(dO);
          if ("" !== EO)
            for (const dO of EO.split(kO.p)) LO.add(dO);
          return LO
        }(yO.split(kO.p), EO, zO)
      }), (OO => {
        throw zO = null, OO
      })), zO
    }

    function dO(OO) {
      var yO, EO;
      return null !== (yO = null === (EO = LO) || void 0 === EO ? void 0 : EO.has(OO)) && void 0 !== yO && yO
    }
  },
  40543: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => FO,
      h: () => JO,
      j: () => pO,
      l: () => mO
    });
    var kO = EO(40551),
      LO = EO(9562),
      zO = EO(9632),
      nO = EO(40553),
      dO = EO(40562),
      BO = EO(40568),
      HO = EO(9962),
      QO = EO(10107),
      hO = EO(40575),
      VO = EO(10323),
      tO = EO(9403),
      gO = EO(10582),
      wO = EO(40582),
      bO = EO(40586),
      DO = EO(10607),
      UO = EO(40592),
      RO = EO(40597),
      KO = EO(404);
    const cO = {
        redTeam: zO.f,
        blueTeam: bO.h,
        greenTeam: RO.i,
        yellowTeam: DO.g,
        cyanTeam: BO.e,
        whiteTeam: tO.faPlus,
        pinkTeam: QO.g,
        grayTeam: hO.f,
        blackTeam: wO.h,
        orangeTeam: UO.f,
        lilacTeam: nO.f,
        purpleTeam: VO.e,
        magentaTeam: dO.h,
        brownTeam: kO.h,
        limeTeam: LO.faBolt,
        lightGrayTeam: HO.d,
        lightBlueTeam: gO.g
      },
      FO = Object.fromEntries(Object.values(cO).map((OO => [fO(OO), OO])));

    function fO(OO) {
      return `team-${OO.iconName}`
    }
    const GO = new Map;
    for (const [jO, sO] of Object.entries(cO)) {
      const OO = fO(sO),
        yO = KO.v[jO];
      yO && GO.set(yO.toLowerCase(), {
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
    let ZO = !1;
    const vO = new Set;

    function JO(OO) {
      if (OO !== ZO) {
        ZO = OO;
        for (const OO of vO) OO()
      }
    }

    function pO(OO) {
      var yO;
      return "string" === typeof OO && ZO && null !== (yO = GO.get(OO.toLowerCase())) && void 0 !== yO ? yO : null
    }

    function mO(OO) {
      return vO.add(OO), () => {
        vO.delete(OO)
      }
    }
  },
  40538: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO,
      e: () => nO
    });
    var kO = EO(10690);

    function LO(OO) {
      const [yO, EO, , , kO] = OO.icon;
      return {
        width: yO,
        height: EO,
        path: "string" === typeof kO ? kO : kO.join(" ")
      }
    }
    const zO = new Map([
      ["trophy", LO(kO.e)]
    ]);

    function nO(OO) {
      var yO;
      return null !== (yO = zO.get(OO)) && void 0 !== yO ? yO : null
    }
  },
  40608: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => QO,
      f: () => BO,
      j: () => dO,
      l: () => HO
    });
    var kO = EO(2445);
    let LO = null,
      zO = 0;
    const nO = new Set;

    function dO() {
      return LO
    }

    function BO() {
      return zO
    }

    function HO(OO) {
      LO = OO, zO++, (0, kO.b)();
      for (const yO of nO) yO()
    }

    function QO(OO) {
      nO.add(OO)
    }
  },
  40632: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO,
      f: () => dO
    });
    var kO = EO(40638);
    let LO = null,
      zO = null;

    function nO() {
      return LO ??= EO.e(84).then((() => EO(44507))).catch((OO => {
        throw LO = null, OO
      })), LO
    }

    function dO() {
      return zO ??= Promise.all([nO(), (0, kO.e)()]).then((OO => {
        let [yO] = OO;
        return yO
      }), (OO => {
        throw zO = null, OO
      })), zO
    }
  },
  40540: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => cO
    });
    var kO = EO(7309),
      LO = EO(1418),
      zO = EO(681),
      nO = EO(2510),
      dO = EO(40543),
      BO = EO(40532);
    const HO = 10,
      QO = 3,
      hO = 3,
      VO = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      tO = 64,
      gO = 69;

    function wO(OO) {
      return "object" !== typeof OO || null === OO || Array.isArray(OO) ? void 0 : OO
    }
    const bO = new Set(kO.d);

    function DO(OO, yO) {
      return "string" === typeof OO ? (0, BO.q)(OO, yO) : yO
    }

    function UO(OO) {
      return DO(OO.width, QO)
    }

    function RO(OO, yO) {
      var EO;
      const kO = null !== (EO = OO.applyTo) && void 0 !== EO ? EO : "both";
      return "both" === kO || kO === yO
    }

    function KO(OO) {
      const yO = UO(OO);
      return "glow" === OO.style ? yO * hO : Math.ceil(yO / 2) + 1
    }

    function cO(OO, yO, EO) {
      var kO, QO;
      const cO = null !== (kO = wO(OO.info)) && void 0 !== kO ? kO : {},
        FO = "string" === typeof OO.name ? OO.name : "",
        fO = cO.subtitle;
      if (Array.isArray(cO.content) && 0 === cO.content.length && !(Array.isArray(fO) && fO.length > 0)) return null;
      const GO = "number" === typeof OO.hideNameSeed ? OO.hideNameSeed : null,
        ZO = "" === FO || !0 === OO.mesh ? FO : (0, LO.c)(FO, !EO.canSeeRealPlayerNames, GO);
      if (!ZO && !cO.content) return null;
      const vO = "string" === typeof OO.colour ? OO.colour : "default",
        JO = Object.hasOwn(zO.y, vO) ? zO.y[vO] : void 0,
        pO = cO.content ? (0, BO.h)(cO.content, BO.d.DEFAULT_FONT_SIZE, EO, JO) : [{
          kind: "text",
          text: ZO,
          size: BO.d.DEFAULT_FONT_SIZE,
          colour: JO
        }],
        mO = [],
        jO = "boolean" === typeof OO.player ? OO.player : Array.isArray(OO.ranks),
        sO = jO ? (0, dO.j)(cO.backgroundColor) : null;
      sO && mO.push({
        kind: "rank",
        rank: sO
      });
      for (const LO of Array.isArray(OO.ranks) ? OO.ranks : []) {
        const OO = (0, BO.u)(LO);
        null !== OO && void 0 !== OO && OO.nameTag && OO.visible && mO.push({
          kind: "rank",
          rank: OO
        })
      }
      mO.push(...pO);
      const oO = jO && "" !== FO ? EO.socialBadge(FO) : null;
      null !== oO && mO.push({
        kind: "rank",
        rank: nO.j[oO]
      }), "number" === typeof OO.qB && mO.push({
        kind: "text",
        text: ` ${OO.qB}m`,
        size: BO.d.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const iO = fO ? (0, BO.h)(fO, BO.d.DEFAULT_SUBTITLE_FONT_SIZE, EO) : null,
        lO = "string" === typeof cO.backgroundColor ? cO.backgroundColor : "#22283b",
        TO = "string" === typeof cO.subtitleBackgroundColor ? cO.subtitleBackgroundColor : "#1a1e2d",
        uO = wO(cO.healthbar),
        qO = wO(cO.border),
        xO = Array.isArray(OO.effects) ? OO.effects.filter((OO => "string" === typeof OO && bO.has(OO))) : [],
        NO = "number" === typeof OO.health ? Math.max(0, Math.min(1, OO.health)) : null,
        IO = (0, BO.g)(mO, yO, EO),
        YO = (0, BO.g)(null !== iO && void 0 !== iO ? iO : [], yO, EO),
        XO = {
          width: BO.d.EFFECT_ICON_SIZE * xO.length,
          height: xO.length > 0 ? BO.d.EFFECT_ICON_SIZE : 0
        },
        aO = qO && RO(qO, "nametag") ? KO(qO) : 0,
        CO = DO(null === uO || void 0 === uO ? void 0 : uO.height, HO),
        PO = qO && RO(qO, "healthbar") ? KO(qO) : 0,
        rO = "never" === (null !== (QO = null === uO || void 0 === uO ? void 0 : uO.display) && void 0 !== QO ? QO : "onDamage") ? 0 : CO + PO,
        WO = Math.max(XO.height, aO),
        AO = Math.max(BO.d.VERTICAL_PADDING, rO, aO);
      let eO = Math.max(IO.width, YO.width, XO.width);
      if (qO) {
        const OO = KO(qO) + BO.d.HORIZONTAL_PADDING / 2;
        eO = Math.max(eO, Math.max(IO.width, YO.width) + BO.d.HORIZONTAL_PADDING + 2 * OO)
      }
      const SO = IO.height + YO.height + WO + AO,
        MO = IO.width + BO.d.HORIZONTAL_PADDING,
        Oy = YO.width + BO.d.HORIZONTAL_PADDING,
        yy = Math.max(MO, Oy),
        Ey = (eO - yy) / 2,
        ky = Math.max(XO.height, aO);
      return {
        width: eO,
        height: SO,
        draw: OO => {
          const yO = [];
          if (OO.fillStyle = lO, OO.fillRect(Ey, ky, yy, IO.height), (0, BO.o)(mO, (eO - MO) / 2 + BO.d.HORIZONTAL_PADDING / 2, ky, IO.height, OO, EO, yO), iO) {
            const kO = ky + IO.height;
            OO.fillStyle = TO, OO.fillRect(Ey, kO, yy, YO.height), (0, BO.o)(iO, (eO - Oy) / 2 + BO.d.HORIZONTAL_PADDING / 2, kO, YO.height, OO, EO, yO)
          }
          let kO = null;
          if (null !== NO) {
            const yO = SO - CO - PO;
            null !== uO && void 0 !== uO && uO.backgroundColour && (OO.fillStyle = uO.backgroundColour, OO.fillRect(Ey, yO, yy, CO)), OO.fillStyle = function(OO, yO) {
              const EO = null === OO || void 0 === OO ? void 0 : OO.foregroundColour;
              if ("string" === typeof EO) return EO;
              const kO = [...Array.isArray(EO) && EO.length > 0 ? EO : VO].sort(((OO, yO) => OO.healthFraction - yO.healthFraction)),
                LO = kO.find((OO => yO <= OO.healthFraction));
              return (null !== LO && void 0 !== LO ? LO : kO[kO.length - 1]).colour
            }(uO, NO), OO.fillRect(Ey, yO, Math.round(yy * NO), CO), kO = {
              x: Ey,
              y: yO,
              width: yy,
              height: CO
            }
          }
          if (qO) {
            const yO = [];
            RO(qO, "nametag") && yO.push({
              x: Ey,
              y: ky,
              width: yy,
              height: IO.height + (iO ? YO.height : 0)
            }), kO && RO(qO, "healthbar") && yO.push(kO), yO.length > 0 && function(OO, yO, EO) {
              const kO = UO(yO),
                LO = kO / 2,
                zO = OO => OO.width > 0 && OO.height > 0,
                nO = EO.map((OO => ({
                  x: OO.x + LO,
                  y: OO.y + LO,
                  width: OO.width - kO,
                  height: OO.height - kO
                }))).filter(zO);
              if (0 === nO.length) return;
              const dO = yO => {
                const EO = yO.filter(zO);
                if (0 !== EO.length) {
                  OO.beginPath();
                  for (const yO of EO) OO.rect(yO.x, yO.y, yO.width, yO.height);
                  OO.stroke()
                }
              };
              if (OO.save(), OO.strokeStyle = yO.colour, OO.lineWidth = kO, OO.lineJoin = "round", "glow" === yO.style) OO.shadowColor = yO.colour, OO.shadowBlur = kO * hO, dO(nO), dO(nO);
              else if ("double" === yO.style) {
                dO(nO);
                const OO = kO + 2;
                dO(nO.map((yO => ({
                  x: yO.x + OO,
                  y: yO.y + OO,
                  width: yO.width - 2 * OO,
                  height: yO.height - 2 * OO
                }))))
              } else dO(nO);
              OO.restore()
            }(OO, qO, yO)
          }(0, BO.k)(yO, OO);
          for (let LO = 0; LO < xO.length; LO++) {
            const yO = EO.effectImage(xO[LO]);
            yO && (OO.imageSmoothingEnabled = !1, OO.drawImage(yO, 5 + gO * LO, 5, tO, tO))
          }
        }
      }
    }
  },
  40532: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => dO,
      g: () => KO,
      h: () => wO,
      k: () => fO,
      m: () => FO,
      o: () => cO,
      q: () => hO,
      u: () => tO
    });
    var kO = EO(681),
      LO = EO(399),
      zO = EO(2595),
      nO = EO(40538);
    const dO = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      BO = 41;

    function HO(OO) {
      return `bolder ${OO}px 'Jetbrains Mono'`
    }

    function QO(OO) {
      return "object" === typeof OO && null !== OO
    }

    function hO(OO, yO) {
      const EO = "number" === typeof OO ? OO : "string" === typeof OO ? Number(OO.replace("px", "")) : NaN;
      return Number.isFinite(EO) && EO > 0 ? EO : yO
    }

    function VO(OO) {
      return QO(OO) ? OO : void 0
    }

    function tO(OO) {
      const yO = "number" === typeof OO ? kO.B[OO] : OO;
      return "string" === typeof yO && Object.hasOwn(kO.k, yO) ? kO.k[yO] : void 0
    }

    function gO(OO, yO) {
      return "string" === typeof OO ? OO : QO(OO) ? "string" === typeof OO.translationKey ? yO.translate(OO.translationKey, OO.params).map((OO => "string" === typeof OO ? OO : OO.icon)).join("") : "string" === typeof OO.entityName ? yO.shownPlayerName(OO.entityName) : "" : void 0 === OO || null === OO ? "" : String(OO)
    }

    function wO(OO, yO, EO, kO) {
      if (!Array.isArray(OO)) return [];
      const zO = [];
      for (const HO of OO) {
        var nO, BO;
        if (QO(HO) && "chatTag" in HO) {
          zO.push({
            kind: "rank",
            rank: HO
          });
          continue
        }
        if (QO(HO) && "icon" in HO && !("mainRGB" in HO)) {
          const OO = VO(HO.style);
          zO.push({
            kind: "icon",
            icon: String(HO.icon),
            size: hO(null === OO || void 0 === OO ? void 0 : OO.fontSize, dO.DEFAULT_FONT_SIZE),
            colour: (0, LO.Kb)(OO)
          });
          continue
        }
        if (QO(HO) && (0, LO.ob)(HO)) {
          zO.push({
            kind: "text",
            text: "",
            size: yO,
            colour: kO
          });
          continue
        }
        let OO, tO;
        QO(HO) && (0, LO.nb)(HO) ? (OO = EO.keyBindingText(String(HO.action)), tO = VO(HO.style)) : QO(HO) && "str" in HO ? (OO = HO.str, tO = VO(HO.style)) : OO = HO;
        const wO = hO(null === (nO = tO) || void 0 === nO ? void 0 : nO.fontSize, yO),
          bO = null !== (BO = (0, LO.Kb)(tO)) && void 0 !== BO ? BO : kO;
        if (QO(OO) && "string" === typeof OO.translationKey) {
          const yO = EO.translate(OO.translationKey, OO.params);
          if (yO.some((OO => "string" !== typeof OO))) {
            for (const OO of yO) zO.push("string" === typeof OO ? {
              kind: "text",
              text: OO,
              size: wO,
              colour: bO
            } : {
              kind: "icon",
              icon: OO.icon,
              size: wO
            });
            continue
          }
        }
        zO.push({
          kind: "text",
          text: gO(OO, EO),
          size: wO,
          colour: bO
        })
      }
      return zO
    }

    function bO(OO) {
      return void 0 !== OO && "rank" !== OO.kind
    }

    function DO(OO, yO) {
      const EO = bO(OO),
        kO = bO(yO);
      return void 0 === OO && !kO || !EO && void 0 === yO ? 0 : EO !== kO ? .5 * dO.HORIZONTAL_PADDING : 0
    }

    function UO(OO) {
      return "rank" === OO.kind ? dO.DEFAULT_FONT_SIZE : OO.size
    }

    function RO(OO, yO, EO) {
      return "icon" === OO.kind ? OO.size : "rank" === OO.kind ? OO.rank.icon === kO.o ? zO.c + dO.HORIZONTAL_PADDING : function(OO, yO) {
        const EO = yO.rankIcon(OO.rank.icon);
        return EO ? BO * (EO.width / EO.height) : BO
      }(OO, EO) + dO.HORIZONTAL_PADDING : (EO.glyphsShown(OO.text), yO.font = HO(OO.size), yO.measureText(OO.text).width)
    }

    function KO(OO, yO, EO) {
      if (0 === OO.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let kO = 0;
      for (const nO of OO) kO = Math.max(kO, UO(nO));
      const LO = [];
      let zO = DO(void 0, OO[0]);
      for (let nO = 0; nO < OO.length; nO++) {
        const kO = zO;
        zO += RO(OO[nO], yO, EO), zO += DO(OO[nO], OO[nO + 1]), LO.push({
          x: kO,
          width: zO - kO
        })
      }
      return {
        width: zO,
        height: kO + dO.VERTICAL_PADDING,
        sizes: LO
      }
    }

    function cO(OO, yO, EO, kO, LO, zO, nO) {
      yO += DO(void 0, OO[0]);
      for (let dO = 0; dO < OO.length; dO++) {
        const BO = FO(OO[dO], yO, EO, kO, LO, zO, nO);
        yO += 0 === BO ? 0 : BO + DO(OO[dO], OO[dO + 1])
      }
    }

    function FO(OO, yO, EO, LO, QO, hO, VO, tO) {
      var gO;
      if ("icon" === OO.kind) {
        const kO = (0, nO.e)(OO.icon);
        var wO;
        if (kO) return function(OO, yO, EO, kO, LO, zO) {
          const nO = kO / Math.max(OO.width, OO.height);
          GO(zO, new Path2D(OO.path), yO + (kO - OO.width * nO) / 2, EO + (kO - OO.height * nO) / 2, nO, LO, "black")
        }(kO, yO, EO + dO.VERTICAL_PADDING / 2, OO.size, null !== (wO = OO.colour) && void 0 !== wO ? wO : "white", QO), OO.size;
        const LO = hO.iconImage(OO.icon);
        return LO && VO.push({
          image: LO,
          x: yO,
          y: EO + dO.VERTICAL_PADDING / 2,
          size: OO.size
        }), OO.size
      }
      if ("rank" === OO.kind) {
        const nO = null !== tO && void 0 !== tO ? tO : RO(OO, QO, hO);
        return function(OO, yO, EO, LO, nO, dO, HO) {
          var QO, hO;
          const {
            rank: VO
          } = OO;
          if (VO.icon === kO.o) return void(0, zO.k)(dO, yO, EO, LO, nO, ((OO, yO, EO, kO, LO, zO) => {
            GO(dO, OO, yO, EO, kO, LO, zO)
          }));
          dO.fillStyle = VO.mainRGB, dO.fillRect(yO, EO, LO, nO);
          const tO = HO.rankIcon(VO.icon);
          if (!tO) return;
          const gO = BO / tO.height,
            wO = yO + (LO - tO.width * gO) / 2,
            bO = EO + (nO - BO) / 2;
          GO(dO, new Path2D(tO.path), wO, bO, gO, (null === (QO = VO.nameTag) || void 0 === QO ? void 0 : QO.iconRGB) || "white", (null === (hO = VO.nameTag) || void 0 === hO ? void 0 : hO.iconShadowRGB) || "black")
        }(OO, yO, EO, nO, LO, QO, hO), nO
      }
      if (0 === OO.text.length) return 0;
      const bO = HO(OO.size);
      QO.font = bO;
      const DO = null !== tO && void 0 !== tO ? tO : QO.measureText(OO.text).width;
      return function(OO, yO, EO, kO, LO, zO) {
        const nO = dO.TEXT_SHADOW_WIDTH;
        zO.font = kO, zO.fillStyle = "black";
        for (const dO of [-1, 1])
          for (const kO of [-1, 1]) zO.fillText(OO, yO + nO * dO, EO + nO * kO);
        zO.fillStyle = LO, zO.fillText(OO, yO, EO)
      }(OO.text, yO, EO + LO - dO.VERTICAL_PADDING + 5, bO, null !== (gO = OO.colour) && void 0 !== gO ? gO : "white", QO), DO
    }

    function fO(OO, yO) {
      for (const {
          image: EO,
          x: kO,
          y: LO,
          size: zO
        }
        of OO) yO.imageSmoothingEnabled = !1, yO.drawImage(EO, kO, LO, zO, zO)
    }

    function GO(OO, yO, EO, kO, LO, zO, nO) {
      const BO = dO.TEXT_SHADOW_WIDTH;
      for (const dO of [-1, 1])
        for (const zO of [-1, 1]) ZO(OO, yO, EO + BO * dO, kO + BO * zO, LO, nO);
      ZO(OO, yO, EO, kO, LO, zO)
    }

    function ZO(OO, yO, EO, kO, LO, zO) {
      OO.save(), OO.translate(EO, kO), OO.scale(LO, LO), OO.fillStyle = zO, OO.fill(yO), OO.restore()
    }
  },
  40606: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => yy,
      f: () => dy,
      h: () => AO,
      i: () => SO,
      m: () => MO,
      q: () => Oy,
      u: () => Qy,
      x: () => eO,
      y: () => rO
    });
    var kO = EO(7309),
      LO = EO(40645),
      zO = EO(38100),
      nO = EO(5807),
      dO = EO(5805),
      BO = EO(1689),
      HO = EO(40525),
      QO = EO(92),
      hO = EO(1409),
      VO = EO(40543),
      tO = EO(40608),
      gO = EO(404),
      wO = EO(40613);
    const bO = "Jetbrains Mono",
      DO = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      UO = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function RO(OO) {
      return OO.split(",").map((OO => {
        const [yO, EO = yO] = OO.slice(2).split("-");
        return [parseInt(yO, 16), parseInt(EO, 16)]
      }))
    }
    const KO = {
        latin: RO(DO),
        rest: RO(UO)
      },
      cO = new RegExp(`[${KO.rest.map((OO=>{let[yO,EO]=OO;return`\\u{${yO.toString(16)}}-\\u{${EO.toString(16)}}`})).join("")}]`, "u");

    function FO(OO) {
      return yO => {
        console.warn(`[bloxd-wasm-client] the text font's ${OO} file did not load`, yO)
      }
    }
    const fO = ["latin", "rest"];
    const GO = new Set,
      ZO = new Set;
    let vO = !1;
    var JO = EO(40632),
      pO = EO(10993),
      mO = EO(10413),
      jO = EO(10587),
      sO = EO(10704),
      oO = EO(10832),
      iO = EO(10849),
      lO = EO(10861),
      TO = EO(40538);
    const uO = {
        youtube: pO.g,
        "person-military-pointing": mO.f,
        sparkle: jO.f,
        user: sO.g,
        wifi: oO.faWifi,
        wrench: iO.i,
        zap: lO.f,
        ...VO.d
      },
      qO = new Map(Object.entries(uO).map((OO => {
        let [yO, EO] = OO;
        return [yO, (0, TO.d)(EO)]
      })));
    let xO = !1;
    const NO = new Set;
    const IO = 397,
      YO = 1,
      XO = {
        translate: OO => [OO],
        keyBindingText: OO => OO,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let aO = null,
      CO = 0,
      PO = "none";

    function rO() {
      return CO
    }
    const WO = new Set;

    function AO(OO) {
      return WO.add(OO), () => {
        WO.delete(OO)
      }
    }

    function eO() {
      CO++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (GO.clear(), ZO.clear(), vO = !1, PO = "all") : "none" === PO && (PO = "notBoards");
      for (const OO of WO) OO()
    }(0, VO.l)((() => {
      eO(!1)
    })), (0, BO.t)((() => {
      (function() {
        const OO = xO;
        return xO = !1, OO
      })() && eO(!1)
    }));
    const SO = new class {
      constructor(OO) {
        this.loaded = OO, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(bO, `url(${(0,wO.d)()}) format("woff2")`, {
            unicodeRange: DO
          }).load().then((OO => {
            document.fonts.add(OO), this.land("latin")
          }), FO("Latin"));
          const OO = new FontFace(bO, `url(${(0,wO.g)()}) format("woff2")`, {
            unicodeRange: UO,
            display: "swap"
          });
          document.fonts.add(OO), OO.loaded.then((() => {
            this.land("rest")
          }), FO("rest")), this.rest = OO, this.restWanted && OO.load()
        }
        return this.latin
      }
      land(OO) {
        this.landed.add(OO), this.loaded(OO)
      }
      drawsWithout(OO, yO) {
        return !this.landed.has(OO) && ("latin" === OO || cO.test(yO) || yO.includes("\\u"))
      }
      loadRest() {
        var OO;
        this.restWanted || (this.restWanted = !0, null === (OO = this.rest) || void 0 === OO || OO.load())
      }
      async untilLoadedFor(OO) {
        await this.load(), this.loadFor(OO), await document.fonts.load(`16px '${bO}'`, OO).catch((yO => {
          console.warn("[bloxd-wasm-client] the text font did not load for", OO, yO)
        }))
      }
      loadFor(OO) {
        !this.restWanted && cO.test(OO) && this.loadRest()
      }
    }((OO => {
      eO(function(OO) {
        return GO.has(OO)
      }(OO))
    }));

    function MO(OO) {
      Object.assign(XO, OO), XO.loadsFontRest && SO.loadRest(), eO(!1)
    }

    function Oy(OO) {
      if (OO === aO) return;
      const yO = aO;
      aO = OO,
        function(OO) {
          if (vO) return !0;
          const yO = OO.flatMap((OO => null === OO ? [] : [(0, gO.$b)(OO)]));
          for (const EO of ZO)
            for (const OO of yO)
              if (EO.includes(OO)) return !0;
          return !1
        }([yO, OO]) && eO()
    }

    function yy(OO) {
      if ("none" === PO || null === OO) return;
      OO(IO, "all" === PO ? 0 : YO, new Uint8Array(0)) && (PO = "none")
    }
    const Ey = new Map,
      ky = new Map;

    function Ly(OO, yO, EO) {
      var kO;
      const LO = EO ? `${OO}#${EO.join(",")}` : OO,
        zO = Ey.get(LO);
      if (zO) return zO.image;
      const nO = {
        image: null !== (kO = ky.get(LO)) && void 0 !== kO ? kO : null
      };
      return Ey.set(LO, nO), yO().then((async OO => {
        if (null === OO) return null;
        const yO = new Image;
        yO.crossOrigin = "anonymous", yO.src = OO, await yO.decode();
        const kO = await createImageBitmap(yO);
        if (!EO) return kO;
        try {
          return function(OO, yO) {
            let [EO, kO, LO] = yO;
            const zO = (0, HO.d)(OO.width, OO.height),
              {
                canvas: nO
              } = zO;
            return zO.drawImage(OO, 0, 0), zO.globalCompositeOperation = "multiply", zO.fillStyle = `rgb(${EO}, ${kO}, ${LO})`, zO.fillRect(0, 0, nO.width, nO.height), zO.globalCompositeOperation = "destination-in", zO.drawImage(OO, 0, 0), nO
          }(kO, EO)
        } finally {
          kO.close()
        }
      })).then((OO => {
        Ey.get(LO) === nO && ky.delete(LO), OO !== nO.image && (nO.image = OO, eO(!1))
      }), (yO => {
        console.warn(`[bloxd-wasm-client] text icon ${OO} did not load`, yO), Ey.get(LO) === nO && (Ey.delete(LO), ky.delete(LO), null !== nO.image && eO(!1))
      })), nO.image
    }(0, tO.c)((() => {
      ky.clear();
      for (const [OO, {
          image: yO
        }] of Ey) null !== yO && ky.set(OO, yO);
      Ey.clear(), eO(!1)
    }));
    const zy = new Set(kO.d),
      ny = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function dy() {
      (0, JO.f)().catch((() => {}))
    }

    function By(OO) {
      return zy.has(OO) ? Ly(`icon:${OO}`, (async () => {
        var yO, EO;
        return null !== (yO = null === (EO = (0, tO.j)()) || void 0 === EO ? void 0 : EO.textureUrl(OO)) && void 0 !== yO ? yO : (await (0, JO.d)()).ingameIconUrl(OO)
      })) : null
    }
    let Hy = "unasked";
    const Qy = {
      get canSeeRealPlayerNames() {
        return QO.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return QO.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return aO
      },
      shownPlayerName: OO => (0, hO.h)(OO, XO.hiddenNames),
      translate: (OO, yO) => {
        const EO = "object" === typeof yO && null !== yO ? yO : void 0;
        return XO.translate(OO, (0, hO.i)(EO, XO.hiddenNames))
      },
      keyBindingText: OO => XO.keyBindingText(OO),
      socialBadge: OO => XO.socialBadge(OO, XO.hiddenNames),
      iconImage: function(OO) {
        if (zy.has(OO)) return By(OO);
        if ("unasked" === Hy && (Hy = "loading", (0, dO.e)().then((() => {
            Hy = "in", eO(!1)
          }), (OO => {
            Hy = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", OO)
          }))), "in" !== Hy) return null;
        const yO = (0, nO.b)(OO),
          EO = void 0 === yO ? void 0 : (0, zO.itemTypeNameOf)(yO);
        if ("Gun" === EO) return null;
        const kO = (0, dO.b)(OO),
          BO = void 0 !== EO && ny.has(EO);
        if (BO && void 0 === kO) return null;
        const HO = void 0 !== yO && "GrayscaleArmour" === (0, zO.itemTypeOf)(yO) || Object.hasOwn(LO.d, OO),
          QO = null !== kO && void 0 !== kO ? kO : OO;
        return Ly(BO ? `block:${QO}` : `item:${QO}`, (async () => {
          var OO, yO;
          const EO = (0, tO.j)(),
            kO = await (0, JO.f)();
          return null !== (OO = null !== (yO = null === EO || void 0 === EO ? void 0 : EO.textureUrl(QO)) && void 0 !== yO ? yO : kO.itemSpriteUrl(QO)) && void 0 !== OO ? OO : BO ? null : kO.notFoundUrl()
        }), HO ? (0, LO.h)(OO) : void 0)
      },
      effectImage: By,
      rankIcon: function(OO) {
        const yO = qO.get(OO);
        if (yO) return yO;
        const EO = (0, BO.g)(OO, (0, BO.m)(OO));
        if (!EO) return (0, BO.k)("brands") && (0, BO.k)("solid") ? NO.has(OO) || (NO.add(OO), console.warn(`[bloxd-wasm-client] unknown rank icon "${OO}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : xO = !0, null;
        const kO = (0, TO.d)(EO);
        return qO.set(OO, kO), kO
      },
      glyphsShown: OO => {
        SO.loadFor(OO)
      },
      boardDrawn: (OO, yO) => {
        ! function(OO, yO, EO) {
          for (const kO of fO) EO.drawsWithout(kO, OO) && GO.add(kO);
          !yO || vO || ZO.has(OO) || (ZO.add(OO), ZO.size > 64 && (ZO.clear(), vO = !0))
        }(OO, yO, SO)
      }
    }
  },
  40613: (OO, yO, EO) => {
    function kO() {
      return EO(40615)
    }

    function LO() {
      return EO(40623)
    }

    function zO(OO) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(OO)
    }
    EO.d(yO, {
      c: () => zO,
      d: () => kO,
      g: () => LO
    })
  },
  40645: (OO, yO, EO) => {
    function kO(OO) {
      let yO = zO[OO];
      const EO = OO.split(" ");
      if (EO.splice(EO.length - 2, 2), EO.length > 0) {
        const OO = EO.join(" "),
          kO = LO[OO];
        kO && (yO = kO)
      }
      return yO
    }
    EO.d(yO, {
      d: () => zO,
      h: () => kO
    });
    const LO = {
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
      zO = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  7309: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO
    });
    const kO = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  40615: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  40623: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);