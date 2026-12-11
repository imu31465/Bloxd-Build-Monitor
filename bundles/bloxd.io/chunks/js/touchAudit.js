export const id = 78;
export const ids = [78];
export const modules = {
  7038: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      startTouchAudit: () => Ax
    });
    var Kx = Hx(25),
      rx = Hx(1513);
    const vx = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    };

    function Bx(xx, Ex) {
      return {
        x: Math.round(.3 * xx),
        y: Math.round(.2 * Ex),
        w: Math.round(.4 * xx),
        h: Math.round(.55 * Ex)
      }
    }

    function ox(xx, Ex) {
      const Hx = Math.max(xx.x - (Ex.x + Ex.w), Ex.x - (xx.x + xx.w), 0),
        Kx = Math.max(xx.y - (Ex.y + Ex.h), Ex.y - (xx.y + xx.h), 0);
      return Math.hypot(Hx, Kx)
    }

    function fx(xx, Ex) {
      const Hx = Math.min(xx.x + xx.w, Ex.x + Ex.w) - Math.max(xx.x, Ex.x),
        Kx = Math.min(xx.y + xx.h, Ex.y + Ex.h) - Math.max(xx.y, Ex.y);
      return Hx > 0 && Kx > 0 ? Hx * Kx : 0
    }

    function cx(xx, Ex) {
      let Hx = "ok";
      for (const Kx of Ex)
        if (Kx.id === xx) {
          if ("error" === Kx.severity) return "error";
          Hx = "warn"
        } return Hx
    }
    var Tx = Hx(2580);
    const px = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      hx = ".TouchKeyHit.CanvasZone",
      Px = ".JumpKey, .CrouchKey, .TouchActionKey",
      Zx = "touchAuditLayer",
      jx = `#${Zx}, .HudPreviewInGameUi`;

    function Yx(xx) {
      var Ex, Hx;
      const Kx = [...xx.classList].slice(0, 2).map((xx => `.${xx}`)).join(""),
        rx = (null !== (Ex = null !== (Hx = xx.getAttribute("aria-label")) && void 0 !== Hx ? Hx : xx.textContent) && void 0 !== Ex ? Ex : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${xx.tagName.toLowerCase()}${Kx}${rx?` "${rx}"`:""}`
    }

    function Sx(xx) {
      const Ex = Math.round(xx.left),
        Hx = Math.round(xx.top);
      return {
        x: Ex,
        y: Hx,
        w: Math.round(xx.right) - Ex,
        h: Math.round(xx.bottom) - Hx
      }
    }

    function dx(xx, Ex, Hx) {
      if (!(0, Tx.c)(xx)) return null;
      const Kx = xx.getBoundingClientRect(),
        rx = Kx.right <= 0 || Kx.bottom <= 0 || Kx.left >= Ex || Kx.top >= Hx;
      return Kx.width < 1 || Kx.height < 1 || rx ? null : function(xx, Ex) {
        const Hx = {
          left: Ex.left,
          top: Ex.top,
          right: Ex.right,
          bottom: Ex.bottom
        };
        for (let Kx = xx.parentElement; Kx && Kx !== document.body; Kx = Kx.parentElement) {
          const xx = getComputedStyle(Kx);
          if ("visible" === xx.overflowX && "visible" === xx.overflowY) continue;
          const rx = Kx.getBoundingClientRect();
          if ("auto" !== xx.overflowX && "scroll" !== xx.overflowX && "auto" !== xx.overflowY && "scroll" !== xx.overflowY) {
            if (Hx.left = Math.max(Hx.left, rx.left), Hx.top = Math.max(Hx.top, rx.top), Hx.right = Math.min(Hx.right, rx.right), Hx.bottom = Math.min(Hx.bottom, rx.bottom), Hx.right - Hx.left < 1 || Hx.bottom - Hx.top < 1) return null
          } else if (Ex.left < rx.left - 1 || Ex.top < rx.top - 1 || Ex.right > rx.right + 1 || Ex.bottom > rx.bottom + 1) return null
        }
        return Hx
      }(xx, Kx)
    }

    function Gx(xx, Ex, Hx) {
      return document.elementFromPoint(Math.min(Ex - 1, Math.max(0, xx.x + xx.w / 2)), Math.min(Hx - 1, Math.max(0, xx.y + xx.h / 2)))
    }

    function ux(xx, Ex, Hx, Kx) {
      for (let rx = xx; rx && !rx.contains(Ex); rx = rx.parentElement) {
        if ("none" === getComputedStyle(rx).pointerEvents) continue;
        const xx = rx.getBoundingClientRect();
        if (xx.width * xx.height > Hx * Kx * .5) return !0
      }
      return !1
    }

    function ax(xx) {
      const Ex = document.createRange(),
        Hx = [];
      for (const rx of xx.childNodes) {
        var Kx;
        if (rx.nodeType === Node.TEXT_NODE && null !== (Kx = rx.textContent) && void 0 !== Kx && Kx.trim()) {
          Ex.selectNodeContents(rx);
          for (const xx of Ex.getClientRects()) xx.width >= 1 && xx.height >= 1 && Hx.push(Sx(xx))
        }
      }
      return Hx
    }
    var Rx = Hx(2888);
    const tx = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function Ax() {
      const xx = document.createElement("div");
      xx.id = Zx, xx.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const Ex = document.createElement("div"),
        Hx = document.createElement("pre");
      Hx.id = "touchAuditReport", Hx.style.cssText = "position:fixed;left:-10000px;top:0", xx.append(Ex, Hx), document.body.append(xx);
      let Tx = "";
      (0, Rx.i)("touch", (() => Hx.textContent));
      const Ax = () => {
        const xx = !(0, rx.r)(),
          Zx = function(xx) {
            const Ex = window.innerWidth,
              Hx = window.innerHeight,
              Kx = new Set(document.querySelectorAll(px)),
              rx = [],
              vx = [];
            for (const px of document.body.querySelectorAll("*")) {
              if (px.closest(jx)) continue;
              if ([...px.childNodes].some((xx => {
                  var Ex;
                  return xx.nodeType === Node.TEXT_NODE && (null === (Ex = xx.textContent) || void 0 === Ex ? void 0 : Ex.trim())
                })) && !px.closest("input, textarea, select") && vx.push(px), px.matches(hx)) {
                rx.push(px);
                continue
              }
              const xx = getComputedStyle(px);
              if ("none" === xx.pointerEvents) continue;
              const Ex = "pointer" === xx.cursor && (null === px.parentElement || "pointer" !== getComputedStyle(px.parentElement).cursor);
              (Kx.has(px) || Ex) && rx.push(px)
            }
            const Bx = [],
              ox = [],
              fx = new Map,
              cx = new Map;
            for (const px of rx) {
              const Kx = dx(px, Ex, Hx);
              if (!Kx) continue;
              const vx = Sx(Kx),
                Tx = Gx(vx, Ex, Hx);
              let Zx = null;
              const jx = px.matches(hx) && Tx instanceof HTMLCanvasElement;
              if (Tx && !px.contains(Tx) && !jx) {
                const Kx = rx.find((xx => xx !== px && xx.contains(Tx) && !xx.contains(px)));
                if (xx && !Kx || ux(Tx, px, Ex, Hx)) {
                  ox.push(`${Yx(px)} under ${Yx(Tx)}`);
                  continue
                }
                Zx = Yx(null !== Kx && void 0 !== Kx ? Kx : Tx)
              }
              let ax = cx.get(px.parentElement);
              void 0 === ax && (ax = cx.size, cx.set(px.parentElement, ax)), fx.set(px, Bx.length), Bx.push({
                id: Bx.length,
                label: Yx(px),
                ...vx,
                frequent: px.matches(Px),
                parent: ax,
                ancestors: [],
                coveredBy: Zx
              })
            }
            for (const [px, hx] of fx)
              for (let xx = px.parentElement; xx; xx = xx.parentElement) {
                const Ex = fx.get(xx);
                void 0 !== Ex && Bx[hx].ancestors.push(Ex)
              }
            const Tx = [];
            for (const px of vx) {
              if (!dx(px, Ex, Hx)) continue;
              const xx = ax(px);
              if (0 === xx.length) continue;
              const Kx = Gx(xx[0], Ex, Hx);
              if (Kx && !px.contains(Kx) && !(Kx instanceof HTMLCanvasElement) && ux(Kx, px, Ex, Hx)) continue;
              const rx = [];
              for (let Ex = px; Ex; Ex = Ex.parentElement) {
                const xx = fx.get(Ex);
                void 0 !== xx && rx.push(xx)
              }
              const vx = "currentCSSZoom" in px ? px.currentCSSZoom : 1,
                Bx = Math.round(parseFloat(getComputedStyle(px).fontSize) * vx * 10) / 10;
              Tx.push({
                label: Yx(px),
                size: Bx,
                lines: xx,
                within: rx
              })
            }
            return {
              vw: Ex,
              vh: Hx,
              targets: Bx,
              texts: Tx,
              underOverlay: ox
            }
          }(xx),
          {
            vw: Ax,
            vh: bx,
            targets: Qx
          } = Zx,
          nx = "inGame" === Kx.d.get("gameState") && !xx && Ax > bx,
          wx = function(xx, Ex) {
            let {
              vw: Hx,
              vh: Kx,
              targets: rx,
              texts: cx
            } = xx;
            const Tx = [],
              px = (xx, Ex, Hx, Kx) => {
                Tx.push({
                  rule: xx,
                  severity: Ex,
                  label: Hx.label,
                  id: Hx.id,
                  detail: Kx
                })
              },
              hx = Bx(Hx, Kx);
            for (const Bx of rx) {
              const xx = Math.min(Bx.w, Bx.h);
              if ((Bx.x < -1 || Bx.y < -1 || Bx.x + Bx.w > Hx + 1 || Bx.y + Bx.h > Kx + 1) && px("off-screen", "error", Bx, `${Bx.w}\xd7${Bx.h} at ${Bx.x},${Bx.y} runs off the ${Hx}\xd7${Kx} screen`), null !== Bx.coveredBy && px("covered", "error", Bx, `a tap on its centre lands on ${Bx.coveredBy}`), xx < vx.minTarget ? px("too-small", Bx.ancestors.length > 0 ? "warn" : "error", Bx, `${Bx.w}\xd7${Bx.h}, under ${vx.minTarget} px`) : Bx.frequent && xx < vx.minFrequent && px("small-frequent", "warn", Bx, `pressed constantly but ${Bx.w}\xd7${Bx.h}, under ${vx.minFrequent} px`), Ex && Bx.frequent) {
                const xx = Bx.x + Bx.w / 2,
                  Ex = Bx.y + Bx.h / 2,
                  rx = Math.min(Math.hypot(xx, Kx - Ex), Math.hypot(Hx - xx, Kx - Ex));
                rx > vx.reachPx && px("out-of-reach", "warn", Bx, `centre ${Math.round(rx)} px from the nearer thumb, beyond ${vx.reachPx} px`)
              }
              Ex && fx(Bx, hx) > 0 && px("in-play-area", "warn", Bx, "in the middle of the screen, where players look and tap to play")
            }
            for (let Bx = 0; Bx < rx.length; Bx++)
              for (let xx = Bx + 1; xx < rx.length; xx++) {
                const Ex = rx[Bx],
                  Hx = rx[xx];
                if (Ex.ancestors.includes(Hx.id) || Hx.ancestors.includes(Ex.id)) continue;
                const Kx = Math.round(ox(Ex, Hx)),
                  cx = Ex.parent === Hx.parent && (0 === Kx || Ex.w === Hx.w && Ex.h === Hx.h);
                fx(Ex, Hx) > 1 ? (px("overlap", "error", Ex, `overlaps ${Hx.label}: a tap there is ambiguous`), px("overlap", "error", Hx, `overlaps ${Ex.label}: a tap there is ambiguous`)) : !cx && Kx < vx.minGap && (px("crowded", "warn", Ex, `${Kx} px from ${Hx.label}, under ${vx.minGap} px`), px("crowded", "warn", Hx, `${Kx} px from ${Ex.label}, under ${vx.minGap} px`))
              }
            for (const Bx of cx) {
              Bx.size < vx.minText && Tx.push({
                rule: "small-text",
                severity: "warn",
                label: Bx.label,
                id: null,
                detail: `${Bx.size} px text, under ${vx.minText} px`
              });
              for (const xx of rx) {
                const Ex = Bx.lines.some((Ex => fx(Ex, xx) > 1));
                !Bx.within.includes(xx.id) && Ex && px("text-over-target", "warn", xx, `${Bx.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return Tx
          }(Zx, nx);
        let Dx = `<svg width="${Ax}" height="${bx}" style="position:absolute;inset:0">`;
        if (nx) {
          for (const Ex of [0, Ax]) Dx += `<circle cx="${Ex}" cy="${bx}" r="${vx.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const xx = Bx(Ax, bx);
          Dx += `<rect x="${xx.x}" y="${xx.y}" width="${xx.w}" height="${xx.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        Ex.innerHTML = `${Dx}</svg>`;
        for (const Hx of Qx) {
          const xx = tx[cx(Hx.id, wx)],
            Kx = document.createElement("div");
          Kx.style.cssText = `position:absolute;left:${Hx.x}px;top:${Hx.y}px;width:${Hx.w}px;height:${Hx.h}px;box-sizing:border-box;border:2px solid ${xx}`;
          const rx = document.createElement("span");
          rx.textContent = `${Hx.w}\xd7${Hx.h}`, rx.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${xx};color:#000`, Kx.append(rx), Ex.append(Kx)
        }
        const Fx = wx.filter((xx => "error" === xx.severity)),
          Xx = wx.filter((xx => "warn" === xx.severity)),
          qx = Qx.map((xx => Math.min(xx.w, xx.h))),
          gx = `touch audit ${Ax}\xd7${bx}${nx?", game HUD":""}: ${Qx.length} targets${qx.length>0?`, smallest ${Math.min(...qx)} px`:""}, ${Fx.length} errors, ${Xx.length} warnings`;
        Hx.textContent = [gx, ...[...Fx, ...Xx].map((xx => `${xx.severity} ${xx.rule}: ${xx.label}: ${xx.detail}`)), ...Zx.underOverlay.map((xx => `left out: ${xx}`)), "targets:", ...Qx.map((xx => `${xx.label} ${xx.w}\xd7${xx.h} at ${xx.x},${xx.y}${xx.frequent?" (frequent)":""}`))].join("\n"), gx !== Tx && (Tx = gx, (0, Rx.m)("touch", gx))
      };
      Ax(), setInterval(Ax, 2e3)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);