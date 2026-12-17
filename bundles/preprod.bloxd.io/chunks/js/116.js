export const id = 116;
export const ids = [116];
export const modules = {
  7626: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => uO,
      d: () => kO,
      h: () => gO,
      k: () => IO,
      o: () => zO,
      p: () => EO
    });
    var TO = MO(1779),
      SO = MO(7629);
    const HO = "skyblock_hub";

    function IO() {
      var OO;
      const DO = (0, TO.b)();
      return DO.gameNameWithVariation !== HO || null === DO.websocketUrl ? null : `${DO.websocketUrl} ${null!==(OO=DO.lobbyName)&&void 0!==OO?OO:""}`
    }
    const uO = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      kO = "other",
      aO = new Map;
    let QO = null,
      LO = new Map;

    function gO() {
      aO.clear(), QO = null
    }

    function zO(OO, DO, MO, TO) {
      var HO, gO;
      const zO = IO();
      if (null === zO) return;
      zO !== QO && (aO.clear(), QO = zO);
      const EO = (0, SO.m)(OO, {}),
        PO = "string" === typeof EO.opts ? EO.opts : null,
        xO = "string" === typeof EO.top ? EO.top : null,
        XO = JSON.stringify(null !== (HO = EO.around) && void 0 !== HO ? HO : null),
        pO = function(OO) {
          var DO;
          const MO = null === (DO = (0, SO.m)(OO, null)) || void 0 === DO ? void 0 : DO.leaderboard;
          return "string" === typeof MO ? MO : ""
        }(PO),
        wO = null !== (gO = uO.get(pO)) && void 0 !== gO ? gO : kO;
      let CO = LO.get(wO);
      void 0 === CO && (CO = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, LO.set(wO, CO)), CO.rasters++, CO.pixels += DO * MO, CO.ms += TO;
      const ZO = aO.get(pO);
      void 0 === ZO ? CO.first++ : ZO.text === OO ? CO.same++ : ZO.top !== xO ? CO.top++ : ZO.around !== XO ? CO.around++ : CO.opts++, aO.set(pO, {
        text: OO,
        top: xO,
        around: XO
      })
    }

    function EO() {
      const OO = LO;
      return LO = new Map, OO
    }
  },
  7629: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => PO,
      i: () => EO,
      j: () => gO,
      m: () => QO,
      p: () => LO
    });
    var TO = MO(3911),
      SO = MO(390);
    const HO = 1024,
      IO = 1536,
      uO = 2 * TO.n + 1,
      kO = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      aO = 1.5;

    function QO(OO, DO, MO) {
      if ("string" !== typeof OO) return DO;
      try {
        const MO = JSON.parse(OO);
        return MO && "object" === typeof MO ? MO : DO
      } catch (TO) {
        return void 0 !== MO && console.error(`Couldn't parse ${MO}`, TO), DO
      }
    }

    function LO(OO) {
      return QO(OO, null, "a leaderboard's rows")
    }

    function gO(OO, DO) {
      var MO, TO;
      return null !== DO && void 0 !== DO ? DO : {
        status: null !== (MO = OO.status) && void 0 !== MO ? MO : "loading",
        entries: null !== (TO = OO.entries) && void 0 !== TO ? TO : []
      }
    }

    function zO(OO, DO) {
      return "number" === typeof OO && Number.isFinite(OO) && OO > 0 ? OO : DO
    }

    function EO(OO, DO) {
      const MO = zO(OO.size, 1);
      let TO = zO(OO.width, zO(2.5 * MO, 2.5)),
        SO = zO(OO.height, zO(3.75 * MO, 3.75));
      Number.isFinite(HO * SO / TO) && Number.isFinite(IO * TO / SO) || (TO = 2.5, SO = 3.75);
      const uO = SO / TO,
        kO = Math.max(1, Math.min(HO, DO / uO));
      return {
        width: TO,
        height: SO,
        layoutWidth: Math.max(HO, IO / uO),
        layoutHeight: Math.max(IO, HO * uO),
        pixelWidth: Math.round(kO),
        pixelHeight: Math.round(Math.max(1, Math.min(DO, kO * uO)))
      }
    }

    function PO(OO, DO, MO, IO, QO, LO) {
      OO.setTransform(1, 0, 0, 1, 0, 0), OO.fillStyle = SO.H.defaultNameTagBackground, OO.fillRect(0, 0, DO, MO), OO.scale(DO / IO.layoutWidth, MO / IO.layoutHeight), OO.translate((IO.layoutWidth - HO) / 2, 0),
        function(OO, DO, MO, HO) {
          var IO, QO, LO, gO;
          const {
            top: zO,
            around: EO,
            showPlayerText: PO,
            localPlayerDbId: pO
          } = MO, {
            whiteUiText: wO,
            grayUiText: CO,
            yellowUiText: ZO
          } = SO.H;
          OO.textBaseline = "middle";
          const KO = function(DO, MO, TO, SO, HO, IO) {
              let uO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              OO.font = `bold ${SO}px 'Jetbrains Mono', monospace`, OO.fillStyle = HO, OO.textAlign = uO;
              let kO = DO.replace(/[\r\n\t]/g, " ");
              if (OO.measureText(kO).width > IO) {
                for (; kO.length > 0 && OO.measureText(`${kO}\u2026`).width > IO;) kO = kO.slice(0, -1);
                kO += "\u2026"
              }
              OO.fillText(kO, MO, TO)
            },
            UO = DO => {
              OO.fillStyle = wO, OO.globalAlpha = .15, OO.fillRect(24, DO, 976, 2), OO.globalAlpha = 1
            },
            sO = null === pO ? null : (0, SO.zc)(pO),
            AO = OO => null !== sO && OO.playerHash === sO,
            RO = xO(zO.entries, TO.q),
            jO = "ready" === zO.status && RO.length > 0,
            eO = null === EO ? [] : xO(EO.entries, uO),
            yO = RO.some(AO),
            iO = null === EO ? null : function(OO) {
              const DO = OO;
              if (!DO || !Number.isFinite(DO.rank) || !Number.isFinite(DO.tied) || !Number.isFinite(DO.total)) return null;
              return DO
            }(EO.standing),
            YO = eO.find(AO),
            WO = RO.find(AO),
            fO = null === iO || void 0 === YO ? null : {
              value: YO.value,
              rank: iO.rank
            },
            NO = XO(RO, void 0 === WO || WO.value === (null === fO || void 0 === fO ? void 0 : fO.value) ? fO : null),
            lO = XO(eO, fO),
            dO = (OO, DO) => {
              const MO = OO.findIndex(AO);
              return MO >= 0 ? DO[MO] : null
            },
            qO = null !== (IO = null !== (QO = null === iO || void 0 === iO ? void 0 : iO.rank) && void 0 !== QO ? QO : dO(eO, lO)) && void 0 !== IO ? IO : dO(RO, NO);
          OO.font = "bold 34px 'Jetbrains Mono', monospace";
          const hO = [...jO ? NO : [], ...yO ? [] : lO],
            rO = Math.min(280, Math.max(0, ...hO.map((DO => OO.measureText(kO.format(DO)).width)))),
            cO = rO <= 80,
            JO = cO ? 80 : 32 + rO,
            BO = cO ? 148 : JO + 28,
            mO = 660 - BO;
          KO(`TOP ${TO.q}  /  ALL TIME`, 24, 52, 28, CO, 976), KO(PO ? String(null !== (LO = DO.title) && void 0 !== LO ? LO : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, wO, 976), KO("RANK", 32, 174, 28, CO, BO - 40), KO("PLAYER", BO, 174, 28, CO, mO), KO(PO ? String(null !== (gO = DO.scoreLabel) && void 0 !== gO ? gO : "Score").slice(0, 24) : "Score", 992, 174, 28, CO, 304, "right"), UO(202);
          const FO = (HO - 232) / (TO.q + aO + uO),
            tO = 208 + TO.q * FO,
            oO = tO + aO * FO,
            vO = (DO, MO, TO, SO) => {
              const HO = AO(DO);
              OO.fillStyle = HO ? ZO : wO, OO.globalAlpha = HO ? .15 : SO ? .035 : 0, OO.fillRect(24, TO - FO / 2 + 1, 976, FO - 2), OO.globalAlpha = 1;
              const IO = HO ? ZO : wO;
              KO(kO.format(MO), JO, TO, 34, IO, cO ? 80 : rO, cO ? "center" : "right"), KO(PO ? String(DO.name).slice(0, 64) : "Player", BO, TO, 34, IO, mO);
              const uO = kO.format(DO.value);
              KO(OO.measureText(uO).width > 304 ? DO.value.toExponential(6) : uO, 992, TO, 34, IO, 304, "right")
            };
          if (jO)
            for (const [TO, SO] of RO.entries()) vO(SO, NO[TO], 208 + (TO + .5) * FO, TO % 2 === 0);
          else {
            const OO = "error" === zO.status,
              DO = OO ? "Couldn't load leaderboard" : "ready" === zO.status ? "No scores yet" : "Loading leaderboard\u2026",
              MO = OO ? "Trying again shortly" : "ready" === zO.status ? "Be the first on the board!" : "Fetching the top players",
              TO = (208 + tO) / 2;
            KO(DO, 512, TO - 28, 40, OO ? SO.H.redUiText : wO, 960, "center"), KO(MO, 512, TO + 27, 30, CO, 960, "center")
          }
          const VO = tO + aO * FO / 2;
          if (null === qO) UO(VO);
          else {
            const DO = null === iO ? 0 : iO.tied - 1,
              MO = `YOUR RANK #${kO.format(qO)}${null===iO?"":` of ${kO.format(iO.total)}`}`;
            OO.font = "bold 36px 'Jetbrains Mono', monospace";
            const TO = Math.max(20, Math.min(36, Math.floor(34560 / OO.measureText(MO).width)));
            KO(MO, 512, VO - (DO > 0 ? 15 : 0), TO, ZO, 960, "center"), DO > 0 && KO(`Tied with ${kO.format(DO)} other${1===DO?"":"s"}`, 512, VO + 24, 24, CO, 960, "center")
          }
          if (null === EO) return;
          const bO = oO + uO * FO / 2;
          if (yO) KO(`You're in the top ${TO.q}!`, 512, bO, 40, ZO, 960, "center");
          else if (0 === eO.length) KO("You're not on this board yet", 512, bO, 34, CO, 960, "center");
          else
            for (const [TO, SO] of eO.entries()) vO(SO, lO[TO], oO + (TO + .5) * FO, TO % 2 === 0)
        }(OO, QO, LO, IO.layoutHeight)
    }

    function xO(OO, DO) {
      return Array.isArray(OO) ? OO.slice(0, DO).filter((OO => OO && Number.isFinite(OO.rank) && Number.isFinite(OO.value))) : []
    }

    function XO(OO, DO) {
      const MO = [];
      let TO = !1;
      return OO.forEach(((SO, HO) => {
        if (null !== DO && SO.value === DO.value) return void MO.push(DO.rank);
        const IO = HO > 0 && SO.value === OO[HO - 1].value;
        IO || (TO = 0 === HO && 1 !== SO.rank), MO.push(IO && !TO ? MO[HO - 1] : SO.rank)
      })), MO
    }
  },
  41223: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO
    });
    const TO = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  41225: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => VO,
      g: () => qO,
      h: () => cO
    });
    var TO = MO(41313),
      SO = MO(7626),
      HO = MO(1687),
      IO = MO(41232);
    const uO = 32;

    function kO(OO) {
      return Array.from(OO).length
    }

    function aO(OO) {
      const DO = [""];
      let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        TO = "";
      const SO = () => {
        DO.push(""), MO = 0, TO = ""
      };
      for (const HO of OO.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(HO)) SO();
        else if (/^\s+$/.test(HO)) TO += HO;
      else if (HO.length > 0) {
        const OO = Array.from(HO);
        MO > 0 && MO + TO.length + OO.length > uO && SO(), DO[DO.length - 1] += TO, MO += TO.length, TO = "";
        for (const TO of OO) MO >= uO && SO(), DO[DO.length - 1] += TO, MO++
      }
      return DO[DO.length - 1] += TO, DO
    }
    var QO = MO(41241);

    function LO(OO, DO, MO) {
      const TO = "object" === typeof OO && null !== OO ? OO : {},
        SO = function(OO, DO, MO) {
          if (!Array.isArray(OO) || 0 === OO.length) return [];
          const TO = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const HO of (0, QO.k)(OO, QO.e.DEFAULT_FONT_SIZE, MO)) {
            if ("text" !== HO.kind) {
              TO[TO.length - 1].items.push({
                content: HO,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === HO.text.length) continue;
            const OO = TO[TO.length - 1].items.reduce(((OO, DO) => OO + ("text" === DO.content.kind ? kO(DO.content.text) : DO.chars)), 0);
            aO(HO.text, OO).forEach(((OO, DO) => {
              DO > 0 && TO.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), OO.length > 0 && TO[TO.length - 1].items.push({
                content: {
                  ...HO,
                  text: OO
                },
                chars: OO.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let SO = QO.e.VERTICAL_PADDING / 2;
          for (const HO of TO) {
            if (0 === HO.items.length) continue;
            const {
              width: OO,
              height: TO,
              sizes: IO
            } = (0, QO.h)(HO.items.map((OO => OO.content)), DO, MO);
            HO.items.forEach(((OO, DO) => {
              OO.size = IO[DO]
            })), HO.width = OO, HO.height = TO, HO.y = SO, SO += TO + QO.e.LINE_SPACING
          }
          return TO
        }(TO.content, DO, MO);
      let HO = 0,
        IO = QO.e.VERTICAL_PADDING,
        uO = 0;
      for (const kO of SO) {
        HO = Math.max(HO, kO.width + 2 * QO.e.HORIZONTAL_PADDING), IO += kO.height + QO.e.LINE_SPACING;
        for (const OO of kO.items) uO += OO.chars
      }
      const LO = "string" === typeof TO.backgroundColor ? TO.backgroundColor : "#22283b";
      return {
        width: HO,
        height: IO,
        chars: uO,
        draw: (OO, DO) => {
          const TO = [];
          if (OO.fillStyle = LO, OO.fillRect(0, 0, HO, IO), null === DO)
            for (const HO of SO) HO.items.length > 0 && (0, QO.q)(HO.items.map((OO => OO.content)), 0, HO.y, HO.height, OO, MO, TO);
          else {
            let HO = 0;
            for (const IO of SO)
              for (const SO of IO.items) {
                if (HO >= DO) break;
                const uO = "text" === SO.content.kind ? {
                  ...SO.content,
                  text: SO.content.text.substring(0, DO - HO)
                } : SO.content;
                (0, QO.n)(uO, SO.size.x, IO.y, IO.height, OO, MO, TO, SO.size.width), HO += SO.chars
              }
          }(0, QO.l)(TO, OO)
        }
      }
    }
    var gO = MO(41266),
      zO = MO(372);

    function EO(OO) {
      const DO = /(\d*\.?\d+)px/.exec(OO);
      return DO ? Number(DO[1]) : null
    }

    function PO(OO) {
      return OO.split(/[\s,]+/).pop()
    }
    let xO = !1;
    const XO = {
        debug: !1,
        align: "center",
        vAlign: "middle",
        fontSize: 14,
        fontWeight: "",
        fontStyle: "",
        fontVariant: "",
        font: "Arial",
        lineHeight: null,
        justify: !1,
        drawText: function(OO, DO, TO, SO, HO, IO) {
          if (HO <= 0 || IO <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            fontStyle: uO,
            fontVariant: kO,
            fontWeight: aO,
            fontSize: QO,
            font: LO
          } = this, gO = [uO, kO, aO, `${QO}px`, LO].filter(Boolean).join(" "), zO = [
            [aO, `${QO}px`, PO(LO)].filter(Boolean).join(" "), `${QO}px sans-serif`
          ], XO = OO.font, pO = function(OO, DO, MO) {
            for (const TO of DO) {
              OO.font = TO;
              const DO = EO(OO.font),
                SO = PO(TO);
              if (null !== DO && Math.abs(DO - MO) <= .5 && OO.font.toLowerCase().includes(SO.toLowerCase())) return TO
            }
            return null
          }(OO, [gO, ...zO], QO);
          pO !== gO && function(OO, DO, TO) {
            xO || (xO = !0, Promise.resolve().then((() => MO(1627))).then((MO => {
              let {
                Jw: SO
              } = MO;
              SO(new Error("A canvas didn't take canvasTxt's font"), {
                font: OO,
                LL: DO,
                drawnWith: null !== TO && void 0 !== TO ? TO : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(gO, XO, pO);
          const wO = EO(OO.font);
          if (null === pO && null !== wO && wO > 0) {
            const MO = QO / wO;
            OO.save();
            try {
              return OO.scale(MO, MO), {
                height: this.drawLines(OO, DO, TO / MO, SO / MO, HO / MO, IO / MO, wO).height * MO
              }
            } finally {
              OO.restore()
            }
          }
          return this.drawLines(OO, DO, TO, SO, HO, IO, QO)
        },
        drawLines: function(OO, DO, MO, TO, SO, HO, IO) {
          const uO = MO + SO,
            kO = TO + HO;
          let aO, QO = TO + HO / 2 + IO / 2;
          "right" === this.align ? (aO = uO, OO.textAlign = "right") : "left" === this.align ? (aO = MO, OO.textAlign = "left") : (aO = MO + SO / 2, OO.textAlign = "center");
          for (const zO of DO) {
            OO.measureText(zO).width >= SO && (DO = DO.replace(zO, ""))
          }
          DO = (0, zO.Q)(DO);
          const LO = [],
            gO = DO.split("\n"),
            EO = this.justify ? OO.measureText("\u200a").width : 0;
          gO.forEach((DO => {
            let MO = OO.measureText(DO).width;
            if (MO <= SO) LO.push(DO);
            else {
              let TO = DO;
              const HO = SO;
              let IO, uO, kO;
              for (MO = OO.measureText(TO).width; MO > HO;) {
                for (IO = 0, uO = 0, kO = ""; uO < HO;) IO++, kO = TO.substr(0, IO), uO = OO.measureText(kO).width;
                IO--, kO = kO.substr(0, IO);
                const DO = IO;
                if (" " !== TO.substr(IO, 1)) {
                  for (;
                    " " !== TO.substr(IO, 1) && 0 !== IO;) IO--;
                  0 === IO && (IO = DO), kO = TO.substr(0, IO)
                }
                kO = this.justify ? this.justifyLine(OO, kO, EO, "\u200a", SO) : kO, TO = TO.substr(IO), MO = OO.measureText(TO).width, LO.push(kO)
              }
              MO > 0 && LO.push(TO)
            }
          }));
          const PO = this.lineHeight ? this.lineHeight : this.getTextHeight(OO, DO),
            xO = PO * (LO.length - 1),
            XO = xO / 2;
          let pO = TO;
          "top" === this.vAlign ? QO = TO + IO : "bottom" === this.vAlign ? (QO = kO - xO, pO = kO) : (pO = TO + HO / 2, QO -= XO), LO.forEach((DO => {
            DO = DO.trim(), OO.fillText(DO, aO, QO), QO += PO
          })), this.debug && (OO.lineWidth = 3, OO.strokeStyle = "#00909e", OO.strokeRect(MO, TO, SO, HO), OO.lineWidth = 2, OO.strokeStyle = "#f6d743", OO.beginPath(), OO.moveTo(aO, TO), OO.lineTo(aO, kO), OO.stroke(), OO.strokeStyle = "#ff6363", OO.beginPath(), OO.moveTo(MO, pO), OO.lineTo(uO, pO), OO.stroke());
          return {
            height: xO + PO
          }
        },
        getTextHeight: function(OO, DO) {
          const MO = OO.textBaseline;
          OO.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: TO
          } = OO.measureText(DO);
          return OO.textBaseline = MO, TO
        },
        justifyLine: function(OO, DO, MO, TO, SO) {
          const HO = DO.trim(),
            IO = OO.measureText(HO).width,
            uO = HO.split(/\s+/).length - 1,
            kO = Math.floor((SO - IO) / MO);
          if (uO <= 0 || kO <= 0) return HO;
          const aO = Math.floor(kO / uO);
          let QO = kO - uO * aO,
            LO = [];
          for (let gO = 0; gO < aO; gO++) LO.push(TO);
          LO = LO.join("");
          return HO.replace(/\s+/g, (OO => {
            const DO = QO > 0 ? LO + TO : LO;
            return QO--, OO + DO
          }))
        }
      },
      pO = 256,
      wO = 1024,
      CO = {
        width: 1,
        height: 7 / 8
      };
    var ZO = MO(7629);
    const KO = {
      leaderboard: ""
    };
    var UO = MO(41316),
      sO = MO(41223);
    const AO = 2048,
      RO = 256,
      jO = 10,
      eO = 4,
      yO = 65536,
      iO = new TextDecoder;
    let YO = UO.q,
      WO = -1;
    const fO = new Map,
      NO = new Map;
    let lO = 0;
    const dO = new TextEncoder;

    function qO(OO, DO) {
      const MO = dO.encode(JSON.stringify(DO)),
        TO = new Uint8Array(MO.length + 1);
      return TO[0] = OO, TO.set(MO, 1), TO
    }
    const hO = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        KQ: null,
        hideNameSeed: null
      },
      rO = [qO(sO.c.Nametag, hO), qO(sO.c.Nametag, {
        ...hO,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), qO(sO.c.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...TO.b.map(((OO, DO) => qO(sO.c.Board, {
        shared: {
          text: "Ag",
          textSize: DO
        },
        w: 0,
        h: 0
      })))];

    function cO(OO) {
      UO.l.load().then((() => {
        if (OO()) return;
        const DO = "undefined" === typeof document ? (0, IO.c)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        var MO;
        DO && (MO = DO.canvas, rO.map((OO => VO(OO, MO))))
      }))
    }
    let JO = UO.u;

    function BO() {
      fO.clear(), NO.clear()
    }

    function mO(OO, DO) {
      const MO = OO.get(DO);
      return void 0 !== MO && (OO.delete(DO), OO.set(DO, MO)), MO
    }

    function FO(OO, DO, MO) {
      OO.set(DO, MO), OO.size > RO && OO.delete(OO.keys().next().value)
    }

    function tO(OO, DO, MO) {
      if (OO === sO.c.Nametag) {
        let OO = mO(fO, DO);
        return void 0 === OO && (OO = (0, gO.d)(JSON.parse(DO), MO, YO), FO(fO, DO, OO)), OO
      }
      if (OO === sO.c.MultilineText) {
        var SO;
        const OO = JSON.parse(DO),
          TO = JSON.stringify(null !== (SO = OO.box) && void 0 !== SO ? SO : null),
          HO = "number" === typeof OO.shown ? OO.shown : null;
        let IO = mO(NO, TO);
        void 0 === IO && (IO = LO(OO.box, MO, YO), FO(NO, TO, IO));
        const uO = null === HO ? null : Math.min(Math.max(0, Math.floor(HO)), IO.chars),
          kO = IO;
        return {
          width: kO.width,
          height: kO.height,
          draw: OO => {
            kO.draw(OO, uO)
          }
        }
      }
      if (OO === sO.c.Board) return function(OO, DO) {
        var MO;
        if (!DO.canSeePlayerWrittenText) return null;
        const {
          shared: SO,
          w: HO = 0,
          h: IO = 0
        } = OO, uO = !HO;
        let kO;
        if (uO) {
          var aO, QO;
          kO = null !== (aO = null === SO || void 0 === SO || null === (QO = SO.text) || void 0 === QO ? void 0 : QO.toString()) && void 0 !== aO ? aO : ""
        } else {
          if ("string" !== typeof(null === SO || void 0 === SO ? void 0 : SO.text)) return null;
          kO = SO.text
        }
        if ("" === kO.trim()) return null;
        const LO = null !== (MO = null === SO || void 0 === SO ? void 0 : SO.textSize) && void 0 !== MO ? MO : 0,
          gO = TO.b[LO].ingameFontSize;
        let zO = CO,
          EO = pO;
        uO || (kO = (0, TO.r)(kO, LO, HO, IO), zO = (0, TO.B)(HO, IO), EO = Math.min(pO, wO / Math.max(zO.width, zO.height)));
        const PO = Math.round(EO * zO.width),
          xO = Math.round(EO * zO.height),
          ZO = EO / pO;
        return {
          width: PO,
          height: xO,
          draw: OO => {
            XO.fontSize = gO * ZO, XO.fontWeight = "bold", XO.font = "'Jetbrains Mono', monospace", XO.drawText(OO, kO, 0, (-10 - 7 * LO) * ZO, PO, xO)
          }
        }
      }(JSON.parse(DO), YO);
      if (OO === sO.c.Leaderboard) return function(OO, DO, MO) {
        var TO;
        const SO = (0, ZO.m)(OO.opts, KO),
          HO = (0, ZO.i)(SO, MO),
          IO = {
            top: (0, ZO.j)(SO, (0, ZO.p)(OO.top)),
            around: null !== (TO = OO.around) && void 0 !== TO ? TO : null,
            showPlayerText: DO.canSeePlayerWrittenText,
            localPlayerDbId: DO.localPlayerDbId
          };
        return {
          width: HO.pixelWidth,
          height: HO.pixelHeight,
          draw: OO => {
            const {
              a: DO,
              d: MO
            } = OO.getTransform();
            (0, ZO.e)(OO, Math.round(HO.pixelWidth * DO), Math.round(HO.pixelHeight * MO), HO, SO, IO)
          }
        }
      }(JSON.parse(DO), YO, AO);
      throw new Error(`unknown text plane kind ${OO}`)
    }

    function oO(OO, DO) {
      lO < jO && (lO++, console.warn(`[bloxd-wasm-client] ${OO}`, DO))
    }
    const vO = 2 ** Math.floor(Math.log2(AO));

    function VO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (OO.length < 2) return [0, 0];
        const kO = (0, IO.b)(DO);
        if (!kO) return [0, 0];
        const aO = JO();
        aO !== WO && (WO = aO, BO());
        const [QO] = OO, LO = iO.decode(OO.subarray(1));
        QO !== sO.c.Board && QO !== sO.c.Leaderboard || (YO.boardDrawn(LO, QO === sO.c.Leaderboard), YO.canSeePlayerWrittenText && YO.glyphsShown(LO));
        const gO = QO === sO.c.Leaderboard && (0, HO.k)("boards") ? performance.now() : null;
        let zO;
        kO.save();
        try {
          zO = tO(QO, LO, kO)
        } finally {
          kO.restore()
        }
        if (null === zO || !(zO.width > 0 && zO.height > 0)) return [0, 0];
        const EO = Math.min(1, AO / zO.width, AO / zO.height),
          PO = OO => TO ? function(OO) {
            const DO = 2 ** Math.ceil(Math.log2(OO));
            return Math.min(vO, DO - OO > OO - DO / 2 ? DO / 2 : DO)
          }(OO) : Math.min(AO, Math.ceil(OO * EO)),
          [xO, XO] = [PO(zO.width), PO(zO.height)];
        ! function(OO, DO, MO, TO, SO) {
          const HO = Math.max(OO.width, MO),
            IO = Math.max(OO.height, TO),
            uO = SO || HO * IO > Math.max(eO * MO * TO, yO),
            [kO, aO] = uO ? [MO, TO] : [HO, IO];
          kO === OO.width && aO === OO.height ? DO.clearRect(0, 0, kO, aO) : (OO.width = kO, OO.height = aO)
        }(DO, kO, xO, XO, MO), kO.save();
        try {
          const [OO, DO] = TO ? [xO / zO.width, XO / zO.height] : [EO, EO];
          1 === OO && 1 === DO || kO.scale(OO, DO), zO.draw(kO)
        } finally {
          kO.restore()
        }
        if (null !== gO) try {
          (0, SO.o)(LO, xO, XO, performance.now() - gO)
        } catch (uO) {
          oO("could not count a leaderboard raster", uO)
        }
        return [xO, XO]
      } catch (uO) {
        oO("could not raster a text plane", uO);
        try {
          DO.width = 1
        } catch {}
        return [0, 0]
      }
    }
  },
  41313: (OO, DO, MO) => {
    MO.d(DO, {
      B: () => QO,
      E: () => LO,
      G: () => wO,
      K: () => XO,
      O: () => pO,
      S: () => ZO,
      b: () => SO,
      f: () => EO,
      j: () => IO,
      m: () => PO,
      o: () => CO,
      r: () => gO,
      u: () => KO,
      y: () => HO
    });
    var TO = MO(2555);
    const SO = [{
      numLines: 7,
      charsPerLine: 16,
      uiFontSize: 3.3,
      ingameFontSize: 25
    }, {
      numLines: 5,
      charsPerLine: 11,
      uiFontSize: 4.6,
      ingameFontSize: 36
    }, {
      numLines: 3,
      charsPerLine: 7,
      uiFontSize: 7.5,
      ingameFontSize: 58
    }];

    function HO(OO) {
      return (0, TO.p)(OO.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function IO(OO, DO) {
      const {
        numLines: MO,
        charsPerLine: TO
      } = SO[DO];
      return UO(OO, MO, TO, !1)
    }
    const uO = 7 / 8,
      kO = .25,
      aO = 8;

    function QO(OO, DO) {
      return {
        width: Math.min(OO, aO) - 2 * kO,
        height: Math.min(DO, aO) - 2 * kO
      }
    }

    function LO(OO, DO, MO) {
      const TO = QO(OO, DO),
        {
          numLines: HO,
          charsPerLine: IO
        } = SO[MO];
      return {
        numLines: Math.max(1, Math.floor(HO / uO * TO.height)),
        charsPerLine: Math.max(1, Math.floor(IO * TO.width))
      }
    }

    function gO(OO, DO, MO, TO) {
      const {
        numLines: SO,
        charsPerLine: HO
      } = LO(MO, TO, DO);
      return UO(OO, SO, HO, !1)
    }
    const zO = Math.max(...SO.map(((OO, DO) => {
        const {
          numLines: MO,
          charsPerLine: TO
        } = LO(aO, aO, DO);
        return MO * (3 * TO + 1)
      }))),
      EO = (Math.max(17e3, zO + 1e3), 32e3);

    function PO(OO) {
      return OO.slice(0, EO)
    }
    const xO = 512e3,
      XO = 64,
      pO = xO;

    function wO(OO) {
      const DO = Math.max(0, pO - OO);
      return Math.min(xO, DO)
    }

    function CO(OO, DO) {
      return OO.slice(0, wO(DO))
    }
    const ZO = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      pI: {
        numLines: 1,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      nameTag: {
        numLines: 1,
        charsPerLine: 13,
        uiFontSize: 4.6
      }
    };

    function KO(OO, DO) {
      const {
        numLines: MO,
        charsPerLine: TO
      } = ZO[DO];
      return UO(OO, MO, TO, !1)
    }

    function UO(OO, DO, MO, TO, SO) {
      (SO || TO) && (OO = OO.slice(0, null !== SO && void 0 !== SO ? SO : DO * MO));
      const HO = OO.split("\n");
      if (HO.length > DO && HO.splice(DO, HO.length - DO), !TO)
        for (let IO = 0; IO < HO.length; IO++) {
          const OO = HO[IO];
          OO.length > MO && (HO[IO] = OO.substring(0, MO), HO.length < DO && HO.splice(IO + 1, 0, OO.substring(MO)))
        }
      return HO.join("\n")
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);