export const id = 78;
export const ids = [78];
export const modules = {
  6855: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      startTouchAudit: () => Fr
    });
    var mr = or(20),
      xr = or(1432);
    const Vr = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    };

    function Zr(rr, Wr) {
      return {
        x: Math.round(.3 * rr),
        y: Math.round(.2 * Wr),
        w: Math.round(.4 * rr),
        h: Math.round(.55 * Wr)
      }
    }

    function dr(rr, Wr) {
      const or = Math.max(rr.x - (Wr.x + Wr.w), Wr.x - (rr.x + rr.w), 0),
        mr = Math.max(rr.y - (Wr.y + Wr.h), Wr.y - (rr.y + rr.h), 0);
      return Math.hypot(or, mr)
    }

    function Rr(rr, Wr) {
      const or = Math.min(rr.x + rr.w, Wr.x + Wr.w) - Math.max(rr.x, Wr.x),
        mr = Math.min(rr.y + rr.h, Wr.y + Wr.h) - Math.max(rr.y, Wr.y);
      return or > 0 && mr > 0 ? or * mr : 0
    }

    function gr(rr, Wr) {
      let or = "ok";
      for (const mr of Wr)
        if (mr.id === rr) {
          if ("error" === mr.severity) return "error";
          or = "warn"
        } return or
    }
    var Xr = or(2460);
    const nr = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      Sr = ".TouchKeyHit.CanvasZone",
      Er = ".JumpKey, .CrouchKey, .TouchActionKey",
      Br = "touchAuditLayer",
      Nr = `#${Br}, .HudPreviewInGameUi`;

    function Ur(rr) {
      var Wr, or;
      const mr = [...rr.classList].slice(0, 2).map((rr => `.${rr}`)).join(""),
        xr = (null !== (Wr = null !== (or = rr.getAttribute("aria-label")) && void 0 !== or ? or : rr.textContent) && void 0 !== Wr ? Wr : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${rr.tagName.toLowerCase()}${mr}${xr?` "${xr}"`:""}`
    }

    function zr(rr) {
      const Wr = Math.round(rr.left),
        or = Math.round(rr.top);
      return {
        x: Wr,
        y: or,
        w: Math.round(rr.right) - Wr,
        h: Math.round(rr.bottom) - or
      }
    }

    function Dr(rr, Wr, or) {
      if (!(0, Xr.e)(rr)) return null;
      const mr = rr.getBoundingClientRect(),
        xr = mr.right <= 0 || mr.bottom <= 0 || mr.left >= Wr || mr.top >= or;
      return mr.width < 1 || mr.height < 1 || xr ? null : function(rr, Wr) {
        const or = {
          left: Wr.left,
          top: Wr.top,
          right: Wr.right,
          bottom: Wr.bottom
        };
        for (let mr = rr.parentElement; mr && mr !== document.body; mr = mr.parentElement) {
          const rr = getComputedStyle(mr);
          if ("visible" === rr.overflowX && "visible" === rr.overflowY) continue;
          const xr = mr.getBoundingClientRect();
          if ("auto" !== rr.overflowX && "scroll" !== rr.overflowX && "auto" !== rr.overflowY && "scroll" !== rr.overflowY) {
            if (or.left = Math.max(or.left, xr.left), or.top = Math.max(or.top, xr.top), or.right = Math.min(or.right, xr.right), or.bottom = Math.min(or.bottom, xr.bottom), or.right - or.left < 1 || or.bottom - or.top < 1) return null
          } else if (Wr.left < xr.left - 1 || Wr.top < xr.top - 1 || Wr.right > xr.right + 1 || Wr.bottom > xr.bottom + 1) return null
        }
        return or
      }(rr, mr)
    }

    function pr(rr, Wr, or) {
      return document.elementFromPoint(Math.min(Wr - 1, Math.max(0, rr.x + rr.w / 2)), Math.min(or - 1, Math.max(0, rr.y + rr.h / 2)))
    }

    function Kr(rr, Wr, or, mr) {
      for (let xr = rr; xr && !xr.contains(Wr); xr = xr.parentElement) {
        if ("none" === getComputedStyle(xr).pointerEvents) continue;
        const rr = xr.getBoundingClientRect();
        if (rr.width * rr.height > or * mr * .5) return !0
      }
      return !1
    }

    function Lr(rr) {
      const Wr = document.createRange(),
        or = [];
      for (const xr of rr.childNodes) {
        var mr;
        if (xr.nodeType === Node.TEXT_NODE && null !== (mr = xr.textContent) && void 0 !== mr && mr.trim()) {
          Wr.selectNodeContents(xr);
          for (const rr of Wr.getClientRects()) rr.width >= 1 && rr.height >= 1 && or.push(zr(rr))
        }
      }
      return or
    }
    var lr = or(2763);
    const Qr = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function Fr() {
      const rr = document.createElement("div");
      rr.id = Br, rr.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const Wr = document.createElement("div"),
        or = document.createElement("pre");
      or.id = "touchAuditReport", or.style.cssText = "position:fixed;left:-10000px;top:0", rr.append(Wr, or), document.body.append(rr);
      let Xr = "";
      (0, lr.i)("touch", (() => or.textContent));
      const Fr = () => {
        const rr = !(0, xr.x)(),
          Br = function(rr) {
            const Wr = window.innerWidth,
              or = window.innerHeight,
              mr = new Set(document.querySelectorAll(nr)),
              xr = [],
              Vr = [];
            for (const nr of document.body.querySelectorAll("*")) {
              if (nr.closest(Nr)) continue;
              if ([...nr.childNodes].some((rr => {
                  var Wr;
                  return rr.nodeType === Node.TEXT_NODE && (null === (Wr = rr.textContent) || void 0 === Wr ? void 0 : Wr.trim())
                })) && !nr.closest("input, textarea, select") && Vr.push(nr), nr.matches(Sr)) {
                xr.push(nr);
                continue
              }
              const rr = getComputedStyle(nr);
              if ("none" === rr.pointerEvents) continue;
              const Wr = "pointer" === rr.cursor && (null === nr.parentElement || "pointer" !== getComputedStyle(nr.parentElement).cursor);
              (mr.has(nr) || Wr) && xr.push(nr)
            }
            const Zr = [],
              dr = [],
              Rr = new Map,
              gr = new Map;
            for (const nr of xr) {
              const mr = Dr(nr, Wr, or);
              if (!mr) continue;
              const Vr = zr(mr),
                Xr = pr(Vr, Wr, or);
              let Br = null;
              const Nr = nr.matches(Sr) && Xr instanceof HTMLCanvasElement;
              if (Xr && !nr.contains(Xr) && !Nr) {
                const mr = xr.find((rr => rr !== nr && rr.contains(Xr) && !rr.contains(nr)));
                if (rr && !mr || Kr(Xr, nr, Wr, or)) {
                  dr.push(`${Ur(nr)} under ${Ur(Xr)}`);
                  continue
                }
                Br = Ur(null !== mr && void 0 !== mr ? mr : Xr)
              }
              let Lr = gr.get(nr.parentElement);
              void 0 === Lr && (Lr = gr.size, gr.set(nr.parentElement, Lr)), Rr.set(nr, Zr.length), Zr.push({
                id: Zr.length,
                label: Ur(nr),
                ...Vr,
                frequent: nr.matches(Er),
                parent: Lr,
                ancestors: [],
                coveredBy: Br
              })
            }
            for (const [nr, Sr] of Rr)
              for (let rr = nr.parentElement; rr; rr = rr.parentElement) {
                const Wr = Rr.get(rr);
                void 0 !== Wr && Zr[Sr].ancestors.push(Wr)
              }
            const Xr = [];
            for (const nr of Vr) {
              if (!Dr(nr, Wr, or)) continue;
              const rr = Lr(nr);
              if (0 === rr.length) continue;
              const mr = pr(rr[0], Wr, or);
              if (mr && !nr.contains(mr) && !(mr instanceof HTMLCanvasElement) && Kr(mr, nr, Wr, or)) continue;
              const xr = [];
              for (let Wr = nr; Wr; Wr = Wr.parentElement) {
                const rr = Rr.get(Wr);
                void 0 !== rr && xr.push(rr)
              }
              const Vr = "currentCSSZoom" in nr ? nr.currentCSSZoom : 1,
                Zr = Math.round(parseFloat(getComputedStyle(nr).fontSize) * Vr * 10) / 10;
              Xr.push({
                label: Ur(nr),
                size: Zr,
                lines: rr,
                within: xr
              })
            }
            return {
              vw: Wr,
              vh: or,
              targets: Zr,
              texts: Xr,
              underOverlay: dr
            }
          }(rr),
          {
            vw: Fr,
            vh: ar,
            targets: Cr
          } = Br,
          Ar = "inGame" === mr.d.get("gameState") && !rr && Fr > ar,
          fr = function(rr, Wr) {
            let {
              vw: or,
              vh: mr,
              targets: xr,
              texts: gr
            } = rr;
            const Xr = [],
              nr = (rr, Wr, or, mr) => {
                Xr.push({
                  rule: rr,
                  severity: Wr,
                  label: or.label,
                  id: or.id,
                  detail: mr
                })
              },
              Sr = Zr(or, mr);
            for (const Zr of xr) {
              const rr = Math.min(Zr.w, Zr.h);
              if ((Zr.x < -1 || Zr.y < -1 || Zr.x + Zr.w > or + 1 || Zr.y + Zr.h > mr + 1) && nr("off-screen", "error", Zr, `${Zr.w}\xd7${Zr.h} at ${Zr.x},${Zr.y} runs off the ${or}\xd7${mr} screen`), null !== Zr.coveredBy && nr("covered", "error", Zr, `a tap on its centre lands on ${Zr.coveredBy}`), rr < Vr.minTarget ? nr("too-small", Zr.ancestors.length > 0 ? "warn" : "error", Zr, `${Zr.w}\xd7${Zr.h}, under ${Vr.minTarget} px`) : Zr.frequent && rr < Vr.minFrequent && nr("small-frequent", "warn", Zr, `pressed constantly but ${Zr.w}\xd7${Zr.h}, under ${Vr.minFrequent} px`), Wr && Zr.frequent) {
                const rr = Zr.x + Zr.w / 2,
                  Wr = Zr.y + Zr.h / 2,
                  xr = Math.min(Math.hypot(rr, mr - Wr), Math.hypot(or - rr, mr - Wr));
                xr > Vr.reachPx && nr("out-of-reach", "warn", Zr, `centre ${Math.round(xr)} px from the nearer thumb, beyond ${Vr.reachPx} px`)
              }
              Wr && Rr(Zr, Sr) > 0 && nr("in-play-area", "warn", Zr, "in the middle of the screen, where players look and tap to play")
            }
            for (let Zr = 0; Zr < xr.length; Zr++)
              for (let rr = Zr + 1; rr < xr.length; rr++) {
                const Wr = xr[Zr],
                  or = xr[rr];
                if (Wr.ancestors.includes(or.id) || or.ancestors.includes(Wr.id)) continue;
                const mr = Math.round(dr(Wr, or)),
                  gr = Wr.parent === or.parent && (0 === mr || Wr.w === or.w && Wr.h === or.h);
                Rr(Wr, or) > 1 ? (nr("overlap", "error", Wr, `overlaps ${or.label}: a tap there is ambiguous`), nr("overlap", "error", or, `overlaps ${Wr.label}: a tap there is ambiguous`)) : !gr && mr < Vr.minGap && (nr("crowded", "warn", Wr, `${mr} px from ${or.label}, under ${Vr.minGap} px`), nr("crowded", "warn", or, `${mr} px from ${Wr.label}, under ${Vr.minGap} px`))
              }
            for (const Zr of gr) {
              Zr.size < Vr.minText && Xr.push({
                rule: "small-text",
                severity: "warn",
                label: Zr.label,
                id: null,
                detail: `${Zr.size} px text, under ${Vr.minText} px`
              });
              for (const rr of xr) {
                const Wr = Zr.lines.some((Wr => Rr(Wr, rr) > 1));
                !Zr.within.includes(rr.id) && Wr && nr("text-over-target", "warn", rr, `${Zr.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return Xr
          }(Br, Ar);
        let wr = `<svg width="${Fr}" height="${ar}" style="position:absolute;inset:0">`;
        if (Ar) {
          for (const Wr of [0, Fr]) wr += `<circle cx="${Wr}" cy="${ar}" r="${Vr.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const rr = Zr(Fr, ar);
          wr += `<rect x="${rr.x}" y="${rr.y}" width="${rr.w}" height="${rr.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        Wr.innerHTML = `${wr}</svg>`;
        for (const or of Cr) {
          const rr = Qr[gr(or.id, fr)],
            mr = document.createElement("div");
          mr.style.cssText = `position:absolute;left:${or.x}px;top:${or.y}px;width:${or.w}px;height:${or.h}px;box-sizing:border-box;border:2px solid ${rr}`;
          const xr = document.createElement("span");
          xr.textContent = `${or.w}\xd7${or.h}`, xr.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${rr};color:#000`, mr.append(xr), Wr.append(mr)
        }
        const Or = fr.filter((rr => "error" === rr.severity)),
          kr = fr.filter((rr => "warn" === rr.severity)),
          hr = Cr.map((rr => Math.min(rr.w, rr.h))),
          cr = `touch audit ${Fr}\xd7${ar}${Ar?", game HUD":""}: ${Cr.length} targets${hr.length>0?`, smallest ${Math.min(...hr)} px`:""}, ${Or.length} errors, ${kr.length} warnings`;
        or.textContent = [cr, ...[...Or, ...kr].map((rr => `${rr.severity} ${rr.rule}: ${rr.label}: ${rr.detail}`)), ...Br.underOverlay.map((rr => `left out: ${rr}`)), "targets:", ...Cr.map((rr => `${rr.label} ${rr.w}\xd7${rr.h} at ${rr.x},${rr.y}${rr.frequent?" (frequent)":""}`))].join("\n"), cr !== Xr && (Xr = cr, (0, lr.k)("touch", cr))
      };
      Fr(), setInterval(Fr, 2e3)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);