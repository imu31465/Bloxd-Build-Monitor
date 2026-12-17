export const id = 83;
export const ids = [83];
export const modules = {
  7589: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      startTouchAudit: () => sO
    });
    var TO = MO(13),
      SO = MO(1609),
      HO = MO(7592);

    function IO(OO, DO) {
      return {
        x: Math.round(.3 * OO),
        y: Math.round(.2 * DO),
        w: Math.round(.4 * OO),
        h: Math.round(.55 * DO)
      }
    }

    function uO(OO, DO) {
      const MO = Math.max(OO.x - (DO.x + DO.w), DO.x - (OO.x + OO.w), 0),
        TO = Math.max(OO.y - (DO.y + DO.h), DO.y - (OO.y + OO.h), 0);
      return Math.hypot(MO, TO)
    }

    function kO(OO, DO) {
      const MO = Math.min(OO.x + OO.w, DO.x + DO.w) - Math.max(OO.x, DO.x),
        TO = Math.min(OO.y + OO.h, DO.y + DO.h) - Math.max(OO.y, DO.y);
      return MO > 0 && TO > 0 ? MO * TO : 0
    }

    function aO(OO, DO) {
      let MO = "ok";
      for (const TO of DO)
        if (TO.id === OO) {
          if ("error" === TO.severity) return "error";
          MO = "warn"
        } return MO
    }
    var QO = MO(2762);
    const LO = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      gO = ".TouchKeyHit.CanvasZone",
      zO = ".JumpKey, .CrouchKey, .TouchActionKey",
      EO = "touchAuditLayer",
      PO = `#${EO}, .HudPreviewInGameUi`;

    function xO(OO) {
      var DO, MO;
      const TO = [...OO.classList].slice(0, 2).map((OO => `.${OO}`)).join(""),
        SO = (null !== (DO = null !== (MO = OO.getAttribute("aria-label")) && void 0 !== MO ? MO : OO.textContent) && void 0 !== DO ? DO : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${OO.tagName.toLowerCase()}${TO}${SO?` "${SO}"`:""}`
    }

    function XO(OO) {
      const DO = Math.round(OO.left),
        MO = Math.round(OO.top);
      return {
        x: DO,
        y: MO,
        w: Math.round(OO.right) - DO,
        h: Math.round(OO.bottom) - MO
      }
    }

    function pO(OO, DO, MO) {
      if (!(0, QO.e)(OO)) return null;
      const TO = OO.getBoundingClientRect(),
        SO = TO.right <= 0 || TO.bottom <= 0 || TO.left >= DO || TO.top >= MO;
      return TO.width < 1 || TO.height < 1 || SO ? null : function(OO, DO) {
        const MO = {
          left: DO.left,
          top: DO.top,
          right: DO.right,
          bottom: DO.bottom
        };
        for (let TO = OO.parentElement; TO && TO !== document.body; TO = TO.parentElement) {
          const OO = getComputedStyle(TO);
          if ("visible" === OO.overflowX && "visible" === OO.overflowY) continue;
          const SO = TO.getBoundingClientRect();
          if ("auto" !== OO.overflowX && "scroll" !== OO.overflowX && "auto" !== OO.overflowY && "scroll" !== OO.overflowY) {
            if (MO.left = Math.max(MO.left, SO.left), MO.top = Math.max(MO.top, SO.top), MO.right = Math.min(MO.right, SO.right), MO.bottom = Math.min(MO.bottom, SO.bottom), MO.right - MO.left < 1 || MO.bottom - MO.top < 1) return null
          } else if (DO.left < SO.left - 1 || DO.top < SO.top - 1 || DO.right > SO.right + 1 || DO.bottom > SO.bottom + 1) return null
        }
        return MO
      }(OO, TO)
    }

    function wO(OO, DO, MO) {
      return document.elementFromPoint(Math.min(DO - 1, Math.max(0, OO.x + OO.w / 2)), Math.min(MO - 1, Math.max(0, OO.y + OO.h / 2)))
    }

    function CO(OO, DO, MO, TO) {
      for (let SO = OO; SO && !SO.contains(DO); SO = SO.parentElement) {
        if ("none" === getComputedStyle(SO).pointerEvents) continue;
        const OO = SO.getBoundingClientRect();
        if (OO.width * OO.height > MO * TO * .5) return !0
      }
      return !1
    }

    function ZO(OO) {
      const DO = document.createRange(),
        MO = [];
      for (const SO of OO.childNodes) {
        var TO;
        if (SO.nodeType === Node.TEXT_NODE && null !== (TO = SO.textContent) && void 0 !== TO && TO.trim()) {
          DO.selectNodeContents(SO);
          for (const OO of DO.getClientRects()) OO.width >= 1 && OO.height >= 1 && MO.push(XO(OO))
        }
      }
      return MO
    }
    var KO = MO(1687);
    const UO = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function sO() {
      const OO = document.createElement("div");
      OO.id = EO, OO.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const DO = document.createElement("div"),
        MO = document.createElement("pre");
      MO.id = "touchAuditReport", MO.style.cssText = "position:fixed;left:-10000px;top:0", OO.append(DO, MO), document.body.append(OO);
      let QO = "";
      (0, KO.e)("touch", (() => MO.textContent));
      const sO = () => {
        const OO = !(0, SO.t)(),
          EO = function(OO) {
            const DO = window.innerWidth,
              MO = window.innerHeight,
              TO = new Set(document.querySelectorAll(LO)),
              SO = [],
              HO = [];
            for (const LO of document.body.querySelectorAll("*")) {
              if (LO.closest(PO)) continue;
              if ([...LO.childNodes].some((OO => {
                  var DO;
                  return OO.nodeType === Node.TEXT_NODE && (null === (DO = OO.textContent) || void 0 === DO ? void 0 : DO.trim())
                })) && !LO.closest("input, textarea, select") && HO.push(LO), LO.matches(gO)) {
                SO.push(LO);
                continue
              }
              const OO = getComputedStyle(LO);
              if ("none" === OO.pointerEvents) continue;
              const DO = "pointer" === OO.cursor && (null === LO.parentElement || "pointer" !== getComputedStyle(LO.parentElement).cursor);
              (TO.has(LO) || DO) && SO.push(LO)
            }
            const IO = [],
              uO = [],
              kO = new Map,
              aO = new Map;
            for (const LO of SO) {
              const TO = pO(LO, DO, MO);
              if (!TO) continue;
              const HO = XO(TO),
                QO = wO(HO, DO, MO);
              let EO = null;
              const PO = LO.matches(gO) && QO instanceof HTMLCanvasElement;
              if (QO && !LO.contains(QO) && !PO) {
                const TO = SO.find((OO => OO !== LO && OO.contains(QO) && !OO.contains(LO)));
                if (OO && !TO || CO(QO, LO, DO, MO)) {
                  uO.push(`${xO(LO)} under ${xO(QO)}`);
                  continue
                }
                EO = xO(null !== TO && void 0 !== TO ? TO : QO)
              }
              let ZO = aO.get(LO.parentElement);
              void 0 === ZO && (ZO = aO.size, aO.set(LO.parentElement, ZO)), kO.set(LO, IO.length), IO.push({
                id: IO.length,
                label: xO(LO),
                ...HO,
                frequent: LO.matches(zO),
                parent: ZO,
                ancestors: [],
                coveredBy: EO
              })
            }
            for (const [LO, gO] of kO)
              for (let OO = LO.parentElement; OO; OO = OO.parentElement) {
                const DO = kO.get(OO);
                void 0 !== DO && IO[gO].ancestors.push(DO)
              }
            const QO = [];
            for (const LO of HO) {
              if (!pO(LO, DO, MO)) continue;
              const OO = ZO(LO);
              if (0 === OO.length) continue;
              const TO = wO(OO[0], DO, MO);
              if (TO && !LO.contains(TO) && !(TO instanceof HTMLCanvasElement) && CO(TO, LO, DO, MO)) continue;
              const SO = [];
              for (let DO = LO; DO; DO = DO.parentElement) {
                const OO = kO.get(DO);
                void 0 !== OO && SO.push(OO)
              }
              const HO = "currentCSSZoom" in LO ? LO.currentCSSZoom : 1,
                IO = Math.round(parseFloat(getComputedStyle(LO).fontSize) * HO * 10) / 10;
              QO.push({
                label: xO(LO),
                size: IO,
                lines: OO,
                within: SO
              })
            }
            return {
              vw: DO,
              vh: MO,
              targets: IO,
              texts: QO,
              underOverlay: uO
            }
          }(OO),
          {
            vw: sO,
            vh: AO,
            targets: RO
          } = EO,
          jO = "inGame" === TO.e.get("gameState") && !OO && sO > AO,
          eO = function(OO, DO) {
            let {
              vw: MO,
              vh: TO,
              targets: SO,
              texts: aO
            } = OO;
            const QO = [],
              LO = (OO, DO, MO, TO) => {
                QO.push({
                  rule: OO,
                  severity: DO,
                  label: MO.label,
                  id: MO.id,
                  detail: TO
                })
              },
              gO = IO(MO, TO);
            for (const IO of SO) {
              const OO = Math.min(IO.w, IO.h);
              if ((IO.x < -1 || IO.y < -1 || IO.x + IO.w > MO + 1 || IO.y + IO.h > TO + 1) && LO("off-screen", "error", IO, `${IO.w}\xd7${IO.h} at ${IO.x},${IO.y} runs off the ${MO}\xd7${TO} screen`), null !== IO.coveredBy && LO("covered", "error", IO, `a tap on its centre lands on ${IO.coveredBy}`), OO < HO.c.minTarget ? LO("too-small", IO.ancestors.length > 0 ? "warn" : "error", IO, `${IO.w}\xd7${IO.h}, under ${HO.c.minTarget} px`) : IO.frequent && OO < HO.c.minFrequent && LO("small-frequent", "warn", IO, `pressed constantly but ${IO.w}\xd7${IO.h}, under ${HO.c.minFrequent} px`), DO && IO.frequent) {
                const OO = IO.x + IO.w / 2,
                  DO = IO.y + IO.h / 2,
                  SO = Math.min(Math.hypot(OO, TO - DO), Math.hypot(MO - OO, TO - DO));
                SO > HO.c.reachPx && LO("out-of-reach", "warn", IO, `centre ${Math.round(SO)} px from the nearer thumb, beyond ${HO.c.reachPx} px`)
              }
              DO && kO(IO, gO) > 0 && LO("in-play-area", "warn", IO, "in the middle of the screen, where players look and tap to play")
            }
            for (let IO = 0; IO < SO.length; IO++)
              for (let OO = IO + 1; OO < SO.length; OO++) {
                const DO = SO[IO],
                  MO = SO[OO];
                if (DO.ancestors.includes(MO.id) || MO.ancestors.includes(DO.id)) continue;
                const TO = Math.round(uO(DO, MO)),
                  aO = DO.parent === MO.parent && (0 === TO || DO.w === MO.w && DO.h === MO.h);
                kO(DO, MO) > 1 ? (LO("overlap", "error", DO, `overlaps ${MO.label}: a tap there is ambiguous`), LO("overlap", "error", MO, `overlaps ${DO.label}: a tap there is ambiguous`)) : !aO && TO < HO.c.minGap && (LO("crowded", "warn", DO, `${TO} px from ${MO.label}, under ${HO.c.minGap} px`), LO("crowded", "warn", MO, `${TO} px from ${DO.label}, under ${HO.c.minGap} px`))
              }
            for (const IO of aO) {
              IO.size < HO.c.minText && QO.push({
                rule: "small-text",
                severity: "warn",
                label: IO.label,
                id: null,
                detail: `${IO.size} px text, under ${HO.c.minText} px`
              });
              for (const OO of SO) {
                const DO = IO.lines.some((DO => kO(DO, OO) > 1));
                !IO.within.includes(OO.id) && DO && LO("text-over-target", "warn", OO, `${IO.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return QO
          }(EO, jO);
        let yO = `<svg width="${sO}" height="${AO}" style="position:absolute;inset:0">`;
        if (jO) {
          for (const DO of [0, sO]) yO += `<circle cx="${DO}" cy="${AO}" r="${HO.c.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const OO = IO(sO, AO);
          yO += `<rect x="${OO.x}" y="${OO.y}" width="${OO.w}" height="${OO.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        DO.innerHTML = `${yO}</svg>`;
        for (const MO of RO) {
          const OO = UO[aO(MO.id, eO)],
            TO = document.createElement("div");
          TO.style.cssText = `position:absolute;left:${MO.x}px;top:${MO.y}px;width:${MO.w}px;height:${MO.h}px;box-sizing:border-box;border:2px solid ${OO}`;
          const SO = document.createElement("span");
          SO.textContent = `${MO.w}\xd7${MO.h}`, SO.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${OO};color:#000`, TO.append(SO), DO.append(TO)
        }
        const iO = eO.filter((OO => "error" === OO.severity)),
          YO = eO.filter((OO => "warn" === OO.severity)),
          WO = RO.map((OO => Math.min(OO.w, OO.h))),
          fO = `touch audit ${sO}\xd7${AO}${jO?", game HUD":""}: ${RO.length} targets${WO.length>0?`, smallest ${Math.min(...WO)} px`:""}, ${iO.length} errors, ${YO.length} warnings`;
        MO.textContent = [fO, ...[...iO, ...YO].map((OO => `${OO.severity} ${OO.rule}: ${OO.label}: ${OO.detail}`)), ...EO.underOverlay.map((OO => `left out: ${OO}`)), "targets:", ...RO.map((OO => `${OO.label} ${OO.w}\xd7${OO.h} at ${OO.x},${OO.y}${OO.frequent?" (frequent)":""}`))].join("\n"), fO !== QO && (QO = fO, (0, KO.f)("touch", fO))
      };
      sO(), setInterval(sO, 2e3)
    }
  },
  7592: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO
    });
    const TO = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);