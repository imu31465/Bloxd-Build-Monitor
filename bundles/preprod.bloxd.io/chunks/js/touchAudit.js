export const id = 83;
export const ids = [83];
export const modules = {
  7690: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      startTouchAudit: () => je
    });
    var Me = Ne(23),
      qe = Ne(1663),
      ye = Ne(7697);

    function Ye(ee, Pe) {
      return {
        x: Math.round(.3 * ee),
        y: Math.round(.2 * Pe),
        w: Math.round(.4 * ee),
        h: Math.round(.55 * Pe)
      }
    }

    function te(ee, Pe) {
      const Ne = Math.max(ee.x - (Pe.x + Pe.w), Pe.x - (ee.x + ee.w), 0),
        Me = Math.max(ee.y - (Pe.y + Pe.h), Pe.y - (ee.y + ee.h), 0);
      return Math.hypot(Ne, Me)
    }

    function le(ee, Pe) {
      const Ne = Math.min(ee.x + ee.w, Pe.x + Pe.w) - Math.max(ee.x, Pe.x),
        Me = Math.min(ee.y + ee.h, Pe.y + Pe.h) - Math.max(ee.y, Pe.y);
      return Ne > 0 && Me > 0 ? Ne * Me : 0
    }

    function se(ee, Pe) {
      let Ne = "ok";
      for (const Me of Pe)
        if (Me.id === ee) {
          if ("error" === Me.severity) return "error";
          Ne = "warn"
        } return Ne
    }
    var Qe = Ne(2830);
    const xe = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      Re = ".TouchKeyHit.CanvasZone",
      Le = ".JumpKey, .CrouchKey, .TouchActionKey",
      me = "touchAuditLayer",
      he = `#${me}, .HudPreviewInGameUi`;

    function ue(ee) {
      var Pe, Ne;
      const Me = [...ee.classList].slice(0, 2).map((ee => `.${ee}`)).join(""),
        qe = (null !== (Pe = null !== (Ne = ee.getAttribute("aria-label")) && void 0 !== Ne ? Ne : ee.textContent) && void 0 !== Pe ? Pe : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${ee.tagName.toLowerCase()}${Me}${qe?` "${qe}"`:""}`
    }

    function He(ee) {
      const Pe = Math.round(ee.left),
        Ne = Math.round(ee.top);
      return {
        x: Pe,
        y: Ne,
        w: Math.round(ee.right) - Pe,
        h: Math.round(ee.bottom) - Ne
      }
    }

    function Xe(ee, Pe, Ne) {
      if (!(0, Qe.b)(ee)) return null;
      const Me = ee.getBoundingClientRect(),
        qe = Me.right <= 0 || Me.bottom <= 0 || Me.left >= Pe || Me.top >= Ne;
      return Me.width < 1 || Me.height < 1 || qe ? null : function(ee, Pe) {
        const Ne = {
          left: Pe.left,
          top: Pe.top,
          right: Pe.right,
          bottom: Pe.bottom
        };
        for (let Me = ee.parentElement; Me && Me !== document.body; Me = Me.parentElement) {
          const ee = getComputedStyle(Me);
          if ("visible" === ee.overflowX && "visible" === ee.overflowY) continue;
          const qe = Me.getBoundingClientRect();
          if ("auto" !== ee.overflowX && "scroll" !== ee.overflowX && "auto" !== ee.overflowY && "scroll" !== ee.overflowY) {
            if (Ne.left = Math.max(Ne.left, qe.left), Ne.top = Math.max(Ne.top, qe.top), Ne.right = Math.min(Ne.right, qe.right), Ne.bottom = Math.min(Ne.bottom, qe.bottom), Ne.right - Ne.left < 1 || Ne.bottom - Ne.top < 1) return null
          } else if (Pe.left < qe.left - 1 || Pe.top < qe.top - 1 || Pe.right > qe.right + 1 || Pe.bottom > qe.bottom + 1) return null
        }
        return Ne
      }(ee, Me)
    }

    function de(ee, Pe, Ne) {
      return document.elementFromPoint(Math.min(Pe - 1, Math.max(0, ee.x + ee.w / 2)), Math.min(Ne - 1, Math.max(0, ee.y + ee.h / 2)))
    }

    function Ve(ee, Pe, Ne, Me) {
      for (let qe = ee; qe && !qe.contains(Pe); qe = qe.parentElement) {
        if ("none" === getComputedStyle(qe).pointerEvents) continue;
        const ee = qe.getBoundingClientRect();
        if (ee.width * ee.height > Ne * Me * .5) return !0
      }
      return !1
    }

    function Fe(ee) {
      const Pe = document.createRange(),
        Ne = [];
      for (const qe of ee.childNodes) {
        var Me;
        if (qe.nodeType === Node.TEXT_NODE && null !== (Me = qe.textContent) && void 0 !== Me && Me.trim()) {
          Pe.selectNodeContents(qe);
          for (const ee of Pe.getClientRects()) ee.width >= 1 && ee.height >= 1 && Ne.push(He(ee))
        }
      }
      return Ne
    }
    var Se = Ne(1723);
    const Ze = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function je() {
      const ee = document.createElement("div");
      ee.id = me, ee.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const Pe = document.createElement("div"),
        Ne = document.createElement("pre");
      Ne.id = "touchAuditReport", Ne.style.cssText = "position:fixed;left:-10000px;top:0", ee.append(Pe, Ne), document.body.append(ee);
      let Qe = "";
      (0, Se.h)("touch", (() => Ne.textContent));
      const je = () => {
        const ee = !(0, qe.E)(),
          me = function(ee) {
            const Pe = window.innerWidth,
              Ne = window.innerHeight,
              Me = new Set(document.querySelectorAll(xe)),
              qe = [],
              ye = [];
            for (const xe of document.body.querySelectorAll("*")) {
              if (xe.closest(he)) continue;
              if ([...xe.childNodes].some((ee => {
                  var Pe;
                  return ee.nodeType === Node.TEXT_NODE && (null === (Pe = ee.textContent) || void 0 === Pe ? void 0 : Pe.trim())
                })) && !xe.closest("input, textarea, select") && ye.push(xe), xe.matches(Re)) {
                qe.push(xe);
                continue
              }
              const ee = getComputedStyle(xe);
              if ("none" === ee.pointerEvents) continue;
              const Pe = "pointer" === ee.cursor && (null === xe.parentElement || "pointer" !== getComputedStyle(xe.parentElement).cursor);
              (Me.has(xe) || Pe) && qe.push(xe)
            }
            const Ye = [],
              te = [],
              le = new Map,
              se = new Map;
            for (const xe of qe) {
              const Me = Xe(xe, Pe, Ne);
              if (!Me) continue;
              const ye = He(Me),
                Qe = de(ye, Pe, Ne);
              let me = null;
              const he = xe.matches(Re) && Qe instanceof HTMLCanvasElement;
              if (Qe && !xe.contains(Qe) && !he) {
                const Me = qe.find((ee => ee !== xe && ee.contains(Qe) && !ee.contains(xe)));
                if (ee && !Me || Ve(Qe, xe, Pe, Ne)) {
                  te.push(`${ue(xe)} under ${ue(Qe)}`);
                  continue
                }
                me = ue(null !== Me && void 0 !== Me ? Me : Qe)
              }
              let Fe = se.get(xe.parentElement);
              void 0 === Fe && (Fe = se.size, se.set(xe.parentElement, Fe)), le.set(xe, Ye.length), Ye.push({
                id: Ye.length,
                label: ue(xe),
                ...ye,
                frequent: xe.matches(Le),
                parent: Fe,
                ancestors: [],
                coveredBy: me
              })
            }
            for (const [xe, Re] of le)
              for (let ee = xe.parentElement; ee; ee = ee.parentElement) {
                const Pe = le.get(ee);
                void 0 !== Pe && Ye[Re].ancestors.push(Pe)
              }
            const Qe = [];
            for (const xe of ye) {
              if (!Xe(xe, Pe, Ne)) continue;
              const ee = Fe(xe);
              if (0 === ee.length) continue;
              const Me = de(ee[0], Pe, Ne);
              if (Me && !xe.contains(Me) && !(Me instanceof HTMLCanvasElement) && Ve(Me, xe, Pe, Ne)) continue;
              const qe = [];
              for (let Pe = xe; Pe; Pe = Pe.parentElement) {
                const ee = le.get(Pe);
                void 0 !== ee && qe.push(ee)
              }
              const ye = "currentCSSZoom" in xe ? xe.currentCSSZoom : 1,
                Ye = Math.round(parseFloat(getComputedStyle(xe).fontSize) * ye * 10) / 10;
              Qe.push({
                label: ue(xe),
                size: Ye,
                lines: ee,
                within: qe
              })
            }
            return {
              vw: Pe,
              vh: Ne,
              targets: Ye,
              texts: Qe,
              underOverlay: te
            }
          }(ee),
          {
            vw: je,
            vh: Ke,
            targets: ze
          } = me,
          We = "inGame" === Me.d.get("gameState") && !ee && je > Ke,
          ke = function(ee, Pe) {
            let {
              vw: Ne,
              vh: Me,
              targets: qe,
              texts: se
            } = ee;
            const Qe = [],
              xe = (ee, Pe, Ne, Me) => {
                Qe.push({
                  rule: ee,
                  severity: Pe,
                  label: Ne.label,
                  id: Ne.id,
                  detail: Me
                })
              },
              Re = Ye(Ne, Me);
            for (const Ye of qe) {
              const ee = Math.min(Ye.w, Ye.h);
              if ((Ye.x < -1 || Ye.y < -1 || Ye.x + Ye.w > Ne + 1 || Ye.y + Ye.h > Me + 1) && xe("off-screen", "error", Ye, `${Ye.w}\xd7${Ye.h} at ${Ye.x},${Ye.y} runs off the ${Ne}\xd7${Me} screen`), null !== Ye.coveredBy && xe("covered", "error", Ye, `a tap on its centre lands on ${Ye.coveredBy}`), ee < ye.d.minTarget ? xe("too-small", Ye.ancestors.length > 0 ? "warn" : "error", Ye, `${Ye.w}\xd7${Ye.h}, under ${ye.d.minTarget} px`) : Ye.frequent && ee < ye.d.minFrequent && xe("small-frequent", "warn", Ye, `pressed constantly but ${Ye.w}\xd7${Ye.h}, under ${ye.d.minFrequent} px`), Pe && Ye.frequent) {
                const ee = Ye.x + Ye.w / 2,
                  Pe = Ye.y + Ye.h / 2,
                  qe = Math.min(Math.hypot(ee, Me - Pe), Math.hypot(Ne - ee, Me - Pe));
                qe > ye.d.reachPx && xe("out-of-reach", "warn", Ye, `centre ${Math.round(qe)} px from the nearer thumb, beyond ${ye.d.reachPx} px`)
              }
              Pe && le(Ye, Re) > 0 && xe("in-play-area", "warn", Ye, "in the middle of the screen, where players look and tap to play")
            }
            for (let Ye = 0; Ye < qe.length; Ye++)
              for (let ee = Ye + 1; ee < qe.length; ee++) {
                const Pe = qe[Ye],
                  Ne = qe[ee];
                if (Pe.ancestors.includes(Ne.id) || Ne.ancestors.includes(Pe.id)) continue;
                const Me = Math.round(te(Pe, Ne)),
                  se = Pe.parent === Ne.parent && (0 === Me || Pe.w === Ne.w && Pe.h === Ne.h);
                le(Pe, Ne) > 1 ? (xe("overlap", "error", Pe, `overlaps ${Ne.label}: a tap there is ambiguous`), xe("overlap", "error", Ne, `overlaps ${Pe.label}: a tap there is ambiguous`)) : !se && Me < ye.d.minGap && (xe("crowded", "warn", Pe, `${Me} px from ${Ne.label}, under ${ye.d.minGap} px`), xe("crowded", "warn", Ne, `${Me} px from ${Pe.label}, under ${ye.d.minGap} px`))
              }
            for (const Ye of se) {
              Ye.size < ye.d.minText && Qe.push({
                rule: "small-text",
                severity: "warn",
                label: Ye.label,
                id: null,
                detail: `${Ye.size} px text, under ${ye.d.minText} px`
              });
              for (const ee of qe) {
                const Pe = Ye.lines.some((Pe => le(Pe, ee) > 1));
                !Ye.within.includes(ee.id) && Pe && xe("text-over-target", "warn", ee, `${Ye.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return Qe
          }(me, We);
        let De = `<svg width="${je}" height="${Ke}" style="position:absolute;inset:0">`;
        if (We) {
          for (const Pe of [0, je]) De += `<circle cx="${Pe}" cy="${Ke}" r="${ye.d.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const ee = Ye(je, Ke);
          De += `<rect x="${ee.x}" y="${ee.y}" width="${ee.w}" height="${ee.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        Pe.innerHTML = `${De}</svg>`;
        for (const Ne of ze) {
          const ee = Ze[se(Ne.id, ke)],
            Me = document.createElement("div");
          Me.style.cssText = `position:absolute;left:${Ne.x}px;top:${Ne.y}px;width:${Ne.w}px;height:${Ne.h}px;box-sizing:border-box;border:2px solid ${ee}`;
          const qe = document.createElement("span");
          qe.textContent = `${Ne.w}\xd7${Ne.h}`, qe.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${ee};color:#000`, Me.append(qe), Pe.append(Me)
        }
        const Je = ke.filter((ee => "error" === ee.severity)),
          ve = ke.filter((ee => "warn" === ee.severity)),
          pe = ze.map((ee => Math.min(ee.w, ee.h))),
          Ae = `touch audit ${je}\xd7${Ke}${We?", game HUD":""}: ${ze.length} targets${pe.length>0?`, smallest ${Math.min(...pe)} px`:""}, ${Je.length} errors, ${ve.length} warnings`;
        Ne.textContent = [Ae, ...[...Je, ...ve].map((ee => `${ee.severity} ${ee.rule}: ${ee.label}: ${ee.detail}`)), ...me.underOverlay.map((ee => `left out: ${ee}`)), "targets:", ...ze.map((ee => `${ee.label} ${ee.w}\xd7${ee.h} at ${ee.x},${ee.y}${ee.frequent?" (frequent)":""}`))].join("\n"), Ae !== Qe && (Qe = Ae, (0, Se.l)("touch", Ae))
      };
      je(), setInterval(je, 2e3)
    }
  },
  7697: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Me
    });
    const Me = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);