export const id = 77;
export const ids = [77];
export const modules = {
  6723: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      startTouchAudit: () => Ge
    });
    var le = je(20),
      Me = je(1521);
    const ae = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    };

    function Re(ee, Qe) {
      return {
        x: Math.round(.3 * ee),
        y: Math.round(.2 * Qe),
        w: Math.round(.4 * ee),
        h: Math.round(.55 * Qe)
      }
    }

    function ne(ee, Qe) {
      const je = Math.max(ee.x - (Qe.x + Qe.w), Qe.x - (ee.x + ee.w), 0),
        le = Math.max(ee.y - (Qe.y + Qe.h), Qe.y - (ee.y + ee.h), 0);
      return Math.hypot(je, le)
    }

    function Ye(ee, Qe) {
      const je = Math.min(ee.x + ee.w, Qe.x + Qe.w) - Math.max(ee.x, Qe.x),
        le = Math.min(ee.y + ee.h, Qe.y + Qe.h) - Math.max(ee.y, Qe.y);
      return je > 0 && le > 0 ? je * le : 0
    }

    function re(ee, Qe) {
      let je = "ok";
      for (const le of Qe)
        if (le.id === ee) {
          if ("error" === le.severity) return "error";
          je = "warn"
        } return je
    }
    var oe = je(2538);
    const Ke = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".HotBarArrow", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      ie = ".TouchKeyHit.CanvasZone",
      Ae = ".JumpKey, .CrouchKey, .TouchActionKey",
      we = "touchAuditLayer",
      fe = `#${we}, .HudPreviewInGameUi`;

    function Ne(ee) {
      var Qe, je;
      const le = [...ee.classList].slice(0, 2).map((ee => `.${ee}`)).join(""),
        Me = (null !== (Qe = null !== (je = ee.getAttribute("aria-label")) && void 0 !== je ? je : ee.textContent) && void 0 !== Qe ? Qe : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${ee.tagName.toLowerCase()}${le}${Me?` "${Me}"`:""}`
    }

    function Pe(ee) {
      const Qe = Math.round(ee.left),
        je = Math.round(ee.top);
      return {
        x: Qe,
        y: je,
        w: Math.round(ee.right) - Qe,
        h: Math.round(ee.bottom) - je
      }
    }

    function me(ee, Qe, je) {
      if (!(0, oe.e)(ee)) return null;
      const le = ee.getBoundingClientRect(),
        Me = le.right <= 0 || le.bottom <= 0 || le.left >= Qe || le.top >= je;
      return le.width < 1 || le.height < 1 || Me ? null : function(ee, Qe) {
        const je = {
          left: Qe.left,
          top: Qe.top,
          right: Qe.right,
          bottom: Qe.bottom
        };
        for (let le = ee.parentElement; le && le !== document.body; le = le.parentElement) {
          const ee = getComputedStyle(le);
          if ("visible" === ee.overflowX && "visible" === ee.overflowY) continue;
          const Me = le.getBoundingClientRect();
          if ("auto" !== ee.overflowX && "scroll" !== ee.overflowX && "auto" !== ee.overflowY && "scroll" !== ee.overflowY) {
            if (je.left = Math.max(je.left, Me.left), je.top = Math.max(je.top, Me.top), je.right = Math.min(je.right, Me.right), je.bottom = Math.min(je.bottom, Me.bottom), je.right - je.left < 1 || je.bottom - je.top < 1) return null
          } else if (Qe.left < Me.left - 1 || Qe.top < Me.top - 1 || Qe.right > Me.right + 1 || Qe.bottom > Me.bottom + 1) return null
        }
        return je
      }(ee, le)
    }

    function pe(ee, Qe, je) {
      return document.elementFromPoint(Math.min(Qe - 1, Math.max(0, ee.x + ee.w / 2)), Math.min(je - 1, Math.max(0, ee.y + ee.h / 2)))
    }

    function ce(ee, Qe, je, le) {
      for (let Me = ee; Me && !Me.contains(Qe); Me = Me.parentElement) {
        if ("none" === getComputedStyle(Me).pointerEvents) continue;
        const ee = Me.getBoundingClientRect();
        if (ee.width * ee.height > je * le * .5) return !0
      }
      return !1
    }

    function ve(ee) {
      const Qe = document.createRange(),
        je = [];
      for (const Me of ee.childNodes) {
        var le;
        if (Me.nodeType === Node.TEXT_NODE && null !== (le = Me.textContent) && void 0 !== le && le.trim()) {
          Qe.selectNodeContents(Me);
          for (const ee of Qe.getClientRects()) ee.width >= 1 && ee.height >= 1 && je.push(Pe(ee))
        }
      }
      return je
    }
    var Se = je(4462);
    const he = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function Ge() {
      const ee = document.createElement("div");
      ee.id = we, ee.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const Qe = document.createElement("div"),
        je = document.createElement("pre");
      je.id = "touchAuditReport", je.style.cssText = "position:fixed;left:-10000px;top:0", ee.append(Qe, je), document.body.append(ee);
      let oe = "";
      (0, Se.l)("touch", (() => je.textContent));
      const Ge = () => {
        const ee = !(0, Me.s)(),
          we = function(ee) {
            const Qe = window.innerWidth,
              je = window.innerHeight,
              le = new Set(document.querySelectorAll(Ke)),
              Me = [],
              ae = [];
            for (const Ke of document.body.querySelectorAll("*")) {
              if (Ke.closest(fe)) continue;
              if ([...Ke.childNodes].some((ee => {
                  var Qe;
                  return ee.nodeType === Node.TEXT_NODE && (null === (Qe = ee.textContent) || void 0 === Qe ? void 0 : Qe.trim())
                })) && !Ke.closest("input, textarea, select") && ae.push(Ke), Ke.matches(ie)) {
                Me.push(Ke);
                continue
              }
              const ee = getComputedStyle(Ke);
              if ("none" === ee.pointerEvents) continue;
              const Qe = "pointer" === ee.cursor && (null === Ke.parentElement || "pointer" !== getComputedStyle(Ke.parentElement).cursor);
              (le.has(Ke) || Qe) && Me.push(Ke)
            }
            const Re = [],
              ne = [],
              Ye = new Map,
              re = new Map;
            for (const Ke of Me) {
              const le = me(Ke, Qe, je);
              if (!le) continue;
              const ae = Pe(le),
                oe = pe(ae, Qe, je);
              let we = null;
              const fe = Ke.matches(ie) && oe instanceof HTMLCanvasElement;
              if (oe && !Ke.contains(oe) && !fe) {
                const le = Me.find((ee => ee !== Ke && ee.contains(oe) && !ee.contains(Ke)));
                if (ee && !le || ce(oe, Ke, Qe, je)) {
                  ne.push(`${Ne(Ke)} under ${Ne(oe)}`);
                  continue
                }
                we = Ne(null !== le && void 0 !== le ? le : oe)
              }
              let ve = re.get(Ke.parentElement);
              void 0 === ve && (ve = re.size, re.set(Ke.parentElement, ve)), Ye.set(Ke, Re.length), Re.push({
                id: Re.length,
                label: Ne(Ke),
                ...ae,
                frequent: Ke.matches(Ae),
                parent: ve,
                ancestors: [],
                coveredBy: we
              })
            }
            for (const [Ke, ie] of Ye)
              for (let ee = Ke.parentElement; ee; ee = ee.parentElement) {
                const Qe = Ye.get(ee);
                void 0 !== Qe && Re[ie].ancestors.push(Qe)
              }
            const oe = [];
            for (const Ke of ae) {
              if (!me(Ke, Qe, je)) continue;
              const ee = ve(Ke);
              if (0 === ee.length) continue;
              const le = pe(ee[0], Qe, je);
              if (le && !Ke.contains(le) && !(le instanceof HTMLCanvasElement) && ce(le, Ke, Qe, je)) continue;
              const Me = [];
              for (let Qe = Ke; Qe; Qe = Qe.parentElement) {
                const ee = Ye.get(Qe);
                void 0 !== ee && Me.push(ee)
              }
              const ae = "currentCSSZoom" in Ke ? Ke.currentCSSZoom : 1,
                Re = Math.round(parseFloat(getComputedStyle(Ke).fontSize) * ae * 10) / 10;
              oe.push({
                label: Ne(Ke),
                size: Re,
                lines: ee,
                within: Me
              })
            }
            return {
              vw: Qe,
              vh: je,
              targets: Re,
              texts: oe,
              underOverlay: ne
            }
          }(ee),
          {
            vw: Ge,
            vh: Fe,
            targets: ge
          } = we,
          te = "inGame" === le.d.get("gameState") && !ee && Ge > Fe,
          Be = function(ee, Qe) {
            let {
              vw: je,
              vh: le,
              targets: Me,
              texts: re
            } = ee;
            const oe = [],
              Ke = (ee, Qe, je, le) => {
                oe.push({
                  rule: ee,
                  severity: Qe,
                  label: je.label,
                  id: je.id,
                  detail: le
                })
              },
              ie = Re(je, le);
            for (const Re of Me) {
              const ee = Math.min(Re.w, Re.h);
              if ((Re.x < -1 || Re.y < -1 || Re.x + Re.w > je + 1 || Re.y + Re.h > le + 1) && Ke("off-screen", "error", Re, `${Re.w}\xd7${Re.h} at ${Re.x},${Re.y} runs off the ${je}\xd7${le} screen`), null !== Re.coveredBy && Ke("covered", "error", Re, `a tap on its centre lands on ${Re.coveredBy}`), ee < ae.minTarget ? Ke("too-small", Re.ancestors.length > 0 ? "warn" : "error", Re, `${Re.w}\xd7${Re.h}, under ${ae.minTarget} px`) : Re.frequent && ee < ae.minFrequent && Ke("small-frequent", "warn", Re, `pressed constantly but ${Re.w}\xd7${Re.h}, under ${ae.minFrequent} px`), Qe && Re.frequent) {
                const ee = Re.x + Re.w / 2,
                  Qe = Re.y + Re.h / 2,
                  Me = Math.min(Math.hypot(ee, le - Qe), Math.hypot(je - ee, le - Qe));
                Me > ae.reachPx && Ke("out-of-reach", "warn", Re, `centre ${Math.round(Me)} px from the nearer thumb, beyond ${ae.reachPx} px`)
              }
              Qe && Ye(Re, ie) > 0 && Ke("in-play-area", "warn", Re, "in the middle of the screen, where players look and tap to play")
            }
            for (let Re = 0; Re < Me.length; Re++)
              for (let ee = Re + 1; ee < Me.length; ee++) {
                const Qe = Me[Re],
                  je = Me[ee];
                if (Qe.ancestors.includes(je.id) || je.ancestors.includes(Qe.id)) continue;
                const le = Math.round(ne(Qe, je)),
                  re = Qe.parent === je.parent && (0 === le || Qe.w === je.w && Qe.h === je.h);
                Ye(Qe, je) > 1 ? (Ke("overlap", "error", Qe, `overlaps ${je.label}: a tap there is ambiguous`), Ke("overlap", "error", je, `overlaps ${Qe.label}: a tap there is ambiguous`)) : !re && le < ae.minGap && (Ke("crowded", "warn", Qe, `${le} px from ${je.label}, under ${ae.minGap} px`), Ke("crowded", "warn", je, `${le} px from ${Qe.label}, under ${ae.minGap} px`))
              }
            for (const Re of re) {
              Re.size < ae.minText && oe.push({
                rule: "small-text",
                severity: "warn",
                label: Re.label,
                id: null,
                detail: `${Re.size} px text, under ${ae.minText} px`
              });
              for (const ee of Me) {
                const Qe = Re.lines.some((Qe => Ye(Qe, ee) > 1));
                !Re.within.includes(ee.id) && Qe && Ke("text-over-target", "warn", ee, `${Re.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return oe
          }(we, te);
        let ze = `<svg width="${Ge}" height="${Fe}" style="position:absolute;inset:0">`;
        if (te) {
          for (const Qe of [0, Ge]) ze += `<circle cx="${Qe}" cy="${Fe}" r="${ae.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const ee = Re(Ge, Fe);
          ze += `<rect x="${ee.x}" y="${ee.y}" width="${ee.w}" height="${ee.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        Qe.innerHTML = `${ze}</svg>`;
        for (const je of ge) {
          const ee = he[re(je.id, Be)],
            le = document.createElement("div");
          le.style.cssText = `position:absolute;left:${je.x}px;top:${je.y}px;width:${je.w}px;height:${je.h}px;box-sizing:border-box;border:2px solid ${ee}`;
          const Me = document.createElement("span");
          Me.textContent = `${je.w}\xd7${je.h}`, Me.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${ee};color:#000`, le.append(Me), Qe.append(le)
        }
        const Le = Be.filter((ee => "error" === ee.severity)),
          Te = Be.filter((ee => "warn" === ee.severity)),
          Ue = ge.map((ee => Math.min(ee.w, ee.h))),
          qe = `touch audit ${Ge}\xd7${Fe}${te?", game HUD":""}: ${ge.length} targets${Ue.length>0?`, smallest ${Math.min(...Ue)} px`:""}, ${Le.length} errors, ${Te.length} warnings`;
        je.textContent = [qe, ...[...Le, ...Te].map((ee => `${ee.severity} ${ee.rule}: ${ee.label}: ${ee.detail}`)), ...we.underOverlay.map((ee => `left out: ${ee}`)), "targets:", ...ge.map((ee => `${ee.label} ${ee.w}\xd7${ee.h} at ${ee.x},${ee.y}${ee.frequent?" (frequent)":""}`))].join("\n"), qe !== oe && (oe = qe, (0, Se.p)("touch", qe))
      };
      Ge(), setInterval(Ge, 2e3)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);