export const id = 127;
export const ids = [127, 310];
export const modules = {
  41378: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD,
      f: () => xD
    });
    var kD = FD(6030);
    let sD = null,
      UD = null;

    function xD() {
      return UD ??= FD.e(306).then((() => FD(41180))).then((DD => {
        let {
          ITEM_SPRITES: JD,
          ITEM_SPRITES_WITHOUT_FILE: FD,
          ITEM_FILES_WITHOUT_SPRITE: UD
        } = DD;
        sD = function(DD, JD, FD) {
          const sD = new Set,
            UD = (0, kD.q)(JD);
          let xD = 0;
          for (const [kD, dD] of DD.entries()) kD === UD[xD] ? xD++ : sD.add(dD);
          if ("" !== FD)
            for (const dD of FD.split(kD.l)) sD.add(dD);
          return sD
        }(JD.split(kD.l), FD, UD)
      }), (DD => {
        throw UD = null, DD
      })), UD
    }

    function dD(DD) {
      var JD, FD;
      return null !== (JD = null === (FD = sD) || void 0 === FD ? void 0 : FD.has(DD)) && void 0 !== JD && JD
    }
  },
  41267: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => nD,
      c: () => ZD,
      e: () => VD,
      i: () => bD
    });
    var kD = FD(41276),
      sD = FD(9838),
      UD = FD(9929),
      xD = FD(41285),
      dD = FD(41287),
      uD = FD(41293),
      pD = FD(10280),
      zD = FD(10415),
      jD = FD(41299),
      tD = FD(10605),
      eD = FD(9711),
      yD = FD(10872),
      hD = FD(41306),
      rD = FD(41312),
      GD = FD(10898),
      BD = FD(41316),
      LD = FD(41321),
      SD = FD(424);
    const fD = {
        redTeam: UD.f,
        blueTeam: rD.d,
        greenTeam: LD.f,
        yellowTeam: GD.d,
        cyanTeam: uD.e,
        whiteTeam: eD.faPlus,
        pinkTeam: zD.g,
        grayTeam: jD.d,
        blackTeam: hD.f,
        orangeTeam: BD.g,
        lilacTeam: xD.h,
        purpleTeam: tD.f,
        magentaTeam: dD.i,
        brownTeam: kD.h,
        limeTeam: sD.faBolt,
        lightGrayTeam: pD.c,
        lightBlueTeam: yD.e
      },
      nD = Object.fromEntries(Object.values(fD).map((DD => [qD(DD), DD])));

    function qD(DD) {
      return `team-${DD.iconName}`
    }
    const ID = new Map;
    for (const [TD, iD] of Object.entries(fD)) {
      const DD = qD(iD),
        JD = SD.F[TD];
      JD && ID.set(JD.toLowerCase(), {
        icon: DD,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let cD = !1;
    const CD = new Set;

    function ZD(DD) {
      if (DD !== cD) {
        cD = DD;
        for (const DD of CD) DD()
      }
    }

    function VD(DD) {
      var JD;
      return "string" === typeof DD && cD && null !== (JD = ID.get(DD.toLowerCase())) && void 0 !== JD ? JD : null
    }

    function bD(DD) {
      return CD.add(DD), () => {
        CD.delete(DD)
      }
    }
  },
  41253: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => sD,
      c: () => xD
    });
    var kD = FD(10987);

    function sD(DD) {
      const [JD, FD, , , kD] = DD.icon;
      return {
        width: JD,
        height: FD,
        path: "string" === typeof kD ? kD : kD.join(" ")
      }
    }
    const UD = new Map([
      ["trophy", sD(kD.e)]
    ]);

    function xD(DD) {
      var JD;
      return null !== (JD = UD.get(DD)) && void 0 !== JD ? JD : null
    }
  },
  41343: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => zD,
      g: () => uD,
      k: () => dD,
      n: () => pD
    });
    var kD = FD(2724);
    let sD = null,
      UD = 0;
    const xD = new Set;

    function dD() {
      return sD
    }

    function uD() {
      return UD
    }

    function pD(DD) {
      sD = DD, UD++, (0, kD.d)();
      for (const JD of xD) JD()
    }

    function zD(DD) {
      xD.add(DD)
    }
  },
  41371: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD,
      g: () => dD
    });
    var kD = FD(41378);
    let sD = null,
      UD = null;

    function xD() {
      return sD ??= FD.e(87).then((() => FD(45808))).catch((DD => {
        throw sD = null, DD
      })), sD
    }

    function dD() {
      return UD ??= Promise.all([xD(), (0, kD.f)()]).then((DD => {
        let [JD] = DD;
        return JD
      }), (DD => {
        throw UD = null, DD
      })), UD
    }
  },
  41260: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => fD
    });
    var kD = FD(7582),
      sD = FD(1517),
      UD = FD(702),
      xD = FD(2782),
      dD = FD(41267),
      uD = FD(41248);
    const pD = 10,
      zD = 3,
      jD = 3,
      tD = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      eD = 64,
      yD = 69;

    function hD(DD) {
      return "object" !== typeof DD || null === DD || Array.isArray(DD) ? void 0 : DD
    }
    const rD = new Set(kD.b);

    function GD(DD, JD) {
      return "string" === typeof DD ? (0, uD.p)(DD, JD) : JD
    }

    function BD(DD) {
      return GD(DD.width, zD)
    }

    function LD(DD, JD) {
      var FD;
      const kD = null !== (FD = DD.applyTo) && void 0 !== FD ? FD : "both";
      return "both" === kD || kD === JD
    }

    function SD(DD) {
      const JD = BD(DD);
      return "glow" === DD.style ? JD * jD : Math.ceil(JD / 2) + 1
    }

    function fD(DD, JD, FD) {
      var kD, zD;
      const fD = null !== (kD = hD(DD.info)) && void 0 !== kD ? kD : {},
        nD = "string" === typeof DD.name ? DD.name : "",
        qD = fD.subtitle;
      if (Array.isArray(fD.content) && 0 === fD.content.length && !(Array.isArray(qD) && qD.length > 0)) return null;
      const ID = "number" === typeof DD.hideNameSeed ? DD.hideNameSeed : null,
        cD = "" === nD || !0 === DD.mesh ? nD : (0, sD.d)(nD, !FD.canSeeRealPlayerNames, ID);
      if (!cD && !fD.content) return null;
      const CD = "string" === typeof DD.colour ? DD.colour : "default",
        ZD = Object.hasOwn(UD.u, CD) ? UD.u[CD] : void 0,
        VD = fD.content ? (0, uD.i)(fD.content, uD.d.DEFAULT_FONT_SIZE, FD, ZD) : [{
          kind: "text",
          text: cD,
          size: uD.d.DEFAULT_FONT_SIZE,
          colour: ZD
        }],
        bD = [],
        TD = "boolean" === typeof DD.player ? DD.player : Array.isArray(DD.ranks),
        iD = TD ? (0, dD.e)(fD.backgroundColor) : null;
      iD && bD.push({
        kind: "rank",
        rank: iD
      });
      for (const sD of Array.isArray(DD.ranks) ? DD.ranks : []) {
        const DD = (0, uD.r)(sD);
        null !== DD && void 0 !== DD && DD.nameTag && DD.visible && bD.push({
          kind: "rank",
          rank: DD
        })
      }
      bD.push(...VD);
      const mD = TD && "" !== nD ? FD.socialBadge(nD) : null;
      null !== mD && bD.push({
        kind: "rank",
        rank: xD.i[mD]
      }), "number" === typeof DD.Dp && bD.push({
        kind: "text",
        text: ` ${DD.Dp}m`,
        size: uD.d.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const KD = qD ? (0, uD.i)(qD, uD.d.DEFAULT_SUBTITLE_FONT_SIZE, FD) : null,
        ED = "string" === typeof fD.backgroundColor ? fD.backgroundColor : "#22283b",
        YD = "string" === typeof fD.subtitleBackgroundColor ? fD.subtitleBackgroundColor : "#1a1e2d",
        MD = hD(fD.healthbar),
        ND = hD(fD.border),
        aD = Array.isArray(DD.effects) ? DD.effects.filter((DD => "string" === typeof DD && rD.has(DD))) : [],
        RD = "number" === typeof DD.health ? Math.max(0, Math.min(1, DD.health)) : null,
        HD = (0, uD.f)(bD, JD, FD),
        oD = (0, uD.f)(null !== KD && void 0 !== KD ? KD : [], JD, FD),
        gD = {
          width: uD.d.EFFECT_ICON_SIZE * aD.length,
          height: aD.length > 0 ? uD.d.EFFECT_ICON_SIZE : 0
        },
        vD = ND && LD(ND, "nametag") ? SD(ND) : 0,
        PD = GD(null === MD || void 0 === MD ? void 0 : MD.height, pD),
        lD = ND && LD(ND, "healthbar") ? SD(ND) : 0,
        OD = "never" === (null !== (zD = null === MD || void 0 === MD ? void 0 : MD.display) && void 0 !== zD ? zD : "onDamage") ? 0 : PD + lD,
        QD = Math.max(gD.height, vD),
        XD = Math.max(uD.d.VERTICAL_PADDING, OD, vD);
      let wD = Math.max(HD.width, oD.width, gD.width);
      if (ND) {
        const DD = SD(ND) + uD.d.HORIZONTAL_PADDING / 2;
        wD = Math.max(wD, Math.max(HD.width, oD.width) + uD.d.HORIZONTAL_PADDING + 2 * DD)
      }
      const WD = HD.height + oD.height + QD + XD,
        AD = HD.width + uD.d.HORIZONTAL_PADDING,
        DJ = oD.width + uD.d.HORIZONTAL_PADDING,
        JJ = Math.max(AD, DJ),
        FJ = (wD - JJ) / 2,
        kJ = Math.max(gD.height, vD);
      return {
        width: wD,
        height: WD,
        draw: DD => {
          const JD = [];
          if (DD.fillStyle = ED, DD.fillRect(FJ, kJ, JJ, HD.height), (0, uD.n)(bD, (wD - AD) / 2 + uD.d.HORIZONTAL_PADDING / 2, kJ, HD.height, DD, FD, JD), KD) {
            const kD = kJ + HD.height;
            DD.fillStyle = YD, DD.fillRect(FJ, kD, JJ, oD.height), (0, uD.n)(KD, (wD - DJ) / 2 + uD.d.HORIZONTAL_PADDING / 2, kD, oD.height, DD, FD, JD)
          }
          let kD = null;
          if (null !== RD) {
            const JD = WD - PD - lD;
            null !== MD && void 0 !== MD && MD.backgroundColour && (DD.fillStyle = MD.backgroundColour, DD.fillRect(FJ, JD, JJ, PD)), DD.fillStyle = function(DD, JD) {
              const FD = null === DD || void 0 === DD ? void 0 : DD.foregroundColour;
              if ("string" === typeof FD) return FD;
              const kD = [...Array.isArray(FD) && FD.length > 0 ? FD : tD].sort(((DD, JD) => DD.healthFraction - JD.healthFraction)),
                sD = kD.find((DD => JD <= DD.healthFraction));
              return (null !== sD && void 0 !== sD ? sD : kD[kD.length - 1]).colour
            }(MD, RD), DD.fillRect(FJ, JD, Math.round(JJ * RD), PD), kD = {
              x: FJ,
              y: JD,
              width: JJ,
              height: PD
            }
          }
          if (ND) {
            const JD = [];
            LD(ND, "nametag") && JD.push({
              x: FJ,
              y: kJ,
              width: JJ,
              height: HD.height + (KD ? oD.height : 0)
            }), kD && LD(ND, "healthbar") && JD.push(kD), JD.length > 0 && function(DD, JD, FD) {
              const kD = BD(JD),
                sD = kD / 2,
                UD = DD => DD.width > 0 && DD.height > 0,
                xD = FD.map((DD => ({
                  x: DD.x + sD,
                  y: DD.y + sD,
                  width: DD.width - kD,
                  height: DD.height - kD
                }))).filter(UD);
              if (0 === xD.length) return;
              const dD = JD => {
                const FD = JD.filter(UD);
                if (0 !== FD.length) {
                  DD.beginPath();
                  for (const JD of FD) DD.rect(JD.x, JD.y, JD.width, JD.height);
                  DD.stroke()
                }
              };
              if (DD.save(), DD.strokeStyle = JD.colour, DD.lineWidth = kD, DD.lineJoin = "round", "glow" === JD.style) DD.shadowColor = JD.colour, DD.shadowBlur = kD * jD, dD(xD), dD(xD);
              else if ("double" === JD.style) {
                dD(xD);
                const DD = kD + 2;
                dD(xD.map((JD => ({
                  x: JD.x + DD,
                  y: JD.y + DD,
                  width: JD.width - 2 * DD,
                  height: JD.height - 2 * DD
                }))))
              } else dD(xD);
              DD.restore()
            }(DD, ND, JD)
          }(0, uD.j)(JD, DD);
          for (let sD = 0; sD < aD.length; sD++) {
            const JD = FD.effectImage(aD[sD]);
            JD && (DD.imageSmoothingEnabled = !1, DD.drawImage(JD, 5 + yD * sD, 5, eD, eD))
          }
        }
      }
    }
  },
  41248: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD,
      f: () => SD,
      i: () => hD,
      j: () => qD,
      m: () => nD,
      n: () => fD,
      p: () => jD,
      r: () => eD
    });
    var kD = FD(702),
      sD = FD(414),
      UD = FD(2852),
      xD = FD(41253);
    const dD = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      uD = 41;

    function pD(DD) {
      return `bolder ${DD}px 'Jetbrains Mono'`
    }

    function zD(DD) {
      return "object" === typeof DD && null !== DD
    }

    function jD(DD, JD) {
      const FD = "number" === typeof DD ? DD : "string" === typeof DD ? Number(DD.replace("px", "")) : NaN;
      return Number.isFinite(FD) && FD > 0 ? FD : JD
    }

    function tD(DD) {
      return zD(DD) ? DD : void 0
    }

    function eD(DD) {
      const JD = "number" === typeof DD ? kD.y[DD] : DD;
      return "string" === typeof JD && Object.hasOwn(kD.j, JD) ? kD.j[JD] : void 0
    }

    function yD(DD, JD) {
      return "string" === typeof DD ? DD : zD(DD) ? "string" === typeof DD.translationKey ? JD.translate(DD.translationKey, DD.params).map((DD => "string" === typeof DD ? DD : DD.icon)).join("") : "string" === typeof DD.entityName ? JD.shownPlayerName(DD.entityName) : "" : void 0 === DD || null === DD ? "" : String(DD)
    }

    function hD(DD, JD, FD, kD) {
      if (!Array.isArray(DD)) return [];
      const UD = [];
      for (const pD of DD) {
        var xD, uD;
        if (zD(pD) && "chatTag" in pD) {
          UD.push({
            kind: "rank",
            rank: pD
          });
          continue
        }
        if (zD(pD) && "icon" in pD && !("mainRGB" in pD)) {
          const DD = tD(pD.style);
          UD.push({
            kind: "icon",
            icon: String(pD.icon),
            size: jD(null === DD || void 0 === DD ? void 0 : DD.fontSize, dD.DEFAULT_FONT_SIZE),
            colour: (0, sD.ec)(DD)
          });
          continue
        }
        if (zD(pD) && (0, sD.xb)(pD)) {
          UD.push({
            kind: "text",
            text: "",
            size: JD,
            colour: kD
          });
          continue
        }
        let DD, eD;
        zD(pD) && (0, sD.ub)(pD) ? (DD = FD.keyBindingText(String(pD.action)), eD = tD(pD.style)) : zD(pD) && "str" in pD ? (DD = pD.str, eD = tD(pD.style)) : DD = pD;
        const hD = jD(null === (xD = eD) || void 0 === xD ? void 0 : xD.fontSize, JD),
          rD = null !== (uD = (0, sD.ec)(eD)) && void 0 !== uD ? uD : kD;
        if (zD(DD) && "string" === typeof DD.translationKey) {
          const JD = FD.translate(DD.translationKey, DD.params);
          if (JD.some((DD => "string" !== typeof DD))) {
            for (const DD of JD) UD.push("string" === typeof DD ? {
              kind: "text",
              text: DD,
              size: hD,
              colour: rD
            } : {
              kind: "icon",
              icon: DD.icon,
              size: hD
            });
            continue
          }
        }
        UD.push({
          kind: "text",
          text: yD(DD, FD),
          size: hD,
          colour: rD
        })
      }
      return UD
    }

    function rD(DD) {
      return void 0 !== DD && "rank" !== DD.kind
    }

    function GD(DD, JD) {
      const FD = rD(DD),
        kD = rD(JD);
      return void 0 === DD && !kD || !FD && void 0 === JD ? 0 : FD !== kD ? .5 * dD.HORIZONTAL_PADDING : 0
    }

    function BD(DD) {
      return "rank" === DD.kind ? dD.DEFAULT_FONT_SIZE : DD.size
    }

    function LD(DD, JD, FD) {
      return "icon" === DD.kind ? DD.size : "rank" === DD.kind ? DD.rank.icon === kD.m ? UD.b + dD.HORIZONTAL_PADDING : function(DD, JD) {
        const FD = JD.rankIcon(DD.rank.icon);
        return FD ? uD * (FD.width / FD.height) : uD
      }(DD, FD) + dD.HORIZONTAL_PADDING : (FD.glyphsShown(DD.text), JD.font = pD(DD.size), JD.measureText(DD.text).width)
    }

    function SD(DD, JD, FD) {
      if (0 === DD.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let kD = 0;
      for (const xD of DD) kD = Math.max(kD, BD(xD));
      const sD = [];
      let UD = GD(void 0, DD[0]);
      for (let xD = 0; xD < DD.length; xD++) {
        const kD = UD;
        UD += LD(DD[xD], JD, FD), UD += GD(DD[xD], DD[xD + 1]), sD.push({
          x: kD,
          width: UD - kD
        })
      }
      return {
        width: UD,
        height: kD + dD.VERTICAL_PADDING,
        sizes: sD
      }
    }

    function fD(DD, JD, FD, kD, sD, UD, xD) {
      JD += GD(void 0, DD[0]);
      for (let dD = 0; dD < DD.length; dD++) {
        const uD = nD(DD[dD], JD, FD, kD, sD, UD, xD);
        JD += 0 === uD ? 0 : uD + GD(DD[dD], DD[dD + 1])
      }
    }

    function nD(DD, JD, FD, sD, zD, jD, tD, eD) {
      var yD;
      if ("icon" === DD.kind) {
        const kD = (0, xD.c)(DD.icon);
        var hD;
        if (kD) return function(DD, JD, FD, kD, sD, UD) {
          const xD = kD / Math.max(DD.width, DD.height);
          ID(UD, new Path2D(DD.path), JD + (kD - DD.width * xD) / 2, FD + (kD - DD.height * xD) / 2, xD, sD, "black")
        }(kD, JD, FD + dD.VERTICAL_PADDING / 2, DD.size, null !== (hD = DD.colour) && void 0 !== hD ? hD : "white", zD), DD.size;
        const sD = jD.iconImage(DD.icon);
        return sD && tD.push({
          image: sD,
          x: JD,
          y: FD + dD.VERTICAL_PADDING / 2,
          size: DD.size
        }), DD.size
      }
      if ("rank" === DD.kind) {
        const xD = null !== eD && void 0 !== eD ? eD : LD(DD, zD, jD);
        return function(DD, JD, FD, sD, xD, dD, pD) {
          var zD, jD;
          const {
            rank: tD
          } = DD;
          if (tD.icon === kD.m) return void(0, UD.g)(dD, JD, FD, sD, xD, ((DD, JD, FD, kD, sD, UD) => {
            ID(dD, DD, JD, FD, kD, sD, UD)
          }));
          dD.fillStyle = tD.mainRGB, dD.fillRect(JD, FD, sD, xD);
          const eD = pD.rankIcon(tD.icon);
          if (!eD) return;
          const yD = uD / eD.height,
            hD = JD + (sD - eD.width * yD) / 2,
            rD = FD + (xD - uD) / 2;
          ID(dD, new Path2D(eD.path), hD, rD, yD, (null === (zD = tD.nameTag) || void 0 === zD ? void 0 : zD.iconRGB) || "white", (null === (jD = tD.nameTag) || void 0 === jD ? void 0 : jD.iconShadowRGB) || "black")
        }(DD, JD, FD, xD, sD, zD, jD), xD
      }
      if (0 === DD.text.length) return 0;
      const rD = pD(DD.size);
      zD.font = rD;
      const GD = null !== eD && void 0 !== eD ? eD : zD.measureText(DD.text).width;
      return function(DD, JD, FD, kD, sD, UD) {
        const xD = dD.TEXT_SHADOW_WIDTH;
        UD.font = kD, UD.fillStyle = "black";
        for (const dD of [-1, 1])
          for (const kD of [-1, 1]) UD.fillText(DD, JD + xD * dD, FD + xD * kD);
        UD.fillStyle = sD, UD.fillText(DD, JD, FD)
      }(DD.text, JD, FD + sD - dD.VERTICAL_PADDING + 5, rD, null !== (yD = DD.colour) && void 0 !== yD ? yD : "white", zD), GD
    }

    function qD(DD, JD) {
      for (const {
          image: FD,
          x: kD,
          y: sD,
          size: UD
        }
        of DD) JD.imageSmoothingEnabled = !1, JD.drawImage(FD, kD, sD, UD, UD)
    }

    function ID(DD, JD, FD, kD, sD, UD, xD) {
      const uD = dD.TEXT_SHADOW_WIDTH;
      for (const dD of [-1, 1])
        for (const UD of [-1, 1]) cD(DD, JD, FD + uD * dD, kD + uD * UD, sD, xD);
      cD(DD, JD, FD, kD, sD, UD)
    }

    function cD(DD, JD, FD, kD, sD, UD) {
      DD.save(), DD.translate(FD, kD), DD.scale(sD, sD), DD.fillStyle = UD, DD.fill(JD), DD.restore()
    }
  },
  41337: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => JJ,
      f: () => dJ,
      g: () => XD,
      k: () => WD,
      m: () => AD,
      o: () => DJ,
      s: () => zJ,
      u: () => wD,
      v: () => OD
    });
    var kD = FD(7582),
      sD = FD(41385),
      UD = FD(38742),
      xD = FD(6027),
      dD = FD(6025),
      uD = FD(1810),
      pD = FD(41240),
      zD = FD(105),
      jD = FD(1508),
      tD = FD(41267),
      eD = FD(41343),
      yD = FD(424),
      hD = FD(41351);
    const rD = "Jetbrains Mono",
      GD = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      BD = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function LD(DD) {
      return DD.split(",").map((DD => {
        const [JD, FD = JD] = DD.slice(2).split("-");
        return [parseInt(JD, 16), parseInt(FD, 16)]
      }))
    }
    const SD = {
        latin: LD(GD),
        rest: LD(BD)
      },
      fD = new RegExp(`[${SD.rest.map((DD=>{let[JD,FD]=DD;return`\\u{${JD.toString(16)}}-\\u{${FD.toString(16)}}`})).join("")}]`, "u");

    function nD(DD) {
      return JD => {
        console.warn(`[bloxd-wasm-client] the text font's ${DD} file did not load`, JD)
      }
    }
    const qD = ["latin", "rest"];
    const ID = new Set,
      cD = new Set;
    let CD = !1;
    var ZD = FD(41371),
      VD = FD(11316),
      bD = FD(10688),
      TD = FD(10885),
      iD = FD(11017),
      mD = FD(11148),
      KD = FD(11162),
      ED = FD(11178),
      YD = FD(41253);
    const MD = {
        youtube: VD.d,
        "person-military-pointing": bD.f,
        sparkle: TD.e,
        user: iD.d,
        wifi: mD.faWifi,
        wrench: KD.i,
        zap: ED.h,
        ...tD.b
      },
      ND = new Map(Object.entries(MD).map((DD => {
        let [JD, FD] = DD;
        return [JD, (0, YD.b)(FD)]
      })));
    let aD = !1;
    const RD = new Set;
    const HD = 397,
      oD = 1,
      gD = {
        translate: DD => [DD],
        keyBindingText: DD => DD,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let vD = null,
      PD = 0,
      lD = "none";

    function OD() {
      return PD
    }
    const QD = new Set;

    function XD(DD) {
      return QD.add(DD), () => {
        QD.delete(DD)
      }
    }

    function wD() {
      PD++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (ID.clear(), cD.clear(), CD = !1, lD = "all") : "none" === lD && (lD = "notBoards");
      for (const DD of QD) DD()
    }(0, tD.i)((() => {
      wD(!1)
    })), (0, uD.o)((() => {
      (function() {
        const DD = aD;
        return aD = !1, DD
      })() && wD(!1)
    }));
    const WD = new class {
      constructor(DD) {
        this.loaded = DD, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(rD, `url(${(0,hD.i)()}) format("woff2")`, {
            unicodeRange: GD
          }).load().then((DD => {
            document.fonts.add(DD), this.land("latin")
          }), nD("Latin"));
          const DD = new FontFace(rD, `url(${(0,hD.m)()}) format("woff2")`, {
            unicodeRange: BD,
            display: "swap"
          });
          document.fonts.add(DD), DD.loaded.then((() => {
            this.land("rest")
          }), nD("rest")), this.rest = DD, this.restWanted && DD.load()
        }
        return this.latin
      }
      land(DD) {
        this.landed.add(DD), this.loaded(DD)
      }
      drawsWithout(DD, JD) {
        return !this.landed.has(DD) && ("latin" === DD || fD.test(JD) || JD.includes("\\u"))
      }
      loadRest() {
        var DD;
        this.restWanted || (this.restWanted = !0, null === (DD = this.rest) || void 0 === DD || DD.load())
      }
      async untilLoadedFor(DD) {
        await this.load(), this.loadFor(DD), await document.fonts.load(`16px '${rD}'`, DD).catch((JD => {
          console.warn("[bloxd-wasm-client] the text font did not load for", DD, JD)
        }))
      }
      loadFor(DD) {
        !this.restWanted && fD.test(DD) && this.loadRest()
      }
    }((DD => {
      wD(function(DD) {
        return ID.has(DD)
      }(DD))
    }));

    function AD(DD) {
      Object.assign(gD, DD), gD.loadsFontRest && WD.loadRest(), wD(!1)
    }

    function DJ(DD) {
      if (DD === vD) return;
      const JD = vD;
      vD = DD,
        function(DD) {
          if (CD) return !0;
          const JD = DD.flatMap((DD => null === DD ? [] : [(0, yD.Dc)(DD)]));
          for (const FD of cD)
            for (const DD of JD)
              if (FD.includes(DD)) return !0;
          return !1
        }([JD, DD]) && wD()
    }

    function JJ(DD) {
      if ("none" === lD || null === DD) return;
      DD(HD, "all" === lD ? 0 : oD, new Uint8Array(0)) && (lD = "none")
    }
    const FJ = new Map,
      kJ = new Map;

    function sJ(DD, JD, FD) {
      var kD;
      const sD = FD ? `${DD}#${FD.join(",")}` : DD,
        UD = FJ.get(sD);
      if (UD) return UD.image;
      const xD = {
        image: null !== (kD = kJ.get(sD)) && void 0 !== kD ? kD : null
      };
      return FJ.set(sD, xD), JD().then((async DD => {
        if (null === DD) return null;
        const JD = new Image;
        JD.crossOrigin = "anonymous", JD.src = DD, await JD.decode();
        const kD = await createImageBitmap(JD);
        if (!FD) return kD;
        try {
          return function(DD, JD) {
            let [FD, kD, sD] = JD;
            const UD = (0, pD.f)(DD.width, DD.height),
              {
                canvas: xD
              } = UD;
            return UD.drawImage(DD, 0, 0), UD.globalCompositeOperation = "multiply", UD.fillStyle = `rgb(${FD}, ${kD}, ${sD})`, UD.fillRect(0, 0, xD.width, xD.height), UD.globalCompositeOperation = "destination-in", UD.drawImage(DD, 0, 0), xD
          }(kD, FD)
        } finally {
          kD.close()
        }
      })).then((DD => {
        FJ.get(sD) === xD && kJ.delete(sD), DD !== xD.image && (xD.image = DD, wD(!1))
      }), (JD => {
        console.warn(`[bloxd-wasm-client] text icon ${DD} did not load`, JD), FJ.get(sD) === xD && (FJ.delete(sD), kJ.delete(sD), null !== xD.image && wD(!1))
      })), xD.image
    }(0, eD.e)((() => {
      kJ.clear();
      for (const [DD, {
          image: JD
        }] of FJ) null !== JD && kJ.set(DD, JD);
      FJ.clear(), wD(!1)
    }));
    const UJ = new Set(kD.b),
      xJ = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function dJ() {
      (0, ZD.g)().catch((() => {}))
    }

    function uJ(DD) {
      return UJ.has(DD) ? sJ(`icon:${DD}`, (async () => {
        var JD, FD;
        return null !== (JD = null === (FD = (0, eD.k)()) || void 0 === FD ? void 0 : FD.textureUrl(DD)) && void 0 !== JD ? JD : (await (0, ZD.c)()).ingameIconUrl(DD)
      })) : null
    }
    let pJ = "unasked";
    const zJ = {
      get canSeeRealPlayerNames() {
        return zD.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return zD.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return vD
      },
      shownPlayerName: DD => (0, jD.f)(DD, gD.hiddenNames),
      translate: (DD, JD) => {
        const FD = "object" === typeof JD && null !== JD ? JD : void 0;
        return gD.translate(DD, (0, jD.h)(FD, gD.hiddenNames))
      },
      keyBindingText: DD => gD.keyBindingText(DD),
      socialBadge: DD => gD.socialBadge(DD, gD.hiddenNames),
      iconImage: function(DD) {
        if (UJ.has(DD)) return uJ(DD);
        if ("unasked" === pJ && (pJ = "loading", (0, dD.d)().then((() => {
            pJ = "in", wD(!1)
          }), (DD => {
            pJ = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", DD)
          }))), "in" !== pJ) return null;
        const JD = (0, xD.e)(DD),
          FD = void 0 === JD ? void 0 : (0, UD.itemTypeNameOf)(JD);
        if ("Gun" === FD) return null;
        const kD = (0, dD.c)(DD),
          uD = void 0 !== FD && xJ.has(FD);
        if (uD && void 0 === kD) return null;
        const pD = void 0 !== JD && "GrayscaleArmour" === (0, UD.itemTypeOf)(JD) || Object.hasOwn(sD.e, DD),
          zD = null !== kD && void 0 !== kD ? kD : DD;
        return sJ(uD ? `block:${zD}` : `item:${zD}`, (async () => {
          var DD, JD;
          const FD = (0, eD.k)(),
            kD = await (0, ZD.g)();
          return null !== (DD = null !== (JD = null === FD || void 0 === FD ? void 0 : FD.textureUrl(zD)) && void 0 !== JD ? JD : kD.itemSpriteUrl(zD)) && void 0 !== DD ? DD : uD ? null : kD.notFoundUrl()
        }), pD ? (0, sD.h)(DD) : void 0)
      },
      effectImage: uJ,
      rankIcon: function(DD) {
        const JD = ND.get(DD);
        if (JD) return JD;
        const FD = (0, uD.e)(DD, (0, uD.h)(DD));
        if (!FD) return (0, uD.f)("brands") && (0, uD.f)("solid") ? RD.has(DD) || (RD.add(DD), console.warn(`[bloxd-wasm-client] unknown rank icon "${DD}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : aD = !0, null;
        const kD = (0, YD.b)(FD);
        return ND.set(DD, kD), kD
      },
      glyphsShown: DD => {
        WD.loadFor(DD)
      },
      boardDrawn: (DD, JD) => {
        ! function(DD, JD, FD) {
          for (const kD of qD) FD.drawsWithout(kD, DD) && ID.add(kD);
          !JD || CD || cD.has(DD) || (cD.add(DD), cD.size > 64 && (cD.clear(), CD = !0))
        }(DD, JD, WD)
      }
    }
  },
  41351: (DD, JD, FD) => {
    function kD() {
      return FD(41357)
    }

    function sD() {
      return FD(41363)
    }

    function UD(DD) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(DD)
    }
    FD.d(JD, {
      e: () => UD,
      i: () => kD,
      m: () => sD
    })
  },
  41385: (DD, JD, FD) => {
    function kD(DD) {
      let JD = UD[DD];
      const FD = DD.split(" ");
      if (FD.splice(FD.length - 2, 2), FD.length > 0) {
        const DD = FD.join(" "),
          kD = sD[DD];
        kD && (JD = kD)
      }
      return JD
    }
    FD.d(JD, {
      e: () => UD,
      h: () => kD
    });
    const sD = {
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
      UD = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  7582: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => kD
    });
    const kD = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  41357: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41363: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);