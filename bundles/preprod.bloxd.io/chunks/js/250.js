export const id = 250;
export const ids = [250];
export const modules = {
  38148: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC,
      e: () => AC
    });
    var oC = lC(4747);
    let aC = null,
      PC = null;

    function AC() {
      return PC ??= lC.e(248).then((() => lC(38025))).then((CC => {
        let {
          ITEM_SPRITES: DC,
          ITEM_SPRITES_WITHOUT_FILE: lC,
          ITEM_FILES_WITHOUT_SPRITE: PC
        } = CC;
        aC = function(CC, DC, lC) {
          const aC = new Set,
            PC = (0, oC.x)(DC);
          let AC = 0;
          for (const [oC, KC] of CC.entries()) oC === PC[AC] ? AC++ : aC.add(KC);
          if ("" !== lC)
            for (const KC of lC.split(oC.r)) aC.add(KC);
          return aC
        }(DC.split(oC.r), lC, PC)
      }), (CC => {
        throw PC = null, CC
      })), PC
    }

    function KC(CC) {
      var DC, lC;
      return null !== (DC = null === (lC = aC) || void 0 === lC ? void 0 : lC.has(CC)) && void 0 !== DC && DC
    }
  },
  38135: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => bC,
      i: () => LC,
      j: () => KC,
      n: () => vC
    });
    var oC = lC(2223);
    let aC = null,
      PC = 0;
    const AC = new Set;

    function KC() {
      return aC
    }

    function LC() {
      return PC
    }

    function vC(CC) {
      aC = CC, PC++, (0, oC.d)();
      for (const DC of AC) DC()
    }

    function bC(CC) {
      AC.add(CC)
    }
  },
  38142: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => AC,
      i: () => KC
    });
    var oC = lC(38148);
    let aC = null,
      PC = null;

    function AC() {
      return aC ??= lC.e(75).then((() => lC(43540))).catch((CC => {
        throw aC = null, CC
      })), aC
    }

    function KC() {
      return PC ??= Promise.all([AC(), (0, oC.e)()]).then((CC => {
        let [DC] = CC;
        return DC
      }), (CC => {
        throw PC = null, CC
      })), PC
    }
  },
  38072: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => nC
    });
    var oC = lC(5516),
      aC = lC(1404),
      PC = lC(682),
      AC = lC(2336),
      KC = lC(38076),
      LC = lC(38064);
    const vC = 10,
      bC = 3,
      cC = 3,
      hC = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      kC = 64,
      QC = 69,
      rC = {
        icon: AC.b,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "#f38ab6",
          iconShadowRGB: "black"
        },
        visible: !0
      };

    function yC(CC) {
      return "object" !== typeof CC || null === CC || Array.isArray(CC) ? void 0 : CC
    }
    const iC = new Set(oC.e);

    function XC(CC, DC) {
      return "string" === typeof CC ? (0, LC.l)(CC, DC) : DC
    }

    function RC(CC) {
      return XC(CC.width, bC)
    }

    function EC(CC, DC) {
      var lC;
      const oC = null !== (lC = CC.applyTo) && void 0 !== lC ? lC : "both";
      return "both" === oC || oC === DC
    }

    function xC(CC) {
      const DC = RC(CC);
      return "glow" === CC.style ? DC * cC : Math.ceil(DC / 2) + 1
    }

    function nC(CC, DC, lC) {
      var oC, AC;
      const bC = null !== (oC = yC(CC.info)) && void 0 !== oC ? oC : {},
        nC = "string" === typeof CC.name ? CC.name : "",
        wC = bC.subtitle;
      if (Array.isArray(bC.content) && 0 === bC.content.length && !(Array.isArray(wC) && wC.length > 0)) return null;
      const uC = "number" === typeof CC.hideNameSeed ? CC.hideNameSeed : null,
        jC = "" === nC || !0 === CC.mesh ? nC : (0, aC.d)(nC, !lC.canSeeRealPlayerNames, uC);
      if (!jC && !bC.content) return null;
      const SC = "string" === typeof CC.colour ? CC.colour : "default",
        BC = Object.hasOwn(PC.l, SC) ? PC.l[SC] : void 0,
        sC = bC.content ? (0, LC.g)(bC.content, LC.c.DEFAULT_FONT_SIZE, lC, BC) : [{
          kind: "text",
          text: jC,
          size: LC.c.DEFAULT_FONT_SIZE,
          colour: BC
        }],
        ZC = [],
        UC = "boolean" === typeof CC.player ? CC.player : Array.isArray(CC.ranks),
        TC = UC ? (0, KC.i)(bC.backgroundColor) : null;
      TC && ZC.push({
        kind: "rank",
        rank: TC
      });
      for (const aC of Array.isArray(CC.ranks) ? CC.ranks : []) {
        const CC = (0, LC.p)(aC);
        null !== CC && void 0 !== CC && CC.nameTag && CC.visible && ZC.push({
          kind: "rank",
          rank: CC
        })
      }
      ZC.push(...sC), UC && "" !== nC && lC.isFriend(nC) && ZC.push({
        kind: "rank",
        rank: rC
      }), "number" === typeof CC.rL && ZC.push({
        kind: "text",
        text: ` ${CC.rL}m`,
        size: LC.c.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const dC = wC ? (0, LC.g)(wC, LC.c.DEFAULT_SUBTITLE_FONT_SIZE, lC) : null,
        MC = "string" === typeof bC.backgroundColor ? bC.backgroundColor : "#22283b",
        IC = "string" === typeof bC.subtitleBackgroundColor ? bC.subtitleBackgroundColor : "#1a1e2d",
        eC = yC(bC.healthbar),
        qC = yC(bC.border),
        tC = Array.isArray(CC.effects) ? CC.effects.filter((CC => "string" === typeof CC && iC.has(CC))) : [],
        FC = "number" === typeof CC.health ? Math.max(0, Math.min(1, CC.health)) : null,
        JC = (0, LC.e)(ZC, DC, lC),
        OC = (0, LC.e)(null !== dC && void 0 !== dC ? dC : [], DC, lC),
        VC = {
          width: LC.c.EFFECT_ICON_SIZE * tC.length,
          height: tC.length > 0 ? LC.c.EFFECT_ICON_SIZE : 0
        },
        HC = qC && EC(qC, "nametag") ? xC(qC) : 0,
        WC = XC(null === eC || void 0 === eC ? void 0 : eC.height, vC),
        mC = qC && EC(qC, "healthbar") ? xC(qC) : 0,
        fC = "never" === (null !== (AC = null === eC || void 0 === eC ? void 0 : eC.display) && void 0 !== AC ? AC : "onDamage") ? 0 : WC + mC,
        GC = Math.max(VC.height, HC),
        gC = Math.max(LC.c.VERTICAL_PADDING, fC, HC);
      let zC = Math.max(JC.width, OC.width, VC.width);
      if (qC) {
        const CC = xC(qC) + LC.c.HORIZONTAL_PADDING / 2;
        zC = Math.max(zC, Math.max(JC.width, OC.width) + LC.c.HORIZONTAL_PADDING + 2 * CC)
      }
      const YC = JC.height + OC.height + GC + gC,
        NC = JC.width + LC.c.HORIZONTAL_PADDING,
        pC = OC.width + LC.c.HORIZONTAL_PADDING,
        CD = Math.max(NC, pC),
        DD = (zC - CD) / 2,
        lD = Math.max(VC.height, HC);
      return {
        width: zC,
        height: YC,
        draw: CC => {
          const DC = [];
          if (CC.fillStyle = MC, CC.fillRect(DD, lD, CD, JC.height), (0, LC.k)(ZC, (zC - NC) / 2 + LC.c.HORIZONTAL_PADDING / 2, lD, JC.height, CC, lC, DC), dC) {
            const oC = lD + JC.height;
            CC.fillStyle = IC, CC.fillRect(DD, oC, CD, OC.height), (0, LC.k)(dC, (zC - pC) / 2 + LC.c.HORIZONTAL_PADDING / 2, oC, OC.height, CC, lC, DC)
          }
          let oC = null;
          if (null !== FC) {
            const DC = YC - WC - mC;
            null !== eC && void 0 !== eC && eC.backgroundColour && (CC.fillStyle = eC.backgroundColour, CC.fillRect(DD, DC, CD, WC)), CC.fillStyle = function(CC, DC) {
              const lC = null === CC || void 0 === CC ? void 0 : CC.foregroundColour;
              if ("string" === typeof lC) return lC;
              const oC = [...Array.isArray(lC) && lC.length > 0 ? lC : hC].sort(((CC, DC) => CC.healthFraction - DC.healthFraction)),
                aC = oC.find((CC => DC <= CC.healthFraction));
              return (null !== aC && void 0 !== aC ? aC : oC[oC.length - 1]).colour
            }(eC, FC), CC.fillRect(DD, DC, Math.round(CD * FC), WC), oC = {
              x: DD,
              y: DC,
              width: CD,
              height: WC
            }
          }
          if (qC) {
            const DC = [];
            EC(qC, "nametag") && DC.push({
              x: DD,
              y: lD,
              width: CD,
              height: JC.height + (dC ? OC.height : 0)
            }), oC && EC(qC, "healthbar") && DC.push(oC), DC.length > 0 && function(CC, DC, lC) {
              const oC = RC(DC),
                aC = oC / 2,
                PC = CC => CC.width > 0 && CC.height > 0,
                AC = lC.map((CC => ({
                  x: CC.x + aC,
                  y: CC.y + aC,
                  width: CC.width - oC,
                  height: CC.height - oC
                }))).filter(PC);
              if (0 === AC.length) return;
              const KC = DC => {
                const lC = DC.filter(PC);
                if (0 !== lC.length) {
                  CC.beginPath();
                  for (const DC of lC) CC.rect(DC.x, DC.y, DC.width, DC.height);
                  CC.stroke()
                }
              };
              if (CC.save(), CC.strokeStyle = DC.colour, CC.lineWidth = oC, CC.lineJoin = "round", "glow" === DC.style) CC.shadowColor = DC.colour, CC.shadowBlur = oC * cC, KC(AC), KC(AC);
              else if ("double" === DC.style) {
                KC(AC);
                const CC = oC + 2;
                KC(AC.map((DC => ({
                  x: DC.x + CC,
                  y: DC.y + CC,
                  width: DC.width - 2 * CC,
                  height: DC.height - 2 * CC
                }))))
              } else KC(AC);
              CC.restore()
            }(CC, qC, DC)
          }(0, LC.i)(DC, CC);
          for (let aC = 0; aC < tC.length; aC++) {
            const DC = lC.effectImage(tC[aC]);
            DC && (CC.imageSmoothingEnabled = !1, CC.drawImage(DC, 5 + QC * aC, 5, kC, kC))
          }
        }
      }
    }
  },
  38064: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      e: () => XC,
      g: () => kC,
      i: () => xC,
      j: () => EC,
      k: () => RC,
      l: () => vC,
      p: () => cC
    });
    var oC = lC(682),
      aC = lC(368);
    const PC = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      AC = 41;

    function KC(CC) {
      return `bolder ${CC}px 'Jetbrains Mono'`
    }

    function LC(CC) {
      return "object" === typeof CC && null !== CC
    }

    function vC(CC, DC) {
      const lC = "number" === typeof CC ? CC : "string" === typeof CC ? Number(CC.replace("px", "")) : NaN;
      return Number.isFinite(lC) && lC > 0 ? lC : DC
    }

    function bC(CC) {
      return LC(CC) ? CC : void 0
    }

    function cC(CC) {
      const DC = "number" === typeof CC ? oC.p[CC] : CC;
      return "string" === typeof DC && Object.hasOwn(oC.e, DC) ? oC.e[DC] : void 0
    }

    function hC(CC, DC) {
      return "string" === typeof CC ? CC : LC(CC) ? "string" === typeof CC.translationKey ? DC.translate(CC.translationKey, CC.params).map((CC => "string" === typeof CC ? CC : CC.icon)).join("") : "string" === typeof CC.entityName ? DC.shownPlayerName(CC.entityName) : "" : void 0 === CC || null === CC ? "" : String(CC)
    }

    function kC(CC, DC, lC, oC) {
      if (!Array.isArray(CC)) return [];
      const AC = [];
      for (const QC of CC) {
        var KC, cC;
        if (LC(QC) && "chatTag" in QC) {
          AC.push({
            kind: "rank",
            rank: QC
          });
          continue
        }
        if (LC(QC) && "icon" in QC && !("mainRGB" in QC)) {
          var kC;
          AC.push({
            kind: "icon",
            icon: String(QC.icon),
            size: vC(null === (kC = bC(QC.style)) || void 0 === kC ? void 0 : kC.fontSize, PC.DEFAULT_FONT_SIZE)
          });
          continue
        }
        if (LC(QC) && (0, aC.vb)(QC)) {
          AC.push({
            kind: "text",
            text: "",
            size: DC,
            colour: oC
          });
          continue
        }
        let CC, rC;
        LC(QC) && (0, aC.ub)(QC) ? (CC = lC.keyBindingText(String(QC.action)), rC = bC(QC.style)) : LC(QC) && "str" in QC ? (CC = QC.str, rC = bC(QC.style)) : CC = QC;
        const yC = vC(null === (KC = rC) || void 0 === KC ? void 0 : KC.fontSize, DC),
          iC = null !== (cC = (0, aC.Zb)(rC)) && void 0 !== cC ? cC : oC;
        if (LC(CC) && "string" === typeof CC.translationKey) {
          const DC = lC.translate(CC.translationKey, CC.params);
          if (DC.some((CC => "string" !== typeof CC))) {
            for (const CC of DC) AC.push("string" === typeof CC ? {
              kind: "text",
              text: CC,
              size: yC,
              colour: iC
            } : {
              kind: "icon",
              icon: CC.icon,
              size: yC
            });
            continue
          }
        }
        AC.push({
          kind: "text",
          text: hC(CC, lC),
          size: yC,
          colour: iC
        })
      }
      return AC
    }

    function QC(CC) {
      return void 0 !== CC && "rank" !== CC.kind
    }

    function rC(CC, DC) {
      const lC = QC(CC),
        oC = QC(DC);
      return void 0 === CC && !oC || !lC && void 0 === DC ? 0 : lC !== oC ? .5 * PC.HORIZONTAL_PADDING : 0
    }

    function yC(CC) {
      return "rank" === CC.kind ? PC.DEFAULT_FONT_SIZE : CC.size
    }

    function iC(CC, DC, lC) {
      return "icon" === CC.kind ? CC.size : "rank" === CC.kind ? function(CC, DC) {
        const lC = DC.rankIcon(CC.rank.icon);
        return lC ? AC * (lC.width / lC.height) : AC
      }(CC, lC) + PC.HORIZONTAL_PADDING : (lC.glyphsShown(CC.text), DC.font = KC(CC.size), DC.measureText(CC.text).width)
    }

    function XC(CC, DC, lC) {
      if (0 === CC.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let oC = 0;
      for (const PC of CC) oC = Math.max(oC, yC(PC));
      const aC = [];
      let AC = rC(void 0, CC[0]);
      for (let PC = 0; PC < CC.length; PC++) {
        const oC = AC;
        AC += iC(CC[PC], DC, lC), AC += rC(CC[PC], CC[PC + 1]), aC.push({
          x: oC,
          width: AC - oC
        })
      }
      return {
        width: AC,
        height: oC + PC.VERTICAL_PADDING,
        sizes: aC
      }
    }

    function RC(CC, DC, lC, oC, aC, PC, AC) {
      DC += rC(void 0, CC[0]);
      for (let KC = 0; KC < CC.length; KC++) {
        const LC = EC(CC[KC], DC, lC, oC, aC, PC, AC);
        DC += 0 === LC ? 0 : LC + rC(CC[KC], CC[KC + 1])
      }
    }

    function EC(CC, DC, lC, oC, aC, LC, vC, bC) {
      var cC;
      if ("icon" === CC.kind) {
        const oC = LC.iconImage(CC.icon);
        return oC && vC.push({
          image: oC,
          x: DC,
          y: lC + PC.VERTICAL_PADDING / 2,
          size: CC.size
        }), CC.size
      }
      if ("rank" === CC.kind) {
        const KC = null !== bC && void 0 !== bC ? bC : iC(CC, aC, LC);
        return function(CC, DC, lC, oC, aC, KC, LC) {
          var vC, bC;
          const {
            rank: cC
          } = CC;
          KC.fillStyle = cC.mainRGB, KC.fillRect(DC, lC, oC, aC);
          const hC = LC.rankIcon(cC.icon);
          if (!hC) return;
          const kC = AC / hC.height,
            QC = DC + (oC - hC.width * kC) / 2,
            rC = lC + (aC - AC) / 2,
            yC = new Path2D(hC.path),
            iC = PC.TEXT_SHADOW_WIDTH,
            XC = (null === (vC = cC.nameTag) || void 0 === vC ? void 0 : vC.iconShadowRGB) || "black";
          for (const PC of [-1, 1])
            for (const CC of [-1, 1]) nC(KC, yC, QC + iC * PC, rC + iC * CC, kC, XC);
          nC(KC, yC, QC, rC, kC, (null === (bC = cC.nameTag) || void 0 === bC ? void 0 : bC.iconRGB) || "white")
        }(CC, DC, lC, KC, oC, aC, LC), KC
      }
      if (0 === CC.text.length) return 0;
      const hC = KC(CC.size);
      aC.font = hC;
      const kC = null !== bC && void 0 !== bC ? bC : aC.measureText(CC.text).width;
      return function(CC, DC, lC, oC, aC, AC) {
        const KC = PC.TEXT_SHADOW_WIDTH;
        AC.font = oC, AC.fillStyle = "black";
        for (const PC of [-1, 1])
          for (const oC of [-1, 1]) AC.fillText(CC, DC + KC * PC, lC + KC * oC);
        AC.fillStyle = aC, AC.fillText(CC, DC, lC)
      }(CC.text, DC, lC + oC - PC.VERTICAL_PADDING + 5, hC, null !== (cC = CC.colour) && void 0 !== cC ? cC : "white", aC), kC
    }

    function xC(CC, DC) {
      for (const {
          image: lC,
          x: oC,
          y: aC,
          size: PC
        }
        of CC) DC.imageSmoothingEnabled = !1, DC.drawImage(lC, oC, aC, PC, PC)
    }

    function nC(CC, DC, lC, oC, aC, PC) {
      CC.save(), CC.translate(lC, oC), CC.scale(aC, aC), CC.fillStyle = PC, CC.fill(DC), CC.restore()
    }
  },
  38131: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => gC,
      f: () => DD,
      i: () => HC,
      k: () => mC,
      o: () => fC,
      p: () => GC,
      s: () => aD,
      u: () => WC,
      y: () => OC
    });
    var oC = lC(5516),
      aC = lC(5546),
      PC = lC(35846),
      AC = lC(4738),
      KC = lC(4731),
      LC = lC(1596),
      vC = lC(38051),
      bC = lC(125),
      cC = lC(1396),
      hC = lC(38076),
      kC = lC(38135),
      QC = lC(38142),
      rC = lC(9562),
      yC = lC(8998),
      iC = lC(9152),
      XC = lC(9271),
      RC = lC(9428),
      EC = lC(9442);
    const xC = {
      youtube: rC.g,
      "person-military-pointing": yC.e,
      sparkle: iC.g,
      user: XC.d,
      wrench: RC.d,
      zap: EC.d,
      ...hC.d
    };

    function nC(CC) {
      const [DC, lC, , , oC] = CC.icon;
      return {
        width: DC,
        height: lC,
        path: "string" === typeof oC ? oC : oC.join(" ")
      }
    }
    const wC = new Map(Object.entries(xC).map((CC => {
      let [DC, lC] = CC;
      return [DC, nC(lC)]
    })));
    let uC = !1;
    const jC = new Set;
    var SC = lC(38156);
    const BC = "Jetbrains Mono",
      sC = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      ZC = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function UC(CC) {
      return CC.split(",").map((CC => {
        const [DC, lC = DC] = CC.slice(2).split("-");
        return [parseInt(DC, 16), parseInt(lC, 16)]
      }))
    }
    const TC = {
        latin: UC(sC),
        rest: UC(ZC)
      },
      dC = new RegExp(`[${TC.rest.map((CC=>{let[DC,lC]=CC;return`\\u{${DC.toString(16)}}-\\u{${lC.toString(16)}}`})).join("")}]`, "u");

    function MC(CC) {
      return DC => {
        console.warn(`[bloxd-wasm-client] the text font's ${CC} file did not load`, DC)
      }
    }
    const IC = 397,
      eC = 1,
      qC = {
        translate: CC => [CC],
        keyBindingText: CC => CC,
        isFriend: () => !1,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let tC = null,
      FC = 0,
      JC = "none";

    function OC() {
      return FC
    }
    const VC = new Set;

    function HC(CC) {
      return VC.add(CC), () => {
        VC.delete(CC)
      }
    }

    function WC() {
      FC++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? JC = "all" : "none" === JC && (JC = "notBoards");
      for (const CC of VC) CC()
    }(0, hC.j)((() => {
      WC(!1)
    })), (0, LC.t)((() => {
      (function() {
        const CC = uC;
        return uC = !1, CC
      })() && WC(!1)
    }));
    const mC = new class {
      constructor(CC) {
        this.loaded = CC, this.latin = null, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(BC, `url(${(0,SC.h)()}) format("woff2")`, {
            unicodeRange: sC
          }).load().then((CC => {
            document.fonts.add(CC), this.loaded()
          }), MC("Latin"));
          const CC = new FontFace(BC, `url(${(0,SC.k)()}) format("woff2")`, {
            unicodeRange: ZC,
            display: "swap"
          });
          document.fonts.add(CC), CC.loaded.then((() => {
            this.loaded()
          }), MC("rest")), this.rest = CC, this.restWanted && CC.load()
        }
        return this.latin
      }
      loadRest() {
        var CC;
        this.restWanted || (this.restWanted = !0, null === (CC = this.rest) || void 0 === CC || CC.load())
      }
      async untilLoadedFor(CC) {
        await this.load(), this.loadFor(CC), await document.fonts.load(`16px '${BC}'`, CC).catch((DC => {
          console.warn("[bloxd-wasm-client] the text font did not load for", CC, DC)
        }))
      }
      loadFor(CC) {
        !this.restWanted && dC.test(CC) && this.loadRest()
      }
    }(WC);

    function fC(CC) {
      Object.assign(qC, CC), qC.loadsFontRest && mC.loadRest(), WC(!1)
    }

    function GC(CC) {
      CC !== tC && (tC = CC, WC())
    }

    function gC(CC) {
      if ("none" === JC || null === CC) return;
      CC(IC, "all" === JC ? 0 : eC, new Uint8Array(0)) && (JC = "none")
    }
    const zC = new Map,
      YC = new Map;

    function NC(CC, DC, lC) {
      var oC;
      const aC = lC ? `${CC}#${lC.join(",")}` : CC,
        PC = zC.get(aC);
      if (PC) return PC.image;
      const AC = {
        image: null !== (oC = YC.get(aC)) && void 0 !== oC ? oC : null
      };
      return zC.set(aC, AC), DC().then((async CC => {
        if (null === CC) return null;
        const DC = new Image;
        DC.crossOrigin = "anonymous", DC.src = CC, await DC.decode();
        const oC = await createImageBitmap(DC);
        if (!lC) return oC;
        try {
          return function(CC, DC) {
            let [lC, oC, aC] = DC;
            const PC = (0, vC.g)(CC.width, CC.height),
              {
                canvas: AC
              } = PC;
            return PC.drawImage(CC, 0, 0), PC.globalCompositeOperation = "multiply", PC.fillStyle = `rgb(${lC}, ${oC}, ${aC})`, PC.fillRect(0, 0, AC.width, AC.height), PC.globalCompositeOperation = "destination-in", PC.drawImage(CC, 0, 0), AC
          }(oC, lC)
        } finally {
          oC.close()
        }
      })).then((CC => {
        zC.get(aC) === AC && YC.delete(aC), CC !== AC.image && (AC.image = CC, WC(!1))
      }), (DC => {
        console.warn(`[bloxd-wasm-client] text icon ${CC} did not load`, DC), zC.get(aC) === AC && (zC.delete(aC), YC.delete(aC), null !== AC.image && WC(!1))
      })), AC.image
    }(0, kC.e)((() => {
      YC.clear();
      for (const [CC, {
          image: DC
        }] of zC) null !== DC && YC.set(CC, DC);
      zC.clear(), WC(!1)
    }));
    const pC = new Set(oC.e),
      CD = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function DD() {
      (0, QC.i)().catch((() => {}))
    }

    function lD(CC) {
      return pC.has(CC) ? NC(`icon:${CC}`, (async () => {
        var DC, lC;
        return null !== (DC = null === (lC = (0, kC.j)()) || void 0 === lC ? void 0 : lC.textureUrl(CC)) && void 0 !== DC ? DC : (await (0, QC.e)()).ingameIconUrl(CC)
      })) : null
    }
    let oD = "unasked";
    const aD = {
      get canSeeRealPlayerNames() {
        return bC.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return bC.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return tC
      },
      shownPlayerName: CC => (0, cC.f)(CC, qC.hiddenNames),
      translate: (CC, DC) => {
        const lC = "object" === typeof DC && null !== DC ? DC : void 0;
        return qC.translate(CC, (0, cC.i)(lC, qC.hiddenNames))
      },
      keyBindingText: CC => qC.keyBindingText(CC),
      isFriend: CC => qC.isFriend(CC, qC.hiddenNames),
      iconImage: function(CC) {
        if (pC.has(CC)) return lD(CC);
        if ("unasked" === oD && (oD = "loading", (0, KC.e)().then((() => {
            oD = "in", WC(!1)
          }), (CC => {
            oD = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", CC)
          }))), "in" !== oD) return null;
        const DC = (0, AC.c)(CC),
          lC = void 0 === DC ? void 0 : (0, PC.itemTypeNameOf)(DC);
        if ("Gun" === lC) return null;
        const oC = (0, KC.b)(CC),
          LC = void 0 !== lC && CD.has(lC);
        if (LC && void 0 === oC) return null;
        const vC = void 0 !== DC && "GrayscaleArmour" === (0, PC.itemTypeOf)(DC) || Object.hasOwn(aC.c, CC),
          bC = null !== oC && void 0 !== oC ? oC : CC;
        return NC(LC ? `block:${bC}` : `item:${bC}`, (async () => {
          var CC, DC;
          const lC = (0, kC.j)(),
            oC = await (0, QC.i)();
          return null !== (CC = null !== (DC = null === lC || void 0 === lC ? void 0 : lC.textureUrl(bC)) && void 0 !== DC ? DC : oC.itemSpriteUrl(bC)) && void 0 !== CC ? CC : LC ? null : oC.notFoundUrl()
        }), vC ? (0, aC.f)(CC) : void 0)
      },
      effectImage: lD,
      rankIcon: function(CC) {
        const DC = wC.get(CC);
        if (DC) return DC;
        const lC = (0, LC.e)(CC, (0, LC.j)(CC));
        if (!lC) return (0, LC.g)("brands") && (0, LC.g)("solid") ? jC.has(CC) || (jC.add(CC), console.warn(`[bloxd-wasm-client] unknown rank icon "${CC}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : uC = !0, null;
        const oC = nC(lC);
        return wC.set(CC, oC), oC
      },
      glyphsShown: CC => {
        mC.loadFor(CC)
      }
    }
  },
  38047: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => yC,
      i: () => JC,
      k: () => ZC,
      o: () => dC
    });
    var oC = lC(38126),
      aC = lC(38051),
      PC = lC(38059),
      AC = lC(38064);

    function KC(CC, DC, lC) {
      const oC = "object" === typeof CC && null !== CC ? CC : {},
        aC = function(CC, DC, lC) {
          if (!Array.isArray(CC) || 0 === CC.length) return [];
          const oC = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const KC of (0, AC.g)(CC, AC.c.DEFAULT_FONT_SIZE, lC)) {
            if ("text" !== KC.kind) {
              oC[oC.length - 1].items.push({
                content: KC,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === KC.text.length) continue;
            const CC = oC[oC.length - 1].items.reduce(((CC, DC) => CC + ("text" === DC.content.kind ? (0, PC.b)(DC.content.text) : DC.chars)), 0);
            (0, PC.c)(KC.text, CC).forEach(((CC, DC) => {
              DC > 0 && oC.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), CC.length > 0 && oC[oC.length - 1].items.push({
                content: {
                  ...KC,
                  text: CC
                },
                chars: CC.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let aC = AC.c.VERTICAL_PADDING / 2;
          for (const PC of oC) {
            if (0 === PC.items.length) continue;
            const {
              width: CC,
              height: oC,
              sizes: KC
            } = (0, AC.e)(PC.items.map((CC => CC.content)), DC, lC);
            PC.items.forEach(((CC, DC) => {
              CC.size = KC[DC]
            })), PC.width = CC, PC.height = oC, PC.y = aC, aC += oC + AC.c.LINE_SPACING
          }
          return oC
        }(oC.content, DC, lC);
      let KC = 0,
        LC = AC.c.VERTICAL_PADDING,
        vC = 0;
      for (const PC of aC) {
        KC = Math.max(KC, PC.width + 2 * AC.c.HORIZONTAL_PADDING), LC += PC.height + AC.c.LINE_SPACING;
        for (const CC of PC.items) vC += CC.chars
      }
      const bC = "string" === typeof oC.backgroundColor ? oC.backgroundColor : "#22283b";
      return {
        width: KC,
        height: LC,
        chars: vC,
        draw: (CC, DC) => {
          const oC = [];
          if (CC.fillStyle = bC, CC.fillRect(0, 0, KC, LC), null === DC)
            for (const PC of aC) PC.items.length > 0 && (0, AC.k)(PC.items.map((CC => CC.content)), 0, PC.y, PC.height, CC, lC, oC);
          else {
            let PC = 0;
            for (const KC of aC)
              for (const aC of KC.items) {
                if (PC >= DC) break;
                const LC = "text" === aC.content.kind ? {
                  ...aC.content,
                  text: aC.content.text.substring(0, DC - PC)
                } : aC.content;
                (0, AC.j)(LC, aC.size.x, KC.y, KC.height, CC, lC, oC, aC.size.width), PC += aC.chars
              }
          }(0, AC.i)(oC, CC)
        }
      }
    }
    var LC = lC(38072),
      vC = lC(38121);
    const bC = 256,
      cC = 1024,
      hC = {
        width: 1,
        height: 7 / 8
      };
    var kC = lC(38129);
    const QC = {
      leaderboard: ""
    };
    var rC = lC(38131);
    const yC = {
        Nametag: 1,
        MultilineText: 2,
        Board: 3,
        Leaderboard: 4
      },
      iC = 2048,
      XC = 256,
      RC = 10,
      EC = 4,
      xC = 65536,
      nC = new TextDecoder;
    let wC = rC.s,
      uC = -1;
    const jC = new Map,
      SC = new Map;
    let BC = 0;
    const sC = new TextEncoder;

    function ZC(CC, DC) {
      const lC = sC.encode(JSON.stringify(DC)),
        oC = new Uint8Array(lC.length + 1);
      return oC[0] = CC, oC.set(lC, 1), oC
    }
    const UC = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        rL: null,
        hideNameSeed: null
      },
      TC = [ZC(yC.Nametag, UC), ZC(yC.Nametag, {
        ...UC,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), ZC(yC.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...oC.e.map(((CC, DC) => ZC(yC.Board, {
        shared: {
          text: "Ag",
          textSize: DC
        },
        w: 0,
        h: 0
      })))];

    function dC(CC) {
      rC.k.load().then((() => {
        if (CC()) return;
        const DC = (0, aC.g)(1, 1, {
          willReadFrequently: !0
        });
        var lC;
        DC && (lC = DC.canvas, TC.map((CC => JC(CC, lC))))
      }))
    }
    let MC = rC.y;

    function IC() {
      jC.clear(), SC.clear()
    }

    function eC(CC, DC) {
      const lC = CC.get(DC);
      return void 0 !== lC && (CC.delete(DC), CC.set(DC, lC)), lC
    }

    function qC(CC, DC, lC) {
      CC.set(DC, lC), CC.size > XC && CC.delete(CC.keys().next().value)
    }

    function tC(CC, DC, lC) {
      if (CC === yC.Nametag) {
        let CC = eC(jC, DC);
        return void 0 === CC && (CC = (0, LC.d)(JSON.parse(DC), lC, wC), qC(jC, DC, CC)), CC
      }
      if (CC === yC.MultilineText) {
        var aC;
        const CC = JSON.parse(DC),
          oC = JSON.stringify(null !== (aC = CC.box) && void 0 !== aC ? aC : null),
          PC = "number" === typeof CC.shown ? CC.shown : null;
        let AC = eC(SC, oC);
        void 0 === AC && (AC = KC(CC.box, lC, wC), qC(SC, oC, AC));
        const LC = null === PC ? null : Math.min(Math.max(0, Math.floor(PC)), AC.chars),
          vC = AC;
        return {
          width: vC.width,
          height: vC.height,
          draw: CC => {
            vC.draw(CC, LC)
          }
        }
      }
      if (CC === yC.Board) return function(CC, DC) {
        var lC;
        if (!DC.canSeePlayerWrittenText) return null;
        const {
          shared: aC,
          w: PC = 0,
          h: AC = 0
        } = CC, KC = !PC;
        let LC;
        if (KC) {
          var kC, QC;
          LC = null !== (kC = null === aC || void 0 === aC || null === (QC = aC.text) || void 0 === QC ? void 0 : QC.toString()) && void 0 !== kC ? kC : ""
        } else {
          if ("string" !== typeof(null === aC || void 0 === aC ? void 0 : aC.text)) return null;
          LC = aC.text
        }
        if ("" === LC.trim()) return null;
        const rC = null !== (lC = null === aC || void 0 === aC ? void 0 : aC.textSize) && void 0 !== lC ? lC : 0,
          yC = oC.e[rC].ingameFontSize;
        let iC = hC,
          XC = bC;
        KC || (LC = (0, oC.q)(LC, rC, PC, AC), iC = (0, oC.w)(PC, AC), XC = Math.min(bC, cC / Math.max(iC.width, iC.height)));
        const RC = Math.round(XC * iC.width),
          EC = Math.round(XC * iC.height),
          xC = XC / bC;
        return {
          width: RC,
          height: EC,
          draw: CC => {
            vC.d.fontSize = yC * xC, vC.d.fontWeight = "bold", vC.d.font = "'Jetbrains Mono', monospace", vC.d.drawText(CC, LC, 0, (-10 - 7 * rC) * xC, RC, EC)
          }
        }
      }(JSON.parse(DC), wC);
      if (CC === yC.Leaderboard) return function(CC, DC, lC) {
        var oC;
        const aC = (0, kC.i)(CC.opts, QC),
          PC = (0, kC.c)(aC, lC),
          AC = {
            top: (0, kC.f)(aC, (0, kC.j)(CC.top)),
            around: null !== (oC = CC.around) && void 0 !== oC ? oC : null,
            showPlayerText: DC.canSeePlayerWrittenText,
            localPlayerDbId: DC.localPlayerDbId
          };
        return {
          width: PC.pixelWidth,
          height: PC.pixelHeight,
          draw: CC => {
            const {
              a: DC,
              d: lC
            } = CC.getTransform();
            (0, kC.b)(CC, Math.round(PC.pixelWidth * DC), Math.round(PC.pixelHeight * lC), PC, aC, AC)
          }
        }
      }(JSON.parse(DC), wC, iC);
      throw new Error(`unknown text plane kind ${CC}`)
    }
    const FC = 2 ** Math.floor(Math.log2(iC));

    function JC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (CC.length < 2) return [0, 0];
        const PC = (0, aC.e)(DC);
        if (!PC) return [0, 0];
        const AC = MC();
        AC !== uC && (uC = AC, IC());
        const [KC] = CC, LC = nC.decode(CC.subarray(1));
        let vC;
        KC !== yC.Board && KC !== yC.Leaderboard || !wC.canSeePlayerWrittenText || wC.glyphsShown(LC), PC.save();
        try {
          vC = tC(KC, LC, PC)
        } finally {
          PC.restore()
        }
        if (null === vC || !(vC.width > 0 && vC.height > 0)) return [0, 0];
        const bC = Math.min(1, iC / vC.width, iC / vC.height),
          cC = CC => oC ? function(CC) {
            const DC = 2 ** Math.ceil(Math.log2(CC));
            return Math.min(FC, DC - CC > CC - DC / 2 ? DC / 2 : DC)
          }(CC) : Math.min(iC, Math.ceil(CC * bC)),
          [hC, kC] = [cC(vC.width), cC(vC.height)];
        ! function(CC, DC, lC, oC, aC) {
          const PC = Math.max(CC.width, lC),
            AC = Math.max(CC.height, oC),
            KC = aC || PC * AC > Math.max(EC * lC * oC, xC),
            [LC, vC] = KC ? [lC, oC] : [PC, AC];
          LC === CC.width && vC === CC.height ? DC.clearRect(0, 0, LC, vC) : (CC.width = LC, CC.height = vC)
        }(DC, PC, hC, kC, lC), PC.save();
        try {
          const [CC, DC] = oC ? [hC / vC.width, kC / vC.height] : [bC, bC];
          1 === CC && 1 === DC || PC.scale(CC, DC), vC.draw(PC)
        } finally {
          PC.restore()
        }
        return [hC, kC]
      } catch (PC) {
        ! function(CC, DC) {
          BC < RC && (BC++, console.warn(`[bloxd-wasm-client] ${CC}`, DC))
        }("could not raster a text plane", PC);
        try {
          DC.width = 1
        } catch {}
        return [0, 0]
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);