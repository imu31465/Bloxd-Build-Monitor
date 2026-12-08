export const id = 274;
export const ids = [274];
export const modules = {
  39649: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => GP,
      g: () => SP
    });
    var AP = RP(5448);
    let fP = null,
      sP = null;

    function SP() {
      return sP ??= RP.e(271).then((() => RP(39467))).then((PP => {
        let {
          ITEM_SPRITES: JP,
          ITEM_SPRITES_WITHOUT_FILE: RP,
          ITEM_FILES_WITHOUT_SPRITE: sP
        } = PP;
        fP = function(PP, JP, RP) {
          const fP = new Set,
            sP = (0, AP.y)(JP);
          let SP = 0;
          for (const [AP, GP] of PP.entries()) AP === sP[SP] ? SP++ : fP.add(GP);
          if ("" !== RP)
            for (const GP of RP.split(AP.t)) fP.add(GP);
          return fP
        }(JP.split(AP.t), RP, sP)
      }), (PP => {
        throw sP = null, PP
      })), sP
    }

    function GP(PP) {
      var JP, RP;
      return null !== (JP = null === (RP = fP) || void 0 === RP ? void 0 : RP.has(PP)) && void 0 !== JP && JP
    }
  },
  39530: (PP, JP, RP) => {
    function AP(PP, JP, RP) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(PP, JP).getContext("2d", RP);
      const AP = document.createElement("canvas");
      return AP.width = PP, AP.height = JP, AP.getContext("2d", RP)
    }

    function fP(PP, JP) {
      return PP.getContext("2d", JP)
    }
    RP.d(JP, {
      b: () => fP,
      d: () => AP
    })
  },
  39556: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => DP,
      e: () => iP,
      f: () => WP,
      h: () => mP
    });
    var AP = RP(39559),
      fP = RP(9042),
      sP = RP(9134),
      SP = RP(39566),
      GP = RP(39570),
      lP = RP(39575),
      wP = RP(9485),
      IP = RP(9619),
      gP = RP(39580),
      jP = RP(9816),
      vP = RP(8883),
      yP = RP(10064),
      zP = RP(39582),
      pP = RP(39589),
      xP = RP(10091),
      LP = RP(39594),
      HP = RP(39597),
      ZP = RP(457);
    const nP = {
        redTeam: sP.d,
        blueTeam: pP.e,
        greenTeam: HP.d,
        yellowTeam: xP.g,
        cyanTeam: lP.d,
        whiteTeam: vP.faPlus,
        pinkTeam: IP.f,
        grayTeam: gP.f,
        blackTeam: zP.e,
        orangeTeam: LP.g,
        lilacTeam: SP.f,
        purpleTeam: jP.g,
        magentaTeam: GP.f,
        brownTeam: AP.e,
        limeTeam: fP.faBolt,
        lightGrayTeam: wP.i,
        lightBlueTeam: yP.f
      },
      DP = Object.fromEntries(Object.values(nP).map((PP => [TP(PP), PP])));

    function TP(PP) {
      return `team-${PP.iconName}`
    }
    const hP = new Map;
    for (const [OP, rP] of Object.entries(nP)) {
      const PP = TP(rP),
        JP = ZP.M[OP];
      JP && hP.set(JP.toLowerCase(), {
        icon: PP,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let aP = !1;
    const YP = new Set;

    function iP(PP) {
      if (PP !== aP) {
        aP = PP;
        for (const PP of YP) PP()
      }
    }

    function WP(PP) {
      var JP;
      return "string" === typeof PP && aP && null !== (JP = hP.get(PP.toLowerCase())) && void 0 !== JP ? JP : null
    }

    function mP(PP) {
      return YP.add(PP), () => {
        YP.delete(PP)
      }
    }
  },
  39545: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP,
      i: () => SP
    });
    var AP = RP(10187);

    function fP(PP) {
      const [JP, RP, , , AP] = PP.icon;
      return {
        width: JP,
        height: RP,
        path: "string" === typeof AP ? AP : AP.join(" ")
      }
    }
    const sP = new Map([
      ["trophy", fP(AP.e)]
    ]);

    function SP(PP) {
      var JP;
      return null !== (JP = sP.get(PP)) && void 0 !== JP ? JP : null
    }
  },
  39617: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => IP,
      i: () => lP,
      k: () => GP,
      o: () => wP
    });
    var AP = RP(2419);
    let fP = null,
      sP = 0;
    const SP = new Set;

    function GP() {
      return fP
    }

    function lP() {
      return sP
    }

    function wP(PP) {
      fP = PP, sP++, (0, AP.d)();
      for (const JP of SP) JP()
    }

    function IP(PP) {
      SP.add(PP)
    }
  },
  39640: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => SP,
      h: () => GP
    });
    var AP = RP(39649);
    let fP = null,
      sP = null;

    function SP() {
      return fP ??= RP.e(83).then((() => RP(45717))).catch((PP => {
        throw fP = null, PP
      })), fP
    }

    function GP() {
      return sP ??= Promise.all([SP(), (0, AP.g)()]).then((PP => {
        let [JP] = PP;
        return JP
      }), (PP => {
        throw sP = null, PP
      })), sP
    }
  },
  39550: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => nP
    });
    var AP = RP(6105),
      fP = RP(1509),
      sP = RP(752),
      SP = RP(2472),
      GP = RP(39556),
      lP = RP(39541);
    const wP = 10,
      IP = 3,
      gP = 3,
      jP = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      vP = 64,
      yP = 69;

    function zP(PP) {
      return "object" !== typeof PP || null === PP || Array.isArray(PP) ? void 0 : PP
    }
    const pP = new Set(AP.d);

    function xP(PP, JP) {
      return "string" === typeof PP ? (0, lP.o)(PP, JP) : JP
    }

    function LP(PP) {
      return xP(PP.width, IP)
    }

    function HP(PP, JP) {
      var RP;
      const AP = null !== (RP = PP.applyTo) && void 0 !== RP ? RP : "both";
      return "both" === AP || AP === JP
    }

    function ZP(PP) {
      const JP = LP(PP);
      return "glow" === PP.style ? JP * gP : Math.ceil(JP / 2) + 1
    }

    function nP(PP, JP, RP) {
      var AP, IP;
      const nP = null !== (AP = zP(PP.info)) && void 0 !== AP ? AP : {},
        DP = "string" === typeof PP.name ? PP.name : "",
        TP = nP.subtitle;
      if (Array.isArray(nP.content) && 0 === nP.content.length && !(Array.isArray(TP) && TP.length > 0)) return null;
      const hP = "number" === typeof PP.hideNameSeed ? PP.hideNameSeed : null,
        aP = "" === DP || !0 === PP.mesh ? DP : (0, fP.c)(DP, !RP.canSeeRealPlayerNames, hP);
      if (!aP && !nP.content) return null;
      const YP = "string" === typeof PP.colour ? PP.colour : "default",
        iP = Object.hasOwn(sP.r, YP) ? sP.r[YP] : void 0,
        WP = nP.content ? (0, lP.f)(nP.content, lP.c.DEFAULT_FONT_SIZE, RP, iP) : [{
          kind: "text",
          text: aP,
          size: lP.c.DEFAULT_FONT_SIZE,
          colour: iP
        }],
        mP = [],
        OP = "boolean" === typeof PP.player ? PP.player : Array.isArray(PP.ranks),
        rP = OP ? (0, GP.f)(nP.backgroundColor) : null;
      rP && mP.push({
        kind: "rank",
        rank: rP
      });
      for (const fP of Array.isArray(PP.ranks) ? PP.ranks : []) {
        const PP = (0, lP.s)(fP);
        null !== PP && void 0 !== PP && PP.nameTag && PP.visible && mP.push({
          kind: "rank",
          rank: PP
        })
      }
      mP.push(...WP);
      const XP = OP && "" !== DP ? RP.socialBadge(DP) : null;
      null !== XP && mP.push({
        kind: "rank",
        rank: SP.i[XP]
      }), "number" === typeof PP.qS && mP.push({
        kind: "text",
        text: ` ${PP.qS}m`,
        size: lP.c.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const oP = TP ? (0, lP.f)(TP, lP.c.DEFAULT_SUBTITLE_FONT_SIZE, RP) : null,
        NP = "string" === typeof nP.backgroundColor ? nP.backgroundColor : "#22283b",
        cP = "string" === typeof nP.subtitleBackgroundColor ? nP.subtitleBackgroundColor : "#1a1e2d",
        FP = zP(nP.healthbar),
        kP = zP(nP.border),
        qP = Array.isArray(PP.effects) ? PP.effects.filter((PP => "string" === typeof PP && pP.has(PP))) : [],
        eP = "number" === typeof PP.health ? Math.max(0, Math.min(1, PP.health)) : null,
        dP = (0, lP.d)(mP, JP, RP),
        KP = (0, lP.d)(null !== oP && void 0 !== oP ? oP : [], JP, RP),
        BP = {
          width: lP.c.EFFECT_ICON_SIZE * qP.length,
          height: qP.length > 0 ? lP.c.EFFECT_ICON_SIZE : 0
        },
        QP = kP && HP(kP, "nametag") ? ZP(kP) : 0,
        CP = xP(null === FP || void 0 === FP ? void 0 : FP.height, wP),
        MP = kP && HP(kP, "healthbar") ? ZP(kP) : 0,
        UP = "never" === (null !== (IP = null === FP || void 0 === FP ? void 0 : FP.display) && void 0 !== IP ? IP : "onDamage") ? 0 : CP + MP,
        tP = Math.max(BP.height, QP),
        bP = Math.max(lP.c.VERTICAL_PADDING, UP, QP);
      let VP = Math.max(dP.width, KP.width, BP.width);
      if (kP) {
        const PP = ZP(kP) + lP.c.HORIZONTAL_PADDING / 2;
        VP = Math.max(VP, Math.max(dP.width, KP.width) + lP.c.HORIZONTAL_PADDING + 2 * PP)
      }
      const EP = dP.height + KP.height + tP + bP,
        uP = dP.width + lP.c.HORIZONTAL_PADDING,
        PJ = KP.width + lP.c.HORIZONTAL_PADDING,
        JJ = Math.max(uP, PJ),
        RJ = (VP - JJ) / 2,
        AJ = Math.max(BP.height, QP);
      return {
        width: VP,
        height: EP,
        draw: PP => {
          const JP = [];
          if (PP.fillStyle = NP, PP.fillRect(RJ, AJ, JJ, dP.height), (0, lP.m)(mP, (VP - uP) / 2 + lP.c.HORIZONTAL_PADDING / 2, AJ, dP.height, PP, RP, JP), oP) {
            const AP = AJ + dP.height;
            PP.fillStyle = cP, PP.fillRect(RJ, AP, JJ, KP.height), (0, lP.m)(oP, (VP - PJ) / 2 + lP.c.HORIZONTAL_PADDING / 2, AP, KP.height, PP, RP, JP)
          }
          let AP = null;
          if (null !== eP) {
            const JP = EP - CP - MP;
            null !== FP && void 0 !== FP && FP.backgroundColour && (PP.fillStyle = FP.backgroundColour, PP.fillRect(RJ, JP, JJ, CP)), PP.fillStyle = function(PP, JP) {
              const RP = null === PP || void 0 === PP ? void 0 : PP.foregroundColour;
              if ("string" === typeof RP) return RP;
              const AP = [...Array.isArray(RP) && RP.length > 0 ? RP : jP].sort(((PP, JP) => PP.healthFraction - JP.healthFraction)),
                fP = AP.find((PP => JP <= PP.healthFraction));
              return (null !== fP && void 0 !== fP ? fP : AP[AP.length - 1]).colour
            }(FP, eP), PP.fillRect(RJ, JP, Math.round(JJ * eP), CP), AP = {
              x: RJ,
              y: JP,
              width: JJ,
              height: CP
            }
          }
          if (kP) {
            const JP = [];
            HP(kP, "nametag") && JP.push({
              x: RJ,
              y: AJ,
              width: JJ,
              height: dP.height + (oP ? KP.height : 0)
            }), AP && HP(kP, "healthbar") && JP.push(AP), JP.length > 0 && function(PP, JP, RP) {
              const AP = LP(JP),
                fP = AP / 2,
                sP = PP => PP.width > 0 && PP.height > 0,
                SP = RP.map((PP => ({
                  x: PP.x + fP,
                  y: PP.y + fP,
                  width: PP.width - AP,
                  height: PP.height - AP
                }))).filter(sP);
              if (0 === SP.length) return;
              const GP = JP => {
                const RP = JP.filter(sP);
                if (0 !== RP.length) {
                  PP.beginPath();
                  for (const JP of RP) PP.rect(JP.x, JP.y, JP.width, JP.height);
                  PP.stroke()
                }
              };
              if (PP.save(), PP.strokeStyle = JP.colour, PP.lineWidth = AP, PP.lineJoin = "round", "glow" === JP.style) PP.shadowColor = JP.colour, PP.shadowBlur = AP * gP, GP(SP), GP(SP);
              else if ("double" === JP.style) {
                GP(SP);
                const PP = AP + 2;
                GP(SP.map((JP => ({
                  x: JP.x + PP,
                  y: JP.y + PP,
                  width: JP.width - 2 * PP,
                  height: JP.height - 2 * PP
                }))))
              } else GP(SP);
              PP.restore()
            }(PP, kP, JP)
          }(0, lP.h)(JP, PP);
          for (let fP = 0; fP < qP.length; fP++) {
            const JP = RP.effectImage(qP[fP]);
            JP && (PP.imageSmoothingEnabled = !1, PP.drawImage(JP, 5 + yP * fP, 5, vP, vP))
          }
        }
      }
    }
  },
  39541: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP,
      d: () => ZP,
      f: () => zP,
      h: () => TP,
      i: () => DP,
      m: () => nP,
      o: () => gP,
      s: () => vP
    });
    var AP = RP(752),
      fP = RP(445),
      sP = RP(2571),
      SP = RP(39545);
    const GP = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      lP = 41;

    function wP(PP) {
      return `bolder ${PP}px 'Jetbrains Mono'`
    }

    function IP(PP) {
      return "object" === typeof PP && null !== PP
    }

    function gP(PP, JP) {
      const RP = "number" === typeof PP ? PP : "string" === typeof PP ? Number(PP.replace("px", "")) : NaN;
      return Number.isFinite(RP) && RP > 0 ? RP : JP
    }

    function jP(PP) {
      return IP(PP) ? PP : void 0
    }

    function vP(PP) {
      const JP = "number" === typeof PP ? AP.t[PP] : PP;
      return "string" === typeof JP && Object.hasOwn(AP.f, JP) ? AP.f[JP] : void 0
    }

    function yP(PP, JP) {
      return "string" === typeof PP ? PP : IP(PP) ? "string" === typeof PP.translationKey ? JP.translate(PP.translationKey, PP.params).map((PP => "string" === typeof PP ? PP : PP.icon)).join("") : "string" === typeof PP.entityName ? JP.shownPlayerName(PP.entityName) : "" : void 0 === PP || null === PP ? "" : String(PP)
    }

    function zP(PP, JP, RP, AP) {
      if (!Array.isArray(PP)) return [];
      const sP = [];
      for (const wP of PP) {
        var SP, lP;
        if (IP(wP) && "chatTag" in wP) {
          sP.push({
            kind: "rank",
            rank: wP
          });
          continue
        }
        if (IP(wP) && "icon" in wP && !("mainRGB" in wP)) {
          const PP = jP(wP.style);
          sP.push({
            kind: "icon",
            icon: String(wP.icon),
            size: gP(null === PP || void 0 === PP ? void 0 : PP.fontSize, GP.DEFAULT_FONT_SIZE),
            colour: (0, fP.ic)(PP)
          });
          continue
        }
        if (IP(wP) && (0, fP.Ib)(wP)) {
          sP.push({
            kind: "text",
            text: "",
            size: JP,
            colour: AP
          });
          continue
        }
        let PP, vP;
        IP(wP) && (0, fP.Gb)(wP) ? (PP = RP.keyBindingText(String(wP.action)), vP = jP(wP.style)) : IP(wP) && "str" in wP ? (PP = wP.str, vP = jP(wP.style)) : PP = wP;
        const zP = gP(null === (SP = vP) || void 0 === SP ? void 0 : SP.fontSize, JP),
          pP = null !== (lP = (0, fP.ic)(vP)) && void 0 !== lP ? lP : AP;
        if (IP(PP) && "string" === typeof PP.translationKey) {
          const JP = RP.translate(PP.translationKey, PP.params);
          if (JP.some((PP => "string" !== typeof PP))) {
            for (const PP of JP) sP.push("string" === typeof PP ? {
              kind: "text",
              text: PP,
              size: zP,
              colour: pP
            } : {
              kind: "icon",
              icon: PP.icon,
              size: zP
            });
            continue
          }
        }
        sP.push({
          kind: "text",
          text: yP(PP, RP),
          size: zP,
          colour: pP
        })
      }
      return sP
    }

    function pP(PP) {
      return void 0 !== PP && "rank" !== PP.kind
    }

    function xP(PP, JP) {
      const RP = pP(PP),
        AP = pP(JP);
      return void 0 === PP && !AP || !RP && void 0 === JP ? 0 : RP !== AP ? .5 * GP.HORIZONTAL_PADDING : 0
    }

    function LP(PP) {
      return "rank" === PP.kind ? GP.DEFAULT_FONT_SIZE : PP.size
    }

    function HP(PP, JP, RP) {
      return "icon" === PP.kind ? PP.size : "rank" === PP.kind ? PP.rank.icon === AP.j ? sP.e + GP.HORIZONTAL_PADDING : function(PP, JP) {
        const RP = JP.rankIcon(PP.rank.icon);
        return RP ? lP * (RP.width / RP.height) : lP
      }(PP, RP) + GP.HORIZONTAL_PADDING : (RP.glyphsShown(PP.text), JP.font = wP(PP.size), JP.measureText(PP.text).width)
    }

    function ZP(PP, JP, RP) {
      if (0 === PP.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let AP = 0;
      for (const SP of PP) AP = Math.max(AP, LP(SP));
      const fP = [];
      let sP = xP(void 0, PP[0]);
      for (let SP = 0; SP < PP.length; SP++) {
        const AP = sP;
        sP += HP(PP[SP], JP, RP), sP += xP(PP[SP], PP[SP + 1]), fP.push({
          x: AP,
          width: sP - AP
        })
      }
      return {
        width: sP,
        height: AP + GP.VERTICAL_PADDING,
        sizes: fP
      }
    }

    function nP(PP, JP, RP, AP, fP, sP, SP) {
      JP += xP(void 0, PP[0]);
      for (let GP = 0; GP < PP.length; GP++) {
        const lP = DP(PP[GP], JP, RP, AP, fP, sP, SP);
        JP += 0 === lP ? 0 : lP + xP(PP[GP], PP[GP + 1])
      }
    }

    function DP(PP, JP, RP, fP, IP, gP, jP, vP) {
      var yP;
      if ("icon" === PP.kind) {
        const AP = (0, SP.i)(PP.icon);
        var zP;
        if (AP) return function(PP, JP, RP, AP, fP, sP) {
          const SP = AP / Math.max(PP.width, PP.height);
          hP(sP, new Path2D(PP.path), JP + (AP - PP.width * SP) / 2, RP + (AP - PP.height * SP) / 2, SP, fP, "black")
        }(AP, JP, RP + GP.VERTICAL_PADDING / 2, PP.size, null !== (zP = PP.colour) && void 0 !== zP ? zP : "white", IP), PP.size;
        const fP = gP.iconImage(PP.icon);
        return fP && jP.push({
          image: fP,
          x: JP,
          y: RP + GP.VERTICAL_PADDING / 2,
          size: PP.size
        }), PP.size
      }
      if ("rank" === PP.kind) {
        const SP = null !== vP && void 0 !== vP ? vP : HP(PP, IP, gP);
        return function(PP, JP, RP, fP, SP, GP, wP) {
          var IP, gP;
          const {
            rank: jP
          } = PP;
          if (jP.icon === AP.j) return void(0, sP.g)(GP, JP, RP, fP, SP, ((PP, JP, RP, AP, fP, sP) => {
            hP(GP, PP, JP, RP, AP, fP, sP)
          }));
          GP.fillStyle = jP.mainRGB, GP.fillRect(JP, RP, fP, SP);
          const vP = wP.rankIcon(jP.icon);
          if (!vP) return;
          const yP = lP / vP.height,
            zP = JP + (fP - vP.width * yP) / 2,
            pP = RP + (SP - lP) / 2;
          hP(GP, new Path2D(vP.path), zP, pP, yP, (null === (IP = jP.nameTag) || void 0 === IP ? void 0 : IP.iconRGB) || "white", (null === (gP = jP.nameTag) || void 0 === gP ? void 0 : gP.iconShadowRGB) || "black")
        }(PP, JP, RP, SP, fP, IP, gP), SP
      }
      if (0 === PP.text.length) return 0;
      const pP = wP(PP.size);
      IP.font = pP;
      const xP = null !== vP && void 0 !== vP ? vP : IP.measureText(PP.text).width;
      return function(PP, JP, RP, AP, fP, sP) {
        const SP = GP.TEXT_SHADOW_WIDTH;
        sP.font = AP, sP.fillStyle = "black";
        for (const GP of [-1, 1])
          for (const AP of [-1, 1]) sP.fillText(PP, JP + SP * GP, RP + SP * AP);
        sP.fillStyle = fP, sP.fillText(PP, JP, RP)
      }(PP.text, JP, RP + fP - GP.VERTICAL_PADDING + 5, pP, null !== (yP = PP.colour) && void 0 !== yP ? yP : "white", IP), xP
    }

    function TP(PP, JP) {
      for (const {
          image: RP,
          x: AP,
          y: fP,
          size: sP
        }
        of PP) JP.imageSmoothingEnabled = !1, JP.drawImage(RP, AP, fP, sP, sP)
    }

    function hP(PP, JP, RP, AP, fP, sP, SP) {
      const lP = GP.TEXT_SHADOW_WIDTH;
      for (const GP of [-1, 1])
        for (const sP of [-1, 1]) aP(PP, JP, RP + lP * GP, AP + lP * sP, fP, SP);
      aP(PP, JP, RP, AP, fP, sP)
    }

    function aP(PP, JP, RP, AP, fP, sP) {
      PP.save(), PP.translate(RP, AP), PP.scale(fP, fP), PP.fillStyle = sP, PP.fill(JP), PP.restore()
    }
  },
  39608: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => JJ,
      f: () => GJ,
      h: () => bP,
      l: () => EP,
      n: () => uP,
      r: () => PJ,
      s: () => IJ,
      w: () => VP,
      y: () => UP
    });
    var AP = RP(6105),
      fP = RP(6131),
      sP = RP(37124),
      SP = RP(5441),
      GP = RP(5436),
      lP = RP(1719),
      wP = RP(39530),
      IP = RP(115),
      gP = RP(1500),
      jP = RP(39556),
      vP = RP(39617),
      yP = RP(457),
      zP = RP(39624);
    const pP = "Jetbrains Mono",
      xP = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      LP = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function HP(PP) {
      return PP.split(",").map((PP => {
        const [JP, RP = JP] = PP.slice(2).split("-");
        return [parseInt(JP, 16), parseInt(RP, 16)]
      }))
    }
    const ZP = {
        latin: HP(xP),
        rest: HP(LP)
      },
      nP = new RegExp(`[${ZP.rest.map((PP=>{let[JP,RP]=PP;return`\\u{${JP.toString(16)}}-\\u{${RP.toString(16)}}`})).join("")}]`, "u");

    function DP(PP) {
      return JP => {
        console.warn(`[bloxd-wasm-client] the text font's ${PP} file did not load`, JP)
      }
    }
    const TP = ["latin", "rest"];
    const hP = new Set,
      aP = new Set;
    let YP = !1;
    var iP = RP(39640),
      WP = RP(10487),
      mP = RP(9894),
      OP = RP(10080),
      rP = RP(10214),
      XP = RP(10326),
      oP = RP(10346),
      NP = RP(10361),
      cP = RP(39545);
    const FP = {
        youtube: WP.d,
        "person-military-pointing": mP.e,
        sparkle: OP.h,
        user: rP.e,
        wifi: XP.faWifi,
        wrench: oP.f,
        zap: NP.e,
        ...jP.b
      },
      kP = new Map(Object.entries(FP).map((PP => {
        let [JP, RP] = PP;
        return [JP, (0, cP.e)(RP)]
      })));
    let qP = !1;
    const eP = new Set;
    const dP = 397,
      KP = 1,
      BP = {
        translate: PP => [PP],
        keyBindingText: PP => PP,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let QP = null,
      CP = 0,
      MP = "none";

    function UP() {
      return CP
    }
    const tP = new Set;

    function bP(PP) {
      return tP.add(PP), () => {
        tP.delete(PP)
      }
    }

    function VP() {
      CP++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (hP.clear(), aP.clear(), YP = !1, MP = "all") : "none" === MP && (MP = "notBoards");
      for (const PP of tP) PP()
    }(0, jP.h)((() => {
      VP(!1)
    })), (0, lP.w)((() => {
      (function() {
        const PP = qP;
        return qP = !1, PP
      })() && VP(!1)
    }));
    const EP = new class {
      constructor(PP) {
        this.loaded = PP, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(pP, `url(${(0,zP.e)()}) format("woff2")`, {
            unicodeRange: xP
          }).load().then((PP => {
            document.fonts.add(PP), this.land("latin")
          }), DP("Latin"));
          const PP = new FontFace(pP, `url(${(0,zP.g)()}) format("woff2")`, {
            unicodeRange: LP,
            display: "swap"
          });
          document.fonts.add(PP), PP.loaded.then((() => {
            this.land("rest")
          }), DP("rest")), this.rest = PP, this.restWanted && PP.load()
        }
        return this.latin
      }
      land(PP) {
        this.landed.add(PP), this.loaded(PP)
      }
      drawsWithout(PP, JP) {
        return !this.landed.has(PP) && ("latin" === PP || nP.test(JP) || JP.includes("\\u"))
      }
      loadRest() {
        var PP;
        this.restWanted || (this.restWanted = !0, null === (PP = this.rest) || void 0 === PP || PP.load())
      }
      async untilLoadedFor(PP) {
        await this.load(), this.loadFor(PP), await document.fonts.load(`16px '${pP}'`, PP).catch((JP => {
          console.warn("[bloxd-wasm-client] the text font did not load for", PP, JP)
        }))
      }
      loadFor(PP) {
        !this.restWanted && nP.test(PP) && this.loadRest()
      }
    }((PP => {
      VP(function(PP) {
        return hP.has(PP)
      }(PP))
    }));

    function uP(PP) {
      Object.assign(BP, PP), BP.loadsFontRest && EP.loadRest(), VP(!1)
    }

    function PJ(PP) {
      if (PP === QP) return;
      const JP = QP;
      QP = PP,
        function(PP) {
          if (YP) return !0;
          const JP = PP.flatMap((PP => null === PP ? [] : [(0, yP.Lc)(PP)]));
          for (const RP of aP)
            for (const PP of JP)
              if (RP.includes(PP)) return !0;
          return !1
        }([JP, PP]) && VP()
    }

    function JJ(PP) {
      if ("none" === MP || null === PP) return;
      PP(dP, "all" === MP ? 0 : KP, new Uint8Array(0)) && (MP = "none")
    }
    const RJ = new Map,
      AJ = new Map;

    function fJ(PP, JP, RP) {
      var AP;
      const fP = RP ? `${PP}#${RP.join(",")}` : PP,
        sP = RJ.get(fP);
      if (sP) return sP.image;
      const SP = {
        image: null !== (AP = AJ.get(fP)) && void 0 !== AP ? AP : null
      };
      return RJ.set(fP, SP), JP().then((async PP => {
        if (null === PP) return null;
        const JP = new Image;
        JP.crossOrigin = "anonymous", JP.src = PP, await JP.decode();
        const AP = await createImageBitmap(JP);
        if (!RP) return AP;
        try {
          return function(PP, JP) {
            let [RP, AP, fP] = JP;
            const sP = (0, wP.d)(PP.width, PP.height),
              {
                canvas: SP
              } = sP;
            return sP.drawImage(PP, 0, 0), sP.globalCompositeOperation = "multiply", sP.fillStyle = `rgb(${RP}, ${AP}, ${fP})`, sP.fillRect(0, 0, SP.width, SP.height), sP.globalCompositeOperation = "destination-in", sP.drawImage(PP, 0, 0), SP
          }(AP, RP)
        } finally {
          AP.close()
        }
      })).then((PP => {
        RJ.get(fP) === SP && AJ.delete(fP), PP !== SP.image && (SP.image = PP, VP(!1))
      }), (JP => {
        console.warn(`[bloxd-wasm-client] text icon ${PP} did not load`, JP), RJ.get(fP) === SP && (RJ.delete(fP), AJ.delete(fP), null !== SP.image && VP(!1))
      })), SP.image
    }(0, vP.e)((() => {
      AJ.clear();
      for (const [PP, {
          image: JP
        }] of RJ) null !== JP && AJ.set(PP, JP);
      RJ.clear(), VP(!1)
    }));
    const sJ = new Set(AP.d),
      SJ = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function GJ() {
      (0, iP.h)().catch((() => {}))
    }

    function lJ(PP) {
      return sJ.has(PP) ? fJ(`icon:${PP}`, (async () => {
        var JP, RP;
        return null !== (JP = null === (RP = (0, vP.k)()) || void 0 === RP ? void 0 : RP.textureUrl(PP)) && void 0 !== JP ? JP : (await (0, iP.e)()).ingameIconUrl(PP)
      })) : null
    }
    let wJ = "unasked";
    const IJ = {
      get canSeeRealPlayerNames() {
        return IP.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return IP.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return QP
      },
      shownPlayerName: PP => (0, gP.h)(PP, BP.hiddenNames),
      translate: (PP, JP) => {
        const RP = "object" === typeof JP && null !== JP ? JP : void 0;
        return BP.translate(PP, (0, gP.i)(RP, BP.hiddenNames))
      },
      keyBindingText: PP => BP.keyBindingText(PP),
      socialBadge: PP => BP.socialBadge(PP, BP.hiddenNames),
      iconImage: function(PP) {
        if (sJ.has(PP)) return lJ(PP);
        if ("unasked" === wJ && (wJ = "loading", (0, GP.f)().then((() => {
            wJ = "in", VP(!1)
          }), (PP => {
            wJ = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", PP)
          }))), "in" !== wJ) return null;
        const JP = (0, SP.b)(PP),
          RP = void 0 === JP ? void 0 : (0, sP.itemTypeNameOf)(JP);
        if ("Gun" === RP) return null;
        const AP = (0, GP.b)(PP),
          lP = void 0 !== RP && SJ.has(RP);
        if (lP && void 0 === AP) return null;
        const wP = void 0 !== JP && "GrayscaleArmour" === (0, sP.itemTypeOf)(JP) || Object.hasOwn(fP.b, PP),
          IP = null !== AP && void 0 !== AP ? AP : PP;
        return fJ(lP ? `block:${IP}` : `item:${IP}`, (async () => {
          var PP, JP;
          const RP = (0, vP.k)(),
            AP = await (0, iP.h)();
          return null !== (PP = null !== (JP = null === RP || void 0 === RP ? void 0 : RP.textureUrl(IP)) && void 0 !== JP ? JP : AP.itemSpriteUrl(IP)) && void 0 !== PP ? PP : lP ? null : AP.notFoundUrl()
        }), wP ? (0, fP.f)(PP) : void 0)
      },
      effectImage: lJ,
      rankIcon: function(PP) {
        const JP = kP.get(PP);
        if (JP) return JP;
        const RP = (0, lP.g)(PP, (0, lP.n)(PP));
        if (!RP) return (0, lP.j)("brands") && (0, lP.j)("solid") ? eP.has(PP) || (eP.add(PP), console.warn(`[bloxd-wasm-client] unknown rank icon "${PP}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : qP = !0, null;
        const AP = (0, cP.e)(RP);
        return kP.set(PP, AP), AP
      },
      glyphsShown: PP => {
        EP.loadFor(PP)
      },
      boardDrawn: (PP, JP) => {
        ! function(PP, JP, RP) {
          for (const AP of TP) RP.drawsWithout(AP, PP) && hP.add(AP);
          !JP || YP || aP.has(PP) || (aP.add(PP), aP.size > 64 && (aP.clear(), YP = !0))
        }(PP, JP, EP)
      }
    }
  },
  39624: (PP, JP, RP) => {
    function AP() {
      return RP(39632)
    }

    function fP() {
      return RP(39636)
    }

    function sP(PP) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(PP)
    }
    RP.d(JP, {
      d: () => sP,
      e: () => AP,
      g: () => fP
    })
  },
  39632: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39636: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);