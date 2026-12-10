export const id = 77;
export const ids = [77];
export const modules = {
  7078: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      startTouchAudit: () => wN
    });
    var tN = eN(21),
      ON = eN(1531);
    const VN = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    };

    function uN(NN, nN) {
      return {
        x: Math.round(.3 * NN),
        y: Math.round(.2 * nN),
        w: Math.round(.4 * NN),
        h: Math.round(.55 * nN)
      }
    }

    function KN(NN, nN) {
      const eN = Math.max(NN.x - (nN.x + nN.w), nN.x - (NN.x + NN.w), 0),
        tN = Math.max(NN.y - (nN.y + nN.h), nN.y - (NN.y + NN.h), 0);
      return Math.hypot(eN, tN)
    }

    function HN(NN, nN) {
      const eN = Math.min(NN.x + NN.w, nN.x + nN.w) - Math.max(NN.x, nN.x),
        tN = Math.min(NN.y + NN.h, nN.y + nN.h) - Math.max(NN.y, nN.y);
      return eN > 0 && tN > 0 ? eN * tN : 0
    }

    function FN(NN, nN) {
      let eN = "ok";
      for (const tN of nN)
        if (tN.id === NN) {
          if ("error" === tN.severity) return "error";
          eN = "warn"
        } return eN
    }
    var fN = eN(2588);
    const rN = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      dN = ".TouchKeyHit.CanvasZone",
      LN = ".JumpKey, .CrouchKey, .TouchActionKey",
      BN = "touchAuditLayer",
      jN = `#${BN}, .HudPreviewInGameUi`;

    function TN(NN) {
      var nN, eN;
      const tN = [...NN.classList].slice(0, 2).map((NN => `.${NN}`)).join(""),
        ON = (null !== (nN = null !== (eN = NN.getAttribute("aria-label")) && void 0 !== eN ? eN : NN.textContent) && void 0 !== nN ? nN : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${NN.tagName.toLowerCase()}${tN}${ON?` "${ON}"`:""}`
    }

    function hN(NN) {
      const nN = Math.round(NN.left),
        eN = Math.round(NN.top);
      return {
        x: nN,
        y: eN,
        w: Math.round(NN.right) - nN,
        h: Math.round(NN.bottom) - eN
      }
    }

    function RN(NN, nN, eN) {
      if (!(0, fN.c)(NN)) return null;
      const tN = NN.getBoundingClientRect(),
        ON = tN.right <= 0 || tN.bottom <= 0 || tN.left >= nN || tN.top >= eN;
      return tN.width < 1 || tN.height < 1 || ON ? null : function(NN, nN) {
        const eN = {
          left: nN.left,
          top: nN.top,
          right: nN.right,
          bottom: nN.bottom
        };
        for (let tN = NN.parentElement; tN && tN !== document.body; tN = tN.parentElement) {
          const NN = getComputedStyle(tN);
          if ("visible" === NN.overflowX && "visible" === NN.overflowY) continue;
          const ON = tN.getBoundingClientRect();
          if ("auto" !== NN.overflowX && "scroll" !== NN.overflowX && "auto" !== NN.overflowY && "scroll" !== NN.overflowY) {
            if (eN.left = Math.max(eN.left, ON.left), eN.top = Math.max(eN.top, ON.top), eN.right = Math.min(eN.right, ON.right), eN.bottom = Math.min(eN.bottom, ON.bottom), eN.right - eN.left < 1 || eN.bottom - eN.top < 1) return null
          } else if (nN.left < ON.left - 1 || nN.top < ON.top - 1 || nN.right > ON.right + 1 || nN.bottom > ON.bottom + 1) return null
        }
        return eN
      }(NN, tN)
    }

    function XN(NN, nN, eN) {
      return document.elementFromPoint(Math.min(nN - 1, Math.max(0, NN.x + NN.w / 2)), Math.min(eN - 1, Math.max(0, NN.y + NN.h / 2)))
    }

    function YN(NN, nN, eN, tN) {
      for (let ON = NN; ON && !ON.contains(nN); ON = ON.parentElement) {
        if ("none" === getComputedStyle(ON).pointerEvents) continue;
        const NN = ON.getBoundingClientRect();
        if (NN.width * NN.height > eN * tN * .5) return !0
      }
      return !1
    }

    function gN(NN) {
      const nN = document.createRange(),
        eN = [];
      for (const ON of NN.childNodes) {
        var tN;
        if (ON.nodeType === Node.TEXT_NODE && null !== (tN = ON.textContent) && void 0 !== tN && tN.trim()) {
          nN.selectNodeContents(ON);
          for (const NN of nN.getClientRects()) NN.width >= 1 && NN.height >= 1 && eN.push(hN(NN))
        }
      }
      return eN
    }
    var JN = eN(2892);
    const iN = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function wN() {
      const NN = document.createElement("div");
      NN.id = BN, NN.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const nN = document.createElement("div"),
        eN = document.createElement("pre");
      eN.id = "touchAuditReport", eN.style.cssText = "position:fixed;left:-10000px;top:0", NN.append(nN, eN), document.body.append(NN);
      let fN = "";
      (0, JN.k)("touch", (() => eN.textContent));
      const wN = () => {
        const NN = !(0, ON.A)(),
          BN = function(NN) {
            const nN = window.innerWidth,
              eN = window.innerHeight,
              tN = new Set(document.querySelectorAll(rN)),
              ON = [],
              VN = [];
            for (const rN of document.body.querySelectorAll("*")) {
              if (rN.closest(jN)) continue;
              if ([...rN.childNodes].some((NN => {
                  var nN;
                  return NN.nodeType === Node.TEXT_NODE && (null === (nN = NN.textContent) || void 0 === nN ? void 0 : nN.trim())
                })) && !rN.closest("input, textarea, select") && VN.push(rN), rN.matches(dN)) {
                ON.push(rN);
                continue
              }
              const NN = getComputedStyle(rN);
              if ("none" === NN.pointerEvents) continue;
              const nN = "pointer" === NN.cursor && (null === rN.parentElement || "pointer" !== getComputedStyle(rN.parentElement).cursor);
              (tN.has(rN) || nN) && ON.push(rN)
            }
            const uN = [],
              KN = [],
              HN = new Map,
              FN = new Map;
            for (const rN of ON) {
              const tN = RN(rN, nN, eN);
              if (!tN) continue;
              const VN = hN(tN),
                fN = XN(VN, nN, eN);
              let BN = null;
              const jN = rN.matches(dN) && fN instanceof HTMLCanvasElement;
              if (fN && !rN.contains(fN) && !jN) {
                const tN = ON.find((NN => NN !== rN && NN.contains(fN) && !NN.contains(rN)));
                if (NN && !tN || YN(fN, rN, nN, eN)) {
                  KN.push(`${TN(rN)} under ${TN(fN)}`);
                  continue
                }
                BN = TN(null !== tN && void 0 !== tN ? tN : fN)
              }
              let gN = FN.get(rN.parentElement);
              void 0 === gN && (gN = FN.size, FN.set(rN.parentElement, gN)), HN.set(rN, uN.length), uN.push({
                id: uN.length,
                label: TN(rN),
                ...VN,
                frequent: rN.matches(LN),
                parent: gN,
                ancestors: [],
                coveredBy: BN
              })
            }
            for (const [rN, dN] of HN)
              for (let NN = rN.parentElement; NN; NN = NN.parentElement) {
                const nN = HN.get(NN);
                void 0 !== nN && uN[dN].ancestors.push(nN)
              }
            const fN = [];
            for (const rN of VN) {
              if (!RN(rN, nN, eN)) continue;
              const NN = gN(rN);
              if (0 === NN.length) continue;
              const tN = XN(NN[0], nN, eN);
              if (tN && !rN.contains(tN) && !(tN instanceof HTMLCanvasElement) && YN(tN, rN, nN, eN)) continue;
              const ON = [];
              for (let nN = rN; nN; nN = nN.parentElement) {
                const NN = HN.get(nN);
                void 0 !== NN && ON.push(NN)
              }
              const VN = "currentCSSZoom" in rN ? rN.currentCSSZoom : 1,
                uN = Math.round(parseFloat(getComputedStyle(rN).fontSize) * VN * 10) / 10;
              fN.push({
                label: TN(rN),
                size: uN,
                lines: NN,
                within: ON
              })
            }
            return {
              vw: nN,
              vh: eN,
              targets: uN,
              texts: fN,
              underOverlay: KN
            }
          }(NN),
          {
            vw: wN,
            vh: ZN,
            targets: bN
          } = BN,
          GN = "inGame" === tN.d.get("gameState") && !NN && wN > ZN,
          sN = function(NN, nN) {
            let {
              vw: eN,
              vh: tN,
              targets: ON,
              texts: FN
            } = NN;
            const fN = [],
              rN = (NN, nN, eN, tN) => {
                fN.push({
                  rule: NN,
                  severity: nN,
                  label: eN.label,
                  id: eN.id,
                  detail: tN
                })
              },
              dN = uN(eN, tN);
            for (const uN of ON) {
              const NN = Math.min(uN.w, uN.h);
              if ((uN.x < -1 || uN.y < -1 || uN.x + uN.w > eN + 1 || uN.y + uN.h > tN + 1) && rN("off-screen", "error", uN, `${uN.w}\xd7${uN.h} at ${uN.x},${uN.y} runs off the ${eN}\xd7${tN} screen`), null !== uN.coveredBy && rN("covered", "error", uN, `a tap on its centre lands on ${uN.coveredBy}`), NN < VN.minTarget ? rN("too-small", uN.ancestors.length > 0 ? "warn" : "error", uN, `${uN.w}\xd7${uN.h}, under ${VN.minTarget} px`) : uN.frequent && NN < VN.minFrequent && rN("small-frequent", "warn", uN, `pressed constantly but ${uN.w}\xd7${uN.h}, under ${VN.minFrequent} px`), nN && uN.frequent) {
                const NN = uN.x + uN.w / 2,
                  nN = uN.y + uN.h / 2,
                  ON = Math.min(Math.hypot(NN, tN - nN), Math.hypot(eN - NN, tN - nN));
                ON > VN.reachPx && rN("out-of-reach", "warn", uN, `centre ${Math.round(ON)} px from the nearer thumb, beyond ${VN.reachPx} px`)
              }
              nN && HN(uN, dN) > 0 && rN("in-play-area", "warn", uN, "in the middle of the screen, where players look and tap to play")
            }
            for (let uN = 0; uN < ON.length; uN++)
              for (let NN = uN + 1; NN < ON.length; NN++) {
                const nN = ON[uN],
                  eN = ON[NN];
                if (nN.ancestors.includes(eN.id) || eN.ancestors.includes(nN.id)) continue;
                const tN = Math.round(KN(nN, eN)),
                  FN = nN.parent === eN.parent && (0 === tN || nN.w === eN.w && nN.h === eN.h);
                HN(nN, eN) > 1 ? (rN("overlap", "error", nN, `overlaps ${eN.label}: a tap there is ambiguous`), rN("overlap", "error", eN, `overlaps ${nN.label}: a tap there is ambiguous`)) : !FN && tN < VN.minGap && (rN("crowded", "warn", nN, `${tN} px from ${eN.label}, under ${VN.minGap} px`), rN("crowded", "warn", eN, `${tN} px from ${nN.label}, under ${VN.minGap} px`))
              }
            for (const uN of FN) {
              uN.size < VN.minText && fN.push({
                rule: "small-text",
                severity: "warn",
                label: uN.label,
                id: null,
                detail: `${uN.size} px text, under ${VN.minText} px`
              });
              for (const NN of ON) {
                const nN = uN.lines.some((nN => HN(nN, NN) > 1));
                !uN.within.includes(NN.id) && nN && rN("text-over-target", "warn", NN, `${uN.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return fN
          }(BN, GN);
        let cN = `<svg width="${wN}" height="${ZN}" style="position:absolute;inset:0">`;
        if (GN) {
          for (const nN of [0, wN]) cN += `<circle cx="${nN}" cy="${ZN}" r="${VN.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const NN = uN(wN, ZN);
          cN += `<rect x="${NN.x}" y="${NN.y}" width="${NN.w}" height="${NN.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        nN.innerHTML = `${cN}</svg>`;
        for (const eN of bN) {
          const NN = iN[FN(eN.id, sN)],
            tN = document.createElement("div");
          tN.style.cssText = `position:absolute;left:${eN.x}px;top:${eN.y}px;width:${eN.w}px;height:${eN.h}px;box-sizing:border-box;border:2px solid ${NN}`;
          const ON = document.createElement("span");
          ON.textContent = `${eN.w}\xd7${eN.h}`, ON.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${NN};color:#000`, tN.append(ON), nN.append(tN)
        }
        const oN = sN.filter((NN => "error" === NN.severity)),
          yN = sN.filter((NN => "warn" === NN.severity)),
          CN = bN.map((NN => Math.min(NN.w, NN.h))),
          MN = `touch audit ${wN}\xd7${ZN}${GN?", game HUD":""}: ${bN.length} targets${CN.length>0?`, smallest ${Math.min(...CN)} px`:""}, ${oN.length} errors, ${yN.length} warnings`;
        eN.textContent = [MN, ...[...oN, ...yN].map((NN => `${NN.severity} ${NN.rule}: ${NN.label}: ${NN.detail}`)), ...BN.underOverlay.map((NN => `left out: ${NN}`)), "targets:", ...bN.map((NN => `${NN.label} ${NN.w}\xd7${NN.h} at ${NN.x},${NN.y}${NN.frequent?" (frequent)":""}`))].join("\n"), MN !== fN && (fN = MN, (0, JN.l)("touch", MN))
      };
      wN(), setInterval(wN, 2e3)
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);