export const id = 77;
export const ids = [77];
export const modules = {
  6945: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      startTouchAudit: () => ys
    });
    var us = Gs(22),
      ns = Gs(1490);
    const cs = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    };

    function Es(ss, ws) {
      return {
        x: Math.round(.3 * ss),
        y: Math.round(.2 * ws),
        w: Math.round(.4 * ss),
        h: Math.round(.55 * ws)
      }
    }

    function Ks(ss, ws) {
      const Gs = Math.max(ss.x - (ws.x + ws.w), ws.x - (ss.x + ss.w), 0),
        us = Math.max(ss.y - (ws.y + ws.h), ws.y - (ss.y + ss.h), 0);
      return Math.hypot(Gs, us)
    }

    function bs(ss, ws) {
      const Gs = Math.min(ss.x + ss.w, ws.x + ws.w) - Math.max(ss.x, ws.x),
        us = Math.min(ss.y + ss.h, ws.y + ws.h) - Math.max(ss.y, ws.y);
      return Gs > 0 && us > 0 ? Gs * us : 0
    }

    function os(ss, ws) {
      let Gs = "ok";
      for (const us of ws)
        if (us.id === ss) {
          if ("error" === us.severity) return "error";
          Gs = "warn"
        } return Gs
    }
    var Zs = Gs(2459);
    const Us = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      Ps = ".TouchKeyHit.CanvasZone",
      xs = ".JumpKey, .CrouchKey, .TouchActionKey",
      qs = "touchAuditLayer",
      ks = `#${qs}, .HudPreviewInGameUi`;

    function Qs(ss) {
      var ws, Gs;
      const us = [...ss.classList].slice(0, 2).map((ss => `.${ss}`)).join(""),
        ns = (null !== (ws = null !== (Gs = ss.getAttribute("aria-label")) && void 0 !== Gs ? Gs : ss.textContent) && void 0 !== ws ? ws : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${ss.tagName.toLowerCase()}${us}${ns?` "${ns}"`:""}`
    }

    function Ms(ss) {
      const ws = Math.round(ss.left),
        Gs = Math.round(ss.top);
      return {
        x: ws,
        y: Gs,
        w: Math.round(ss.right) - ws,
        h: Math.round(ss.bottom) - Gs
      }
    }

    function ls(ss, ws, Gs) {
      if (!(0, Zs.c)(ss)) return null;
      const us = ss.getBoundingClientRect(),
        ns = us.right <= 0 || us.bottom <= 0 || us.left >= ws || us.top >= Gs;
      return us.width < 1 || us.height < 1 || ns ? null : function(ss, ws) {
        const Gs = {
          left: ws.left,
          top: ws.top,
          right: ws.right,
          bottom: ws.bottom
        };
        for (let us = ss.parentElement; us && us !== document.body; us = us.parentElement) {
          const ss = getComputedStyle(us);
          if ("visible" === ss.overflowX && "visible" === ss.overflowY) continue;
          const ns = us.getBoundingClientRect();
          if ("auto" !== ss.overflowX && "scroll" !== ss.overflowX && "auto" !== ss.overflowY && "scroll" !== ss.overflowY) {
            if (Gs.left = Math.max(Gs.left, ns.left), Gs.top = Math.max(Gs.top, ns.top), Gs.right = Math.min(Gs.right, ns.right), Gs.bottom = Math.min(Gs.bottom, ns.bottom), Gs.right - Gs.left < 1 || Gs.bottom - Gs.top < 1) return null
          } else if (ws.left < ns.left - 1 || ws.top < ns.top - 1 || ws.right > ns.right + 1 || ws.bottom > ns.bottom + 1) return null
        }
        return Gs
      }(ss, us)
    }

    function Cs(ss, ws, Gs) {
      return document.elementFromPoint(Math.min(ws - 1, Math.max(0, ss.x + ss.w / 2)), Math.min(Gs - 1, Math.max(0, ss.y + ss.h / 2)))
    }

    function ms(ss, ws, Gs, us) {
      for (let ns = ss; ns && !ns.contains(ws); ns = ns.parentElement) {
        if ("none" === getComputedStyle(ns).pointerEvents) continue;
        const ss = ns.getBoundingClientRect();
        if (ss.width * ss.height > Gs * us * .5) return !0
      }
      return !1
    }

    function gs(ss) {
      const ws = document.createRange(),
        Gs = [];
      for (const ns of ss.childNodes) {
        var us;
        if (ns.nodeType === Node.TEXT_NODE && null !== (us = ns.textContent) && void 0 !== us && us.trim()) {
          ws.selectNodeContents(ns);
          for (const ss of ws.getClientRects()) ss.width >= 1 && ss.height >= 1 && Gs.push(Ms(ss))
        }
      }
      return Gs
    }
    var rs = Gs(2745);
    const Ds = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function ys() {
      const ss = document.createElement("div");
      ss.id = qs, ss.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const ws = document.createElement("div"),
        Gs = document.createElement("pre");
      Gs.id = "touchAuditReport", Gs.style.cssText = "position:fixed;left:-10000px;top:0", ss.append(ws, Gs), document.body.append(ss);
      let Zs = "";
      (0, rs.i)("touch", (() => Gs.textContent));
      const ys = () => {
        const ss = !(0, ns.y)(),
          qs = function(ss) {
            const ws = window.innerWidth,
              Gs = window.innerHeight,
              us = new Set(document.querySelectorAll(Us)),
              ns = [],
              cs = [];
            for (const Us of document.body.querySelectorAll("*")) {
              if (Us.closest(ks)) continue;
              if ([...Us.childNodes].some((ss => {
                  var ws;
                  return ss.nodeType === Node.TEXT_NODE && (null === (ws = ss.textContent) || void 0 === ws ? void 0 : ws.trim())
                })) && !Us.closest("input, textarea, select") && cs.push(Us), Us.matches(Ps)) {
                ns.push(Us);
                continue
              }
              const ss = getComputedStyle(Us);
              if ("none" === ss.pointerEvents) continue;
              const ws = "pointer" === ss.cursor && (null === Us.parentElement || "pointer" !== getComputedStyle(Us.parentElement).cursor);
              (us.has(Us) || ws) && ns.push(Us)
            }
            const Es = [],
              Ks = [],
              bs = new Map,
              os = new Map;
            for (const Us of ns) {
              const us = ls(Us, ws, Gs);
              if (!us) continue;
              const cs = Ms(us),
                Zs = Cs(cs, ws, Gs);
              let qs = null;
              const ks = Us.matches(Ps) && Zs instanceof HTMLCanvasElement;
              if (Zs && !Us.contains(Zs) && !ks) {
                const us = ns.find((ss => ss !== Us && ss.contains(Zs) && !ss.contains(Us)));
                if (ss && !us || ms(Zs, Us, ws, Gs)) {
                  Ks.push(`${Qs(Us)} under ${Qs(Zs)}`);
                  continue
                }
                qs = Qs(null !== us && void 0 !== us ? us : Zs)
              }
              let gs = os.get(Us.parentElement);
              void 0 === gs && (gs = os.size, os.set(Us.parentElement, gs)), bs.set(Us, Es.length), Es.push({
                id: Es.length,
                label: Qs(Us),
                ...cs,
                frequent: Us.matches(xs),
                parent: gs,
                ancestors: [],
                coveredBy: qs
              })
            }
            for (const [Us, Ps] of bs)
              for (let ss = Us.parentElement; ss; ss = ss.parentElement) {
                const ws = bs.get(ss);
                void 0 !== ws && Es[Ps].ancestors.push(ws)
              }
            const Zs = [];
            for (const Us of cs) {
              if (!ls(Us, ws, Gs)) continue;
              const ss = gs(Us);
              if (0 === ss.length) continue;
              const us = Cs(ss[0], ws, Gs);
              if (us && !Us.contains(us) && !(us instanceof HTMLCanvasElement) && ms(us, Us, ws, Gs)) continue;
              const ns = [];
              for (let ws = Us; ws; ws = ws.parentElement) {
                const ss = bs.get(ws);
                void 0 !== ss && ns.push(ss)
              }
              const cs = "currentCSSZoom" in Us ? Us.currentCSSZoom : 1,
                Es = Math.round(parseFloat(getComputedStyle(Us).fontSize) * cs * 10) / 10;
              Zs.push({
                label: Qs(Us),
                size: Es,
                lines: ss,
                within: ns
              })
            }
            return {
              vw: ws,
              vh: Gs,
              targets: Es,
              texts: Zs,
              underOverlay: Ks
            }
          }(ss),
          {
            vw: ys,
            vh: Fs,
            targets: zs
          } = qs,
          Os = "inGame" === us.e.get("gameState") && !ss && ys > Fs,
          Is = function(ss, ws) {
            let {
              vw: Gs,
              vh: us,
              targets: ns,
              texts: os
            } = ss;
            const Zs = [],
              Us = (ss, ws, Gs, us) => {
                Zs.push({
                  rule: ss,
                  severity: ws,
                  label: Gs.label,
                  id: Gs.id,
                  detail: us
                })
              },
              Ps = Es(Gs, us);
            for (const Es of ns) {
              const ss = Math.min(Es.w, Es.h);
              if ((Es.x < -1 || Es.y < -1 || Es.x + Es.w > Gs + 1 || Es.y + Es.h > us + 1) && Us("off-screen", "error", Es, `${Es.w}\xd7${Es.h} at ${Es.x},${Es.y} runs off the ${Gs}\xd7${us} screen`), null !== Es.coveredBy && Us("covered", "error", Es, `a tap on its centre lands on ${Es.coveredBy}`), ss < cs.minTarget ? Us("too-small", Es.ancestors.length > 0 ? "warn" : "error", Es, `${Es.w}\xd7${Es.h}, under ${cs.minTarget} px`) : Es.frequent && ss < cs.minFrequent && Us("small-frequent", "warn", Es, `pressed constantly but ${Es.w}\xd7${Es.h}, under ${cs.minFrequent} px`), ws && Es.frequent) {
                const ss = Es.x + Es.w / 2,
                  ws = Es.y + Es.h / 2,
                  ns = Math.min(Math.hypot(ss, us - ws), Math.hypot(Gs - ss, us - ws));
                ns > cs.reachPx && Us("out-of-reach", "warn", Es, `centre ${Math.round(ns)} px from the nearer thumb, beyond ${cs.reachPx} px`)
              }
              ws && bs(Es, Ps) > 0 && Us("in-play-area", "warn", Es, "in the middle of the screen, where players look and tap to play")
            }
            for (let Es = 0; Es < ns.length; Es++)
              for (let ss = Es + 1; ss < ns.length; ss++) {
                const ws = ns[Es],
                  Gs = ns[ss];
                if (ws.ancestors.includes(Gs.id) || Gs.ancestors.includes(ws.id)) continue;
                const us = Math.round(Ks(ws, Gs)),
                  os = ws.parent === Gs.parent && (0 === us || ws.w === Gs.w && ws.h === Gs.h);
                bs(ws, Gs) > 1 ? (Us("overlap", "error", ws, `overlaps ${Gs.label}: a tap there is ambiguous`), Us("overlap", "error", Gs, `overlaps ${ws.label}: a tap there is ambiguous`)) : !os && us < cs.minGap && (Us("crowded", "warn", ws, `${us} px from ${Gs.label}, under ${cs.minGap} px`), Us("crowded", "warn", Gs, `${us} px from ${ws.label}, under ${cs.minGap} px`))
              }
            for (const Es of os) {
              Es.size < cs.minText && Zs.push({
                rule: "small-text",
                severity: "warn",
                label: Es.label,
                id: null,
                detail: `${Es.size} px text, under ${cs.minText} px`
              });
              for (const ss of ns) {
                const ws = Es.lines.some((ws => bs(ws, ss) > 1));
                !Es.within.includes(ss.id) && ws && Us("text-over-target", "warn", ss, `${Es.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return Zs
          }(qs, Os);
        let es = `<svg width="${ys}" height="${Fs}" style="position:absolute;inset:0">`;
        if (Os) {
          for (const ws of [0, ys]) es += `<circle cx="${ws}" cy="${Fs}" r="${cs.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const ss = Es(ys, Fs);
          es += `<rect x="${ss.x}" y="${ss.y}" width="${ss.w}" height="${ss.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        ws.innerHTML = `${es}</svg>`;
        for (const Gs of zs) {
          const ss = Ds[os(Gs.id, Is)],
            us = document.createElement("div");
          us.style.cssText = `position:absolute;left:${Gs.x}px;top:${Gs.y}px;width:${Gs.w}px;height:${Gs.h}px;box-sizing:border-box;border:2px solid ${ss}`;
          const ns = document.createElement("span");
          ns.textContent = `${Gs.w}\xd7${Gs.h}`, ns.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${ss};color:#000`, us.append(ns), ws.append(us)
        }
        const Bs = Is.filter((ss => "error" === ss.severity)),
          Hs = Is.filter((ss => "warn" === ss.severity)),
          Ts = zs.map((ss => Math.min(ss.w, ss.h))),
          hs = `touch audit ${ys}\xd7${Fs}${Os?", game HUD":""}: ${zs.length} targets${Ts.length>0?`, smallest ${Math.min(...Ts)} px`:""}, ${Bs.length} errors, ${Hs.length} warnings`;
        Gs.textContent = [hs, ...[...Bs, ...Hs].map((ss => `${ss.severity} ${ss.rule}: ${ss.label}: ${ss.detail}`)), ...qs.underOverlay.map((ss => `left out: ${ss}`)), "targets:", ...zs.map((ss => `${ss.label} ${ss.w}\xd7${ss.h} at ${ss.x},${ss.y}${ss.frequent?" (frequent)":""}`))].join("\n"), hs !== Zs && (Zs = hs, (0, rs.l)("touch", hs))
      };
      ys(), setInterval(ys, 2e3)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);